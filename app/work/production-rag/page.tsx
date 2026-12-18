import CaseSummary from "@/components/CaseSummary";
import type { Metadata } from "next";
import styles from "./page.module.css";
import SubPageNav from "@/components/SubPageNav";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";
import CaseStudyAuditCTA from "@/components/CaseStudyAuditCTA";
import Footer from "@/components/Footer";

const url = "https://uzairkhatri.com/work/production-rag/";
const repo = "https://github.com/uzairkhatri/production-rag-reference";
// Identical desktop artwork from production-rag-reference/docs/assets/architecture.svg.
const architecture = withBasePath("/img/rag/reference-architecture.svg");
const image = "https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921";

export const metadata: Metadata = {
  title: "Production RAG Reference — Can You Trust the Answer?",
  description: "A production-oriented RAG reference architecture with lexical retrieval, reranking, source citations, Recall@5 and MRR evaluation, CI regression gates, observability, and provider boundaries.",
  alternates: { canonical: url },
  openGraph: { title: "Production RAG: From Prototype to Measurable Architecture", description: "Engineering proof for a RAG system designed to be measured, operated, and changed safely.", url, images: [{ url: image, width: 1734, height: 907 }] },
  twitter: { card: "summary_large_image", title: "Production RAG: From Prototype to Measurable Architecture", description: "Lexical retrieval, reranking, source citations, evaluation gates, observability, and provider boundaries.", images: [image] },
};

