import type { Metadata } from "next";
import FeaturedLanding from "@/components/FeaturedLanding";
import styles from "@/components/FeaturedLanding.module.css";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

const image = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";

export const metadata: Metadata = {
  title: "AI Architecture & Cost Audit Sprint",
  description:
    "A focused 2-week technical audit for AI systems and SaaS platforms: isolating hallucination vectors, token cost leaks, security gaps, and scale risks.",
  alternates: {
    canonical: "https://uzairkhatri.com/services/ai-audit/",
  },
  openGraph: {
    title: "AI Architecture & Cost Audit Sprint | Uzair Khatri",
    description: "Focused 2-week architectural audit to isolate hallucination vectors, token cost leaks, and scale risks.",
    url: "https://uzairkhatri.com/services/ai-audit/",
    images: [{ url: image, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Architecture & Cost Audit Sprint | Uzair Khatri",
    description: "Focused 2-week architectural audit to isolate hallucination vectors, token cost leaks, and scale risks.",
    images: ["https://uzairkhatri.com/img/og-image.png"],
  },
};

export default function AIAuditServicePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "Services", url: "https://uzairkhatri.com/services/ai-systems/" },
          { name: "AI Architecture Audit", url: "https://uzairkhatri.com/services/ai-audit/" },
        ]}
      />
      <FeaturedLanding
        eyebrow="2-Week Rapid Architecture Diagnostic"
        title={<>The full audit, <em>when one risk isn’t enough.</em></>}
        intro="The $250 Pre-Mortem covers one agreed problem. For a broader audit, I scope a custom-quoted, planned two-week diagnostic sprint across agreed risk areas: data boundaries, cost, resilience and evaluation. Timing starts after scope acceptance, access to required materials and confirmed availability. Deliverables are agreed before work begins; they may include reproducible tests, proposed code diffs and a prioritized remediation plan."
        proof="Backed by my open-source Production AI Readiness CLI and structured evaluation rubrics for pre-launch review."
        primaryLabel="Book a free 30-minute call"
        primaryHref={BOOKING_URL}
        secondaryLabel="Start smaller: $250 Pre-Mortem"
        secondaryHref={withBasePath("/audit/")}
        stats={[
          { value: "14 Days", label: "Planned cadence after scope, materials and availability are confirmed" },
          { value: "Code + Evals", label: "Agreed proposed diffs and reproducible failure tests" },
          { value: "Cost Clarity", label: "Per-workflow token & cloud unit-cost breakdown" },
        ]}
        phoneSectionLabel="Jump to diagnostic scope"
        sectionEyebrow="Diagnostic Scope"
        sectionTitle="Four structural areas stress-tested across your stack."
        sectionIntro="I review agreed failure paths across prompt inputs, retrieval filters, backend execution and unit economics."
        cards={[
          {
            eyebrow: "01 / Security & Privacy",
            title: "Prompt Injection & Data Boundary Audit",
            text: "Testing tenant isolation in vector stores, pre-retrieval ACL checks, indirect document injection vectors, and tool authorization gaps.",
          },
          {
            eyebrow: "02 / FinOps & Unit Economics",
            title: "Token Spend & Cloud Cost Attribution",
            text: "Mapping per-workflow token burn, oversized context windows, retry amplification, and candidate caching or smaller-model routing wins.",
          },
          {
            eyebrow: "03 / Resiliency & Concurrency",
            title: "Model Failover & Blocking Path Review",
            text: "Identifying synchronous request timeouts, provider HTTP 429 cascades, stale caches, and missing idempotency controls; implementation is separately scoped.",
          },
          {
            eyebrow: "04 / Evaluation & Gates",
            title: "Agent State & Regression Testing",
            text: "Establishing golden test scenarios for ambiguous queries, missing evidence, and schema validation before code reaches customers.",
          },
        ]}
        stepsEyebrow="14-Day Sprint Cadence"
        stepsTitle="What happens across all four audit phases."
        steps={[
          { number: "01", title: "Repository & Trace Ingestion (Days 1–3)", text: "Review codebase, prompt pipelines, vector schemas, cloud spend, and production logs." },
          { number: "02", title: "Adversarial & Scale Stress-Testing (Days 4–7)", text: "Exercise edge queries, ACL boundaries, concurrency spikes, and provider timeout behavior." },
          { number: "03", title: "Code Diffs & Cost Roadmap (Days 8–11)", text: "Prepare prioritized engineering tickets, schema hardening diffs, and unit-cost projections." },
          { number: "04", title: "Executive Briefing & Handoff (Days 12–14)", text: "Walk leadership and engineers through findings, trade-offs, and safe rollout gates." },
        ]}
        closingTitle="Don't wait for an outage, cross-tenant leak, or surprise API bill."
        closingText="Spend 30 minutes reviewing your current stack to confirm whether the 2-week diagnostic sprint fits your timeline."
      >
        <section className={styles.deepSection} aria-labelledby="audit-deliverables-rubric">
          <div className={styles.container}>
            <div className={`${styles.dossierFrame} ${styles.deepInner}`}>
              <div className={styles.deepHeader}>
                <p className={styles.eyebrow}>Audit Evaluation Framework</p>
                <h2 id="audit-deliverables-rubric">What a Scoped Audit Can Deliver Before Launch</h2>
                <p>
                  Whether preparing an AI feature for enterprise procurement or diagnosing rising token spend on an
                  already-live product, teams rarely lack ideas—they need independent verification of failure risk.
                </p>
              </div>

              <div className={styles.deepGrid}>
                <article className={styles.deepCard}>
                  <h3>Who Typically Commissions a 2-Week Sprint</h3>
                  <p>
                    Founders, CTOs, and VPs of Engineering bring this diagnostic in right before a major enterprise rollout
                    or immediately after staging telemetry shows erratic answers or climbing cloud spend:
                  </p>
                  <ul>
                    <li>AI SaaS products preparing for SOC 2 or enterprise tenant isolation reviews</li>
                    <li>Teams migrating prototype LangChain/notebook flows into FastAPI &amp; worker queues</li>
                    <li>Engineering orgs whose per-customer LLM bill threatens unit gross margins</li>
                  </ul>
                </article>

                <article className={styles.deepCard}>
                  <h3>Concrete Code &amp; Verification Outputs</h3>
                  <p>
                    Deliverables depend on the agreed access and scope. Examples of engineering artifacts include:
                  </p>
                  <ul>
                    <li>Annotated repository review pinpointing synchronous blocking paths and retry bugs</li>
                    <li>Starter evaluation harness testing adversarial inputs, empty retrieval, and ACL rules</li>
                    <li>Quantified cost-reduction roadmap ranked by engineering effort vs. unit-cost leverage</li>
                  </ul>
                </article>
              </div>

              <div className={styles.comparisonWrap}>
                <table className={styles.comparisonTable}>
                  <thead>
                    <tr>
                      <th>Audit Dimension</th>
                      <th>Common Hidden Defect Found</th>
                      <th>Tangible Sprint Deliverable</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>Retrieval &amp; Citation Integrity</strong></td>
                      <td>Vector store returning chunks user lacks ACL rights to view</td>
                      <td>Metadata filter spec + retrieval recall benchmark script</td>
                    </tr>
                    <tr>
                      <td><strong>Agent &amp; Tool Safety</strong></td>
                      <td>Unbounded retries or direct database mutation without validation</td>
                      <td>Schema validation layer + idempotency &amp; circuit-breaker diff</td>
                    </tr>
                    <tr>
                      <td><strong>LLM Cost &amp; Latency</strong></td>
                      <td>Frontier models handling simple classification or bloated prompts</td>
                      <td>Tiered routing matrix + semantic cache strategy + TCO sheet</td>
                    </tr>
                    <tr>
                      <td><strong>Observability &amp; Release Gates</strong></td>
                      <td>Zero correlation between user request, prompts, retrieval &amp; error</td>
                      <td>OpenTelemetry span schema + CI golden evaluation suite</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className={styles.proofBanner}>
                <div className={styles.proofBannerBody}>
                  <p className={styles.eyebrow}>Open-Source Audit Rubric</p>
                  <h3>Inspect the Production AI Readiness Repository on GitHub</h3>
                  <p>
                    Review the public static readiness checklist and scoring criteria before booking. The CLI does not certify production safety.
                  </p>
                </div>
                <div className={styles.proofActions}>
                  <a
                    href="https://github.com/uzairkhatri/production-ai-readiness"
                    target="_blank"
                    rel="noreferrer"
                    className={styles.proofLinkPrimary}
                  >
                    View production-ai-readiness on GitHub &rarr;
                  </a>
                  <a href={withBasePath("/audit/")} className={styles.proofLinkSecondary}>
                    Explore the $250 Pre-Mortem
                  </a>
                  <a href="https://github.com/uzairkhatri" target="_blank" rel="noreferrer" className={styles.proofLinkSecondary}>
                    GitHub Profile
                  </a>
                </div>
              </div>

              <div>
                <div className={styles.deepHeader} style={{ marginBottom: "1rem" }}>
                  <p className={styles.eyebrow}>Related FinOps &amp; Readiness Guides</p>
                  <h2>Further Reading Before Your Sprint</h2>
                </div>
                <div className={styles.faqList}>
                  <div className={styles.faqItem}>
                    <h3>How should we allocate our first $10,000 in AI engineering?</h3>
                    <p>
                      Avoid upfront custom model training and focus budget on evaluated workflow slices and baseline
                      instrumentation. Read{" "}
                      <a href={withBasePath("/library/first-10000-ai-investment/")} style={{ color: "#d4aa67" }}>
                        Where to Spend Your First $10,000 on AI
                      </a>.
                    </p>
                  </div>
                  <div className={styles.faqItem}>
                    <h3>Why are technology and API costs rising faster than revenue?</h3>
                    <p>
                      Break infrastructure, model tokens, retry amplification, and exception labor into cost per
                      completed business outcome. See{" "}
                      <a href={withBasePath("/library/technology-costs-growing-faster-than-business/")} style={{ color: "#d4aa67" }}>
                        Why Technology Costs Grow Faster Than Your Business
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
