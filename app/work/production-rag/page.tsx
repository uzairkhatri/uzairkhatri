import type { Metadata } from "next";
import styles from "./page.module.css";
import SubPageNav from "@/components/SubPageNav";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";
import CaseStudyAuditCTA from "@/components/CaseStudyAuditCTA";
import Footer from "@/components/Footer";

const url = "https://uzairkhatri.com/work/production-rag/";
const repo = "https://github.com/uzairkhatri/production-rag-reference";
const architecture = "https://raw.githubusercontent.com/uzairkhatri/production-rag-reference/main/docs/assets/architecture.svg";
const image = "https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921";

export const metadata: Metadata = {
  title: "Production RAG Case Study — Measurable Retrieval Architecture",
  description: "A production-oriented RAG reference architecture with lexical retrieval, reranking, source citations, Recall@5 and MRR evaluation, CI regression gates, observability, and provider boundaries.",
  alternates: { canonical: url },
  openGraph: { title: "Production RAG: From Prototype to Measurable Architecture", description: "Engineering proof for a RAG system designed to be measured, operated, and changed safely.", url, images: [{ url: image, width: 1734, height: 907 }] },
  twitter: { card: "summary_large_image", title: "Production RAG: From Prototype to Measurable Architecture", description: "Lexical retrieval, reranking, source citations, evaluation gates, observability, and provider boundaries.", images: [image] },
};

const decisions = [
  ["Lexical retrieval", "Combine token overlap and cosine similarity over token-frequency vectors. This reference uses two lexical scoring signals, not dense embeddings or a vector database."],
  ["Explicit reranking", "Keep candidate retrieval separate from final ranking. This makes ranking behavior testable and creates a clean insertion point for stronger rerankers later."],
  ["Source citations and abstention", "The default generator copies retrieved excerpts and abstains on zero evidence. A limited value-presence guard catches some unsupported numeric and version questions; citations are not a guarantee of factual correctness."],
  ["Provider boundaries", "Retriever, reranker and generator have explicit interfaces. The default generator copies retrieved excerpts without an LLM; OpenAI generation is optional."],
];

const controls = [
  ["Quality", "Recall@5 + MRR", "A labelled evaluation dataset measures whether relevant evidence is retrieved and how highly it ranks."],
  ["CI", "Regression gate", "The evaluation runner exits non-zero when configured quality thresholds fail, so retrieval regressions can block a pull request."],
  ["Operations", "Trace IDs + estimates", "Requests expose trace identifiers and usage metadata. Local token estimates are not provider billing data."],
  ["Reliability", "Timeouts + retries", "External generation is wrapped in explicit timeout and bounded retry/backoff policy rather than hidden provider behavior."],
];

