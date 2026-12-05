import type { Metadata } from "next";
import styles from "@/app/library/library.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import AuthorBox from "@/components/AuthorBox";
import { withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";

const ogImage = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";
const canonicalUrl = "https://uzairkhatri.com/library/ai-or-conventional-automation/";

export const metadata: Metadata = {
  title: "Should You Use AI or Conventional Automation?",
  description:
    "A practical architectural decision rubric comparing deterministic rules, API integrations, and hybrid LLM workflows by failure cost and economics.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Should You Use AI or Conventional Automation? — Uzair Khatri",
    description:
      "Compare deterministic rules, integrations, and hybrid AI workflows using risk, auditability, and cost per verified business outcome.",
    url: canonicalUrl,
    images: [{ url: ogImage, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Should You Use AI or Conventional Automation? — Uzair Khatri",
    description:
      "Compare deterministic rules, integrations, and hybrid AI workflows using risk and total operating cost.",
    images: [ogImage],
  },
};

export default function AutomationDecisionArticle() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "The Problem Library", url: "https://uzairkhatri.com/library/" },
          { name: "AI or Conventional Automation", url: canonicalUrl },
        ]}
      />
      <TechArticleJsonLd
        title="Should You Use AI or Conventional Automation?"
        description="Compare deterministic rules, API integrations, and hybrid LLM workflows using failure cost and unit economics."
        url={canonicalUrl}
        image={ogImage}
        datePublished="2026-12-01"
        dateModified="2026-12-02"
      />

      <SubPageNav backHref={withBasePath("/library/")} backLabel="Problem Library" />

      <header className={styles.articleHero}>
        <div className={styles.articleHeroInner}>
          <span className={styles.seriesTag}>What Would Uzair Do? · Issue #04</span>
          <h1 className={styles.articleTitle}>Should You Use AI or Conventional Automation?</h1>
          <p className={styles.articleLead}>
            The decisive engineering question is never whether a language model can mimic a task in a demo. It is
            whether probabilistic inference lowers total cost per verified business outcome without introducing
            unacceptable operational risk.
          </p>
          <div className={styles.articleAuthorBar}>
            <span>By <strong>Uzair Khatri</strong> · AI Solutions Architect &amp; Technology Advisor</span>
            <span>·</span>
            <span>8 min read</span>
            <span>·</span>
            <time dateTime="2026-12-02">Updated Dec 2, 2026</time>
          </div>
        </div>
      </header>

      <article className={styles.articleContent}>
        <div className={styles.articleInner}>
          <h2>1. Start With Input Ambiguity and Error Consequence</h2>
          <p>
            Every automated workflow sits along two independent dimensions: how standardized the upstream inputs are, and
            how expensive a subtle mistake becomes downstream. Most failed AI projects treat these axes casually—wiring
            an expensive, non-deterministic model directly into structured accounting or fulfillment transitions where
            conventional state machines are faster, auditable, and orders of magnitude cheaper.
          </p>
          <p>
            Map the end-to-end process before evaluating vendors or prompts. Identify the authoritative database of
            record, every branching rule, exception handling paths, and what triggers human intervention today. Where
            rules already operate over clean JSON schemas, relational columns, or standard APIs, adding an LLM rarely
            creates leverage—it adds latency, drift, and ongoing evaluation maintenance.
          </p>

          <h2>2. The Four-Quadrant Automation Rubric</h2>
          <p>
            Use the following architectural triage to classify any candidate workflow before writing a single prompt:
          </p>
          <ol>
            <li>
              <strong>Structured Inputs + High Error Cost &rarr; Deterministic Software Only:</strong> Ledger entries,
              payroll disbursements, inventory allocations, and access control transitions require exact reproducibility.
              Use database constraints, webhooks, idempotency keys, and integration tests. Never substitute prompt rules
              for transactional invariants.
            </li>
            <li>
              <strong>Structured Inputs + Low Error Cost &rarr; Conventional Workflow Orchestration:</strong> Lead routing,
              notification alerts, CSV normalization, and CRM synchronization belong in queues, cron jobs, or workflow
              engines with clear dead-letter logging.
            </li>
            <li>
              <strong>Unstructured Inputs + High Error Cost &rarr; Hybrid Extraction + Human Gate:</strong> Supplier PDF
              invoices, claims attachments, regulatory questionnaires, and procurement contracts vary widely in layout.
              Use OCR or structured LLM extraction solely to <em>propose</em> normalized fields, then validate with
              deterministic business rules and route anomalies to a human reviewer.
            </li>
            <li>
              <strong>Unstructured Inputs + Moderate/Bounded Risk &rarr; Grounded AI Assistant:</strong> First-draft
              support triage, internal knowledge synthesis, and call-transcript tagging work well behind retrieval
              grounding, citations, and explicit escalation triggers when evidence is missing.
            </li>
          </ol>

          <h2>3. Keep Execution Authority Outside the Model</h2>
          <p>
            In regulated workflow and multi-agent architectures, reliability comes from separating <em>interpretation</em>{" "}
            from <em>authorization</em>. An LLM can summarize a ten-page vendor agreement or classify a customer email;
            it should never own the authority to approve a payout or mutate permissions directly inside a database.
          </p>
          <p>
            Design your application service to own allowed state transitions explicitly:
          </p>
          <ul>
            <li>Require strict Pydantic or JSON Schema contracts on every model response.</li>
            <li>Cross-check extracted totals, supplier identifiers, and tax codes against authoritative ERP records deterministically.</li>
            <li>Bind approvals to actor identity, record version checksums, and policy rules in server code.</li>
            <li>Provide a zero-AI manual override queue whenever extraction confidence falls below threshold or APIs time out.</li>
          </ul>

          <h2>4. An Illustrative Finance &amp; Invoice Triage Calculation</h2>
          <p>
            Compare total cost per <strong>correctly resolved case</strong> rather than price per API token. Suppose an
            operations team processes 1,000 incoming vendor documents monthly (purely illustrative figures for modeling):
          </p>
          <ul>
            <li>
              <strong>Scenario A (Manual entry only):</strong> At 6 minutes per document and $30/hour fully loaded labor,
              1,000 cases require 100 hours ($3,000/month), with occasional manual re-keying typos.
            </li>
            <li>
              <strong>Scenario B (Deterministic EDI + Hybrid Extraction Sidecar):</strong> Structured e-invoices parse at
              near-zero compute cost. Unstructured PDFs run through schema-validated extraction ($40 API/infra) plus
              automated purchase-order matching. If 85% clear checks automatically and 15% (150 flagged exceptions) route to
              human verification (~15 hours = $450), direct handling drops to $490/month—plus engineering amortization
              to maintain validation rules and regression tests.
            </li>
          </ul>
          <p>
            If false approvals skip verification checks and wire duplicate vendor payments, however, one undetected error
            can wipe out a year of labor savings. That is why hybrid workflows pair extraction with deterministic
            duplicate checks and strict escalation rules rather than chasing "100% touchless automation" prematurely.
          </p>

          <h2>5. How to Run a Controlled Side-by-Side Shadow Pilot</h2>
          <p>
            Before replacing an existing conventional workflow, run a shadow evaluation over 200 to 500 historical cases
            that include messy real-world inputs: missing fields, scanned tables, amended orders, and adversarial edge
            cases. Keep your deterministic pipeline as the live baseline while logging candidate AI proposals silently.
          </p>
          <p>
            Score disagreements across four buckets: missing source context, schema mismatch, hallucinated field values,
            and policy violation. Only promote the hybrid capability when it measurably beats the baseline on exception
            resolution time <em>without</em> exceeding your false-acceptance tolerance. If deterministic parsing or simple
            validation fixes 80% of the friction at one-tenth the operational complexity, ship the conventional fix first.
          </p>

          <h2>6. Governance &amp; Rollback Requirements</h2>
          <p>
            Every automated workflow needs a deterministic rollback path and explicit audit accountability. Log the raw
            upstream document checksum, normalized extraction JSON, rule-engine decision, and approving human operator ID
            whenever overrides occur. When upstream partner formats change unexpectedly, feature flags should route traffic
            back to conventional manual queues in seconds without blocking payroll, fulfillment, or billing commitments.
          </p>

          <p>
            Related resources:{" "}
            <a href={withBasePath("/library/reduce-operational-costs/")}>Reducing Operational Costs Without Layoffs</a>,{" "}
            <a href={withBasePath("/library/integrate-ai-without-replacing-software/")}>Integrating AI Around Existing Software</a>,
            and <a href={withBasePath("/services/ai-agents/")}>Multi-Agent Workflows &amp; Guardrails Advisory</a>.
          </p>

          <p>For a documented example of conventional document capture, routing and access controls in regulated operations, see the <a href={withBasePath("/work/efu-life/")}>enterprise insurer workflow case study</a>. It illustrates why digitizing documents is only one part of the workflow.</p>

          <AuthorBox />

          <div className={styles.inquiryCtaBox}>
            <h3 className={styles.inquiryCtaTitle}>Not sure whether AI or conventional engineering fits best?</h3>
            <p className={styles.inquiryCtaDesc}>
              Bring your workflow constraint and error tolerance. We will compare deterministic vs. hybrid options
              objectively before writing code.
            </p>
            <a className={styles.inquiryCtaBtn} href={withBasePath("/#contact-card")} data-source="library_ai_vs_automation">
              Discuss an Architecture Problem &rarr;
            </a>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
