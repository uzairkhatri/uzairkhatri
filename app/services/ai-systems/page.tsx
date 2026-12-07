import type { Metadata } from "next";
import FeaturedLanding from "@/components/FeaturedLanding";
import styles from "@/components/FeaturedLanding.module.css";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

const image = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";

export const metadata: Metadata = {
  title: "Production AI & RAG Systems Architecture",
  description:
    "Principal architecture consulting for production RAG pipelines, hybrid vector retrieval, LLM evaluation harnesses, and enterprise AI integration.",
  alternates: {
    canonical: "https://uzairkhatri.com/services/ai-systems/",
  },
  openGraph: {
    title: "Beyond the Demo: Production AI & RAG Systems",
    description: "From fragile AI prototype to reliable, evaluated enterprise system.",
    url: "https://uzairkhatri.com/services/ai-systems/",
    images: [{ url: image, width: 1024, height: 536 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Beyond the Demo: Production AI & RAG Systems",
    description: "From fragile AI prototype to reliable, evaluated enterprise system.",
    images: [image],
  },
};

export default function AISystemsServicePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "Services", url: "https://uzairkhatri.com/services/ai-systems/" },
        ]}
      />
      <FeaturedLanding
        eyebrow="Production RAG & Enterprise AI Architecture"
        title={<>Make AI useful <em>on your real data.</em></>}
        intro="An AI prototype can look great in the demo and still fail in production: they answer from the wrong documents, show users data they shouldn’t see, break when a model provider goes down, and nobody can tell whether they are getting better or worse. I design RAG and AI systems with retrieval quality, access control, model failover and evaluation built in from the start, so your team can run them, not just demo them."
        proof="Backed by my open-source RAG reference with retrieval evaluation gates in CI, my Production AI Readiness CLI, and enterprise document workflow work."
        primaryLabel="Book a free 30-minute call"
        primaryHref={BOOKING_URL}
        secondaryLabel="Start with a $250 Pre-Mortem"
        secondaryHref={withBasePath("/audit/")}
        stats={[
          { value: "Retrieval First", label: "Choose lexical, semantic or hybrid search against measured needs" },
          { value: "ACL First", label: "Pre-retrieval document & tenant permission filtering" },
          { value: "Eval Gated", label: "Retrieval and answer-support checks before release" },
        ]}
        phoneSectionLabel="Jump to engagement options"
        sectionEyebrow="Core Engagement Pillars"
        sectionTitle="Four architectural engagements designed around reliability boundaries."
        sectionIntro="Select the engagement model matched to your current bottleneck: risk triage, multi-agent workflow orchestration, high-concurrency backend hardening, or fractional architecture leadership."
        cards={[
          {
            eyebrow: "01 / Diagnostic & Risk Audit",
            title: "Production AI & Architecture Review",
            text: "A focused diagnostic into your running prototype or LLM stack: isolating hallucination vectors, context bloat, permission leaks, and model spend drivers.",
            href: withBasePath("/services/ai-audit/"),
            linkLabel: "Explore AI Diagnostic Sprint",
          },
          {
            eyebrow: "02 / Agentic Engineering",
            title: "Multi-Agent Runtimes & State Architecture",
            text: "Designing fault-isolated agent coordination with LangGraph, typed memory contracts, retry queues, deterministic guardrails, and human review gates.",
            href: withBasePath("/services/ai-agents/"),
            linkLabel: "Explore Multi-Agent Runtimes",
          },
          {
            eyebrow: "03 / Platform Infrastructure",
            title: "High-Throughput Backends & Concurrency Safety",
            text: "Engineering distributed SaaS and data ingestion pipelines with distributed mutexes, asynchronous workers, ACID isolation, and resilient API gateways.",
            href: withBasePath("/services/saas-architecture/"),
            linkLabel: "Explore SaaS Architecture",
          },
          {
            eyebrow: "04 / Strategic Advisory",
            title: "Fractional AI Solutions Architect",
            text: "Ongoing senior technical leadership for CTOs and product teams: vendor-neutral model routing, evaluation harnesses, cost controls, and engineering handoff.",
            href: withBasePath("/strategy-call/"),
            linkLabel: "Scope Advisory Engagement",
          },
        ]}
        stepsEyebrow="Delivery Sequence"
        stepsTitle="How an engagement moves from ambiguity to production stability."
        steps={[
          { number: "01", title: "Clarify the outcome", text: "Map the workflow, users, data constraints, authoritative systems, and business failure cost." },
          { number: "02", title: "Design the retrieval & trust boundary", text: "Define document ingestion rules, pre-retrieval ACL enforcement, schema contracts, and fallback paths." },
          { number: "03", title: "Build the evaluated slice", text: "Ship the smallest production-worthy vertical pipeline backed by offline & online evaluation datasets." },
          { number: "04", title: "Harden and hand over", text: "Instrument OpenTelemetry latency/token tracing, cost ceilings, runbooks, and team ownership." },
        ]}
        closingTitle="Ready to move your AI system past brittle demo benchmarks?"
        closingText="Bring your architectural constraint, latency spike, or retrieval failure mode to a direct 30-minute technical conversation."
      >
        <section className={styles.deepSection} aria-labelledby="rag-architecture-failures">
          <div className={styles.container}>
            <div className={`${styles.dossierFrame} ${styles.deepInner}`}>
              <div className={styles.deepHeader}>
                <p className={styles.eyebrow}>Why Production AI Pilots Stall</p>
                <h2 id="rag-architecture-failures">Four Failure Modes That Can Break Enterprise RAG in Production</h2>
                <p>
                  Notebook demos may evaluate on curated documents without concurrent users, stale indices, or
                  ambiguous permissions. Production systems fail along structural engineering boundaries, not prompt wording.
                </p>
              </div>

              <div className={styles.deepGrid}>
                <article className={styles.deepCard}>
                  <h3>1. Lexical Blindness in Vector-Only Search</h3>
                  <p>
                    Dense embeddings can miss exact invoice IDs, SKUs, clause codes, and error signatures. A candidate
                    design pairs semantic embeddings with sparse BM25 keyword search using Reciprocal Rank Fusion
                    (RRF) and cross-encoder re-ranking.
                  </p>
                  <ul>
                    <li>Preserves exact identifier recall alongside conceptual queries</li>
                    <li>Parent-child document chunking keeps section hierarchy intact</li>
                    <li>Explicit abstain rules when top similarity falls below threshold</li>
                  </ul>
                </article>

                <article className={styles.deepCard}>
                  <h3>2. Post-Generation Authorization Leaks</h3>
                  <p>
                    Filtering confidential chunks after the LLM generates an answer still leaks restricted context into
                    model prompts and telemetry logs. Access Control Lists (ACLs) and tenant IDs belong directly in vector
                    and SQL query predicates prior to retrieval.
                  </p>
                  <ul>
                    <li>Test tenant isolation and deny unauthorized retrieval in shared vector stores</li>
                    <li>Role attributes inherited from existing identity providers</li>
                    <li>Deterministic redaction before logs or eval datasets are stored</li>
                  </ul>
                </article>

                <article className={styles.deepCard}>
                  <h3>3. Silent Index Drift &amp; Stale Citations</h3>
                  <p>
                    When upstream SharePoint folders, databases, or ERP records change without incremental sync webhooks,
                    users trust outdated answers backed by plausible formatting. Ingestion pipelines require content hashes,
                    tombstone deletions, and source-version stamps on every citation.
                  </p>
                  <ul>
                    <li>Idempotent document chunking keyed by source checksum</li>
                    <li>Automated deletion propagation when records are archived</li>
                    <li>Verify surfaced claims against versioned source text; a citation alone is not proof</li>
                  </ul>
                </article>

                <article className={styles.deepCard}>
                  <h3>4. Unbounded Token Spend &amp; Synchronous Timeouts</h3>
                  <p>
                    Stuffing oversized context windows synchronously inside request handlers inflates latency and P99
                    failure rates whenever provider APIs throttle. Architecture separates background ingestion, tiered
                    model routing, semantic response caching, and bounded retry budgets.
                  </p>
                  <ul>
                    <li>Small/fast models handle classification &amp; routing cleanly</li>
                    <li>Circuit breakers degrade gracefully to search excerpts on outage</li>
                    <li>Per-tenant token attribution tracks unit economics daily</li>
                  </ul>
                </article>
              </div>

              <div>
                <div className={styles.deepHeader} style={{ marginBottom: "1rem" }}>
                  <p className={styles.eyebrow}>Architectural Trade-Offs</p>
                  <h2>Choosing the Right Retrieval &amp; Grounding Pattern</h2>
                </div>
                <div className={styles.comparisonWrap}>
                  <table className={styles.comparisonTable}>
                    <thead>
                      <tr>
                        <th>Pattern</th>
                        <th>Best Fit Business Case</th>
                        <th>Key Engineering Control</th>
                        <th>When to Avoid</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Hybrid RAG (Dense + BM25 + Rerank)</strong></td>
                        <td>Internal SOPs, contracts, engineering docs, mixed technical IDs and natural language</td>
                        <td>Pre-retrieval ACL filters, source citation verification, eval harness</td>
                        <td>Pure structured SQL lookups with deterministic joins</td>
                      </tr>
                      <tr>
                        <td><strong>Structured Extraction Sidecar</strong></td>
                        <td>PDF invoices, insurance claims, onboarding forms feeding legacy ERPs</td>
                        <td>Strict JSON Schema validation, human review queue below confidence gate</td>
                        <td>Fixed EDI/CSV feeds already parseable with deterministic code</td>
                      </tr>
                      <tr>
                        <td><strong>Tool-Augmented Query Router</strong></td>
                        <td>Executive analytics combining structured warehouse SQL + policy documents</td>
                        <td>Read-only parameterized queries; never grant raw LLM write SQL access</td>
                        <td>Compliance workflows requiring pre-approved deterministic reports</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={styles.proofBanner}>
                <div className={styles.proofBannerBody}>
                  <p className={styles.eyebrow}>Verifiable Public Proof</p>
                  <h3>Inspect the Open-Source Production RAG Reference Repository</h3>
                  <p>
                    Review a runnable local reference for lexical retrieval, reranking, source citations, limited abstention and Recall@5/MRR evaluation gates in CI. It uses lexical scoring, not dense embeddings, and lacks authentication and tenant isolation. It demonstrates evaluation patterns; it is not a deployed customer system.
                  </p>
                </div>
                <div className={styles.proofActions}>
                  <a
                    href="https://github.com/uzairkhatri/production-rag-reference"
                    target="_blank"
                    rel="noreferrer"
                    className={styles.proofLinkPrimary}
                  >
                    View production-rag-reference on GitHub &rarr;
                  </a>
                  <a href={withBasePath("/work/production-rag/")} className={styles.proofLinkSecondary}>
                    Read Case Study
                  </a>
                  <a href="https://github.com/uzairkhatri" target="_blank" rel="noreferrer" className={styles.proofLinkSecondary}>
                    All Public Repos
                  </a>
                </div>
              </div>

              <div>
                <div className={styles.deepHeader} style={{ marginBottom: "1rem" }}>
                  <p className={styles.eyebrow}>Related Engineering Guides &amp; FAQ</p>
                  <h2>Technical Questions &amp; Deep-Dive Resources</h2>
                </div>
                <div className={styles.faqList}>
                  <div className={styles.faqItem}>
                    <h3>Should we fine-tune an LLM or build a hybrid RAG pipeline first?</h3>
                    <p>
                      Start with measured retrieval needs and compare lexical or hybrid retrieval against evaluation data. Fine-tuning teaches tone or narrow
                      formatting, whereas proprietary business facts change weekly and require citation traceability. Read
                      my <a href={withBasePath("/insights/rag-production-checklist/")} style={{ color: "#d4aa67" }}>RAG Production Checklist</a>.
                    </p>
                  </div>
                  <div className={styles.faqItem}>
                    <h3>How can we integrate AI without rewriting our ERP or CRM?</h3>
                    <p>
                      Use a read-only integration sidecar with explicit API contracts so your existing system retains state
                      and financial authority. See{" "}
                      <a href={withBasePath("/library/integrate-ai-without-replacing-software/")} style={{ color: "#d4aa67" }}>
                        Integrating AI Without Replacing Software
                      </a>.
                    </p>
                  </div>
                  <div className={styles.faqItem}>
                    <h3>What does an AI prototype need before customer rollout?</h3>
                    <p>
                      A held-out golden evaluation dataset, failure contracts for missing evidence, spend limits, and
                      isolated permissions. Review{" "}
                      <a href={withBasePath("/library/evaluating-ai-prototype-production-readiness/")} style={{ color: "#d4aa67" }}>
                        Evaluating AI Production Readiness
                      </a>.
                    </p>
                  </div>
                  <div className={styles.faqItem}>
                    <h3>How do you structure unstructured documents into operational analytics?</h3>
                    <p>
                      Normalize extraction schemas behind idempotent workers and distinguish analytical projections from
                      authoritative ledgers. Explore{" "}
                      <a href={withBasePath("/library/turning-business-data-into-decisions/")} style={{ color: "#d4aa67" }}>
                        Turning Business Data Into Decisions
                      </a>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FeaturedLanding>
    </>
  );
}