const risks = [
  ["The assistant answers from the wrong document", "A plausible answer may hide the fact that relevant evidence never reached the model.", "Separate lexical retrieval from reranking, and evaluate relevant-document retrieval with Recall@5 and MRR."],
  ["The assistant cites a source that does not support its answer", "A citation can create false confidence when the source lacks the requested fact.", "Excerpt-based default generation, zero-evidence abstention and a limited value-presence guard. Semantic answerability remains unproven."],
  ["A routine release quietly makes answers worse", "Unit tests may pass while relevant documents disappear from the retrieved results.", "Labelled fixtures and configurable CI regression thresholds for retrieval quality."],
  ["A provider change breaks the application", "A timeout or SDK change can disrupt a tightly coupled query path.", "Explicit retrieval, ranking and generation interfaces, with bounded retries and timeouts on the optional external generation path."],
  ["Nobody can explain an expensive or failed request", "Without request-level evidence, a team cannot reliably investigate slow or failed queries.", "Trace identifiers and usage estimates. Local estimates are not provider billing records."],
];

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

    <header className={styles.hero}><div className={`${styles.inner} ${styles.heroGrid}`}><div><p className={styles.eyebrow}>Engineering reference / Production RAG</p><h1 className={styles.title}>The answer sounds right. Can your system prove it?</h1><p className={styles.lead}>A convincing answer can still be wrong. I built this public, local engineering reference to show how retrieval quality, source evidence and release gates can be tested before a knowledge assistant is exposed to real customers. It is not a deployed customer system.</p><div className={styles.chips}><span className={styles.chip}>FastAPI</span><span className={styles.chip}>Lexical retrieval</span><span className={styles.chip}>Reranking</span><span className={styles.chip}>Recall@5 + MRR</span><span className={styles.chip}>CI quality gate</span></div></div><div className={styles.architecture}><picture><source media="(max-width:640px)" srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" /><img src={architecture} alt="Production RAG reference architecture" /></picture></div></div></header>
    <CaseSummary
      risk="A search result can mention the right topic without supporting the answer. Would the assistant still give a confident number?"
      built="I built a local reference that checks whether retrieved passages support a value before returning it. I added tests that can block a release when retrieval quality drops."
      protects="On six synthetic questions without supporting evidence, the system rejected one before the check and five after it. One unsupported answer still got through."
      showOutcome
      evidence={{ text: "On 18 answerable synthetic questions, reported Recall@5 was 0.9444 and MRR was 0.9167. A separate regression suite rejected 6 of 8 unsupported questions. These are authored fixtures, not customer accuracy results.", href: "#rag-verification" }}
      inquiryCue="Does your AI cite the right source but give the wrong answer?"
    />

    <figure className={styles.phoneArchitecture}>
      <figcaption>How the reference handles a question</figcaption>
      <ol>
        <li><strong>Retrieve</strong><span>Find relevant passages with lexical search.</span></li>
        <li><strong>Rerank</strong><span>Sort the candidates by relevance.</span></li>
        <li><strong>Answer or abstain</strong><span>Return cited excerpts; abstain if retrieval finds no evidence.</span></li>
      </ol>
      <p><strong>Before release:</strong> Recall@5 and MRR thresholds can fail the CI check.</p>
    </figure>
    <section className={styles.section} aria-labelledby="rag-risks">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>The business pre-mortem</p>
        <h2 id="rag-risks" className={styles.heading}>Five ways a convincing demo can fail your customers.</h2>
        <p className={styles.intro}>These hypothetical failure scenarios explain the controls demonstrated by the reference, not incidents at a customer or proof that the controls eliminate every failure.</p>
        <div className={styles.grid3}>
          {risks.map(([title,risk,defense],index)=><article className={styles.card} key={title}><span className={styles.label}>Risk {String(index+1).padStart(2,"0")}</span><h3>{title}</h3><p>{risk}</p><span className={styles.label} style={{marginTop:"1rem"}}>Reference control</span><p>{defense}</p></article>)}
        </div>
        <p className={styles.intro} style={{marginTop:"1.5rem"}}>Related frameworks: <a href={withBasePath("/library/evaluating-ai-prototype-production-readiness/")}>How to decide whether an AI prototype is ready for production</a> and <a href={withBasePath("/insights/rag-production-checklist/")}>the production RAG checklist</a>.</p>
      </div>
    </section>

    <section id="engineering" className={styles.sectionAlt}><div className={styles.inner}><p className={styles.eyebrow}>Architecture decisions</p><h2 className={styles.heading}>Boundaries first. Models second.</h2><div className={styles.grid2}>{decisions.map(([title,text])=><article className={styles.card} key={title}><span className={styles.label}>Decision</span><h3>{title}</h3><p>{text}</p></article>)}</div><pre className={styles.flow}>POST /documents → deterministic chunking → retrieval index{"\n"}POST /query → lexical retrieval → reranking → excerpt generation / abstention → citations{"\n"}evaluation dataset → Recall@5 + MRR → thresholds → CI pass / fail</pre></div></section>

    <section className={styles.section}><div className={styles.inner}><p className={styles.eyebrow}>Production controls</p><h2 className={styles.heading}>The architecture exposes evidence, not just output.</h2><p className={styles.intro}>The public repository demonstrates selected controls for a production-oriented RAG path. It is a local engineering reference, not a deployed customer system.</p><div className={styles.metrics}>{controls.map(([label,title,text])=><article className={styles.metric} key={label}><span className={styles.label}>{label}</span><strong>{title}</strong><p>{text}</p></article>)}</div></div></section>

    <section id="rag-verification" className={styles.sectionAlt}><div className={styles.inner}><p className={styles.eyebrow}>Verification</p><h2 className={styles.heading}>Quality becomes a software delivery concern.</h2><p className={styles.intro}>The repository contains a labelled evaluation dataset and a CLI evaluation runner. Recall@5 checks whether relevant evidence appears in the top five results; MRR rewards ranking the first relevant result higher. Configured thresholds turn those measurements into a regression gate that can fail CI.</p><p className={styles.intro}>The repository reports Recall@5 of 0.9444 and MRR of 0.9167 on its 18 answerable synthetic questions. The value-evidence guard rejects 5 of 6 unsupported questions in that suite, compared with 1 of 6 before the guard. The additional regression suite rejects 6 of 8 unsupported questions. These are authored fixtures, not independently held-out benchmarks or customer accuracy results. Strict 100% abstention still fails.</p><p className={styles.intro}>Deployment limits: the local API lacks authentication, tenant isolation, rate limits and durable storage. Source citations and the value-presence guard do not establish semantic answerability. The optional provider path is distinct from the default local demo.</p><div className={styles.proof}><a className={styles.button} href={repo} target="_blank" rel="noreferrer">Inspect the repository</a><a className={styles.buttonGhost} href={`${repo}/blob/main/docs/demo.md`} target="_blank" rel="noreferrer">Run the demo</a><a className={styles.buttonGhost} href={`${repo}/actions/workflows/rag-evaluation.yml`} target="_blank" rel="noreferrer">View evaluation workflow</a></div></div></section>

    <section className={styles.section} aria-labelledby="rag-release">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>What I would verify before release</p>
        <h2 id="rag-release" className={styles.heading}>Retrieval quality is only one release gate.</h2>
        <p className={styles.intro}>For a new customer system, I would use independently held-out queries, human-reviewed answer support, adversarial and unsupported questions, access-control tests, tenant isolation and representative load tests. Track task success, unsupported claims, latency and actual provider cost per task. These are proposed review criteria, not capabilities or results already established by the reference.</p>
      </div>
    </section>

    <section className={styles.section}>
      <div className={`${styles.inner} ${styles.closing}`}>
        <CaseStudyAuditCTA
          focusArea="RAG & Knowledge Retrieval Quality"
          title="Would you trust your knowledge assistant with a real customer question?"
          description="A fixed-scope $250 Pre-Mortem examines one agreed retrieval, answer-support or evaluation problem. Get 3–5 pages of prioritized findings and recommended fixes, plus a 30-minute walkthrough."
        />
        <div className={styles.proof} style={{ marginTop: "1.5rem" }}>
          <a className={styles.buttonGhost} href={withBasePath("/case-studies/")}>Explore more work &rarr;</a>
        </div>
      </div>
    </section>

    <Footer />
  </div>;
}