export default function ProductionRagCaseStudy() {
  return <div className={styles.page}>
    <BreadcrumbJsonLd items={[{name:"Home",url:"https://uzairkhatri.com/"},{name:"Case Studies",url:"https://uzairkhatri.com/case-studies/"},{name:"Production RAG",url}]} />
    <TechArticleJsonLd title="Production RAG: From Prototype to Measurable Production Architecture" description="A public engineering reference for production-oriented retrieval-augmented generation with measurable retrieval quality and operational controls." url={url} image={image} />
    <SubPageNav extraLinks={[{ label: "GitHub", href: repo, external: true }]} />

    <header className={styles.hero}><div className={`${styles.inner} ${styles.heroGrid}`}><div><p className={styles.eyebrow}>Engineering reference / Production RAG</p><h1 className={styles.title}>From RAG demo to measurable production architecture.</h1><p className={styles.lead}>A public reference implementation showing how I structure retrieval-augmented generation when correctness, regression detection, observability, cost, and provider change all matter—not just whether a demo returns a plausible answer.</p><div className={styles.chips}><span className={styles.chip}>FastAPI</span><span className={styles.chip}>Lexical retrieval</span><span className={styles.chip}>Reranking</span><span className={styles.chip}>Recall@5 + MRR</span><span className={styles.chip}>CI quality gate</span></div></div><div className={styles.architecture}><img src={architecture} alt="Production RAG reference architecture" /></div></div></header>

    <section className={styles.section}><div className={styles.inner}><p className={styles.eyebrow}>The engineering problem</p><h2 className={styles.heading}>A useful answer is not enough evidence that a RAG system works.</h2><p className={styles.intro}>Prototype RAG stacks often collapse retrieval, ranking, generation, and provider code into one path. That makes failures difficult to diagnose and quality difficult to measure. This reference architecture separates those responsibilities and makes retrieval quality part of the delivery pipeline.</p><div className={styles.grid3}><article className={styles.card}><span className={styles.label}>Failure</span><h3>Retrieval silently degrades</h3><p>The model can still produce convincing prose even when the right evidence stops reaching the context window.</p></article><article className={styles.card}><span className={styles.label}>Failure</span><h3>Provider logic leaks everywhere</h3><p>Embedding or generation changes become expensive when application code depends directly on a specific SDK.</p></article><article className={styles.card}><span className={styles.label}>Failure</span><h3>No release-time quality signal</h3><p>Without labelled queries and thresholds, a code change can reduce retrieval quality while every unit test remains green.</p></article></div></div></section>

    <section className={styles.sectionAlt}><div className={styles.inner}><p className={styles.eyebrow}>Architecture decisions</p><h2 className={styles.heading}>Boundaries first. Models second.</h2><div className={styles.grid2}>{decisions.map(([title,text])=><article className={styles.card} key={title}><span className={styles.label}>Decision</span><h3>{title}</h3><p>{text}</p></article>)}</div><pre className={styles.flow}>POST /documents → deterministic chunking → retrieval index{"\n"}POST /query → lexical retrieval → reranking → excerpt generation / abstention → citations{"\n"}evaluation dataset → Recall@5 + MRR → thresholds → CI pass / fail</pre></div></section>

    <section className={styles.section}><div className={styles.inner}><p className={styles.eyebrow}>Production controls</p><h2 className={styles.heading}>The architecture exposes evidence, not just output.</h2><p className={styles.intro}>The public repository demonstrates selected controls for a production-oriented RAG path. It is a local engineering reference, not a deployed customer system.</p><div className={styles.metrics}>{controls.map(([label,title,text])=><article className={styles.metric} key={label}><span className={styles.label}>{label}</span><strong>{title}</strong><p>{text}</p></article>)}</div></div></section>

    <section className={styles.sectionAlt}><div className={styles.inner}><p className={styles.eyebrow}>Verification</p><h2 className={styles.heading}>Quality becomes a software delivery concern.</h2><p className={styles.intro}>The repository contains a labelled evaluation dataset and a CLI evaluation runner. Recall@5 checks whether relevant evidence appears in the top five results; MRR rewards ranking the first relevant result higher. Configured thresholds turn those measurements into a regression gate that can fail CI.</p><p className={styles.intro}>The repository reports Recall@5 of 0.9444 and MRR of 0.9167 on its 18 answerable synthetic questions. The value-evidence guard rejects 5 of 6 unsupported questions in that suite, compared with 1 of 6 before the guard. The additional regression suite rejects 6 of 8 unsupported questions. These are authored fixtures, not independently held-out benchmarks or customer accuracy results. Strict 100% abstention still fails.</p><p className={styles.intro}>Deployment limits: the local API lacks authentication, tenant isolation, rate limits and durable storage. Source citations and the value-presence guard do not establish semantic answerability. The optional provider path is distinct from the default local demo.</p><div className={styles.proof}><a className={styles.button} href={repo} target="_blank" rel="noreferrer">Inspect the repository</a><a className={styles.buttonGhost} href={`${repo}/blob/main/docs/demo.md`} target="_blank" rel="noreferrer">Run the demo</a><a className={styles.buttonGhost} href={`${repo}/actions/workflows/rag-evaluation.yml`} target="_blank" rel="noreferrer">View evaluation workflow</a></div></div></section>

    <section className={styles.section}>
      <div className={`${styles.inner} ${styles.closing}`}>
        <CaseStudyAuditCTA
          focusArea="RAG & Knowledge Retrieval Quality"
          title="Building RAG that has to survive production constraints?"
          description="Don't wait for silent retrieval drift or hallucinated answers in front of enterprise clients. Let's triage your chunking, retrieval quality, and CI evaluation gates."
        />
        <div className={styles.proof} style={{ marginTop: "1.5rem" }}>
          <a className={styles.buttonGhost} href={withBasePath("/case-studies/")}>Explore more work &rarr;</a>
        </div>
      </div>
    </section>

    <Footer />
  </div>;
}
