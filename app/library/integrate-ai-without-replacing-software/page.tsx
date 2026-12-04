import type { Metadata } from "next";
import styles from "@/app/library/library.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import AuthorBox from "@/components/AuthorBox";
import { withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";

const ogImage = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";
const canonicalUrl = "https://uzairkhatri.com/library/integrate-ai-without-replacing-software/";

export const metadata: Metadata = {
  title: "How to Integrate AI Without Replacing Existing Software",
  description:
    "Integrate AI workflows around legacy ERPs, CRMs, and document systems using read-only adapters, sidecar APIs, and deterministic write gates.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "How to Integrate AI Without Replacing Existing Software — Uzair Khatri",
    description:
      "Add AI automation around existing core systems without surrendering transaction integrity or rewriting stable backends.",
    url: canonicalUrl,
    images: [{ url: ogImage, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Integrate AI Without Replacing Existing Software — Uzair Khatri",
    description:
      "Use read-only sidecar adapters, webhook shadow queues, and deterministic authorization gates around existing systems.",
    images: [ogImage],
  },
};

export default function IntegrateWithoutReplacingArticle() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "The Problem Library", url: "https://uzairkhatri.com/library/" },
          { name: "Integrate AI Without Replacing Software", url: canonicalUrl },
        ]}
      />
      <TechArticleJsonLd
        title="How to Integrate AI Without Replacing Existing Software"
        description="Use sidecar APIs, read-only adapters, and permissioned write gates to integrate AI without replacing legacy core software."
        url={canonicalUrl}
        image={ogImage}
        datePublished="2026-12-01"
        dateModified="2026-12-02"
      />

      <SubPageNav backHref={withBasePath("/library/")} backLabel="Problem Library" />

      <header className={styles.articleHero}>
        <div className={styles.articleHeroInner}>
          <span className={styles.seriesTag}>What Would Uzair Do? · Issue #08</span>
          <h1 className={styles.articleTitle}>How to Integrate AI Without Replacing Existing Software</h1>
          <p className={styles.articleLead}>
            Many enterprises delay practical AI capabilities for years because vendors pitch full platform rip-and-replace
            migrations. In practice, your existing ERP, CRM, and claims engines already encode years of audited business
            rules—treat them as authoritative systems of record and layer AI cleanly beside them.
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
          <h2>1. Preserve Your System of Record and Compliance Perimeter</h2>
          <p>
            Existing enterprise software persists not out of inertia alone, but because payroll calculations, pricing
            tiers, regulatory audit logs, and role hierarchies already pass financial and legal scrutiny. Asking an LLM
            wrapper to replace or bypass those databases invites silent data drift, permission escalation, and broken
            reconciliation.
          </p>
          <p>
            Instead of duplicating sensitive operational databases into an external vendor sandbox, start by exposing a
            narrow, read-only interface returning strictly required record attributes filtered by the calling user&apos;s
            existing authorization scope.
          </p>

          <h2>2. Four Safe Sidecar Integration Patterns</h2>
          <ol>
            <li>
              <strong>Read-Only Retrieval Adapter:</strong> Sync permitted records and document revisions incrementally
              into an isolated search index annotated with tenant and role metadata. Enforce permission checks inside the
              retrieval query itself—never post-generation.
            </li>
            <li>
              <strong>Draft-and-Review Assistant Layer:</strong> Use AI to pre-populate onboarding summaries, structured
              claims extractions, or support drafts directly inside existing operator queues while requiring deterministic
              human submission to commit changes.
            </li>
            <li>
              <strong>Webhook / Event Enrichment Queue:</strong> Consume incoming customer attachments or tickets
              asynchronously via queues, classify intent or extract entities behind strict JSON schemas, and post structured
              tags back through standard authenticated REST APIs.
            </li>
            <li>
              <strong>Idempotent Command Proxy for Constrained Writes:</strong> Whenever an agent workflow is authorized
              to trigger state updates, route every command through existing application validation services using unique
              idempotency keys, version locks, and full audit trails—never raw SQL writes.
            </li>
          </ol>

          <h2>3. Protect Against Indirect Prompt Injection and Stale Context</h2>
          <p>
            When integrating external emails, customer uploads, or third-party supplier PDFs around legacy workflows,
            untrusted input text must never gain elevated API privileges. Separate data retrieval from tool policy:
            retrieved documents can inform suggested answers, but only server-verified user tokens determine permitted
            endpoints.
          </p>
          <p>
            Simultaneously propagate record revision timestamps and deletion tombstones from core systems into retrieval
            indices. Operators lose confidence immediately if an assistant cites an archived policy or superseded invoice
            status because nightly batch jobs lagged behind transactional updates.
          </p>

          <h2>4. Shadow Rollout Before Any Live Automation</h2>
          <p>
            Deploy new integration sidecars in silent shadow mode first. Run proposed classifications or schema
            extractions in parallel while operators continue normal workflows, logging agreements, latency, and permission
            rejections cleanly. Test revoked user sessions, duplicate webhook retries, upstream API timeouts, and malformed
            attachments deliberately in staging before turning draft suggestions live.
          </p>

          <h2>5. Preserve Graceful Degradation When External Models Fail</h2>
          <p>
            Treating external LLM endpoints as hard synchronous dependencies inside legacy ERP screens turns vendor
            downtime into stalled operations floors. Wrap every AI enrichment request inside short network timeouts,
            queued retries, and deterministic UI fallbacks so customer service reps and finance teams keep processing
            orders uninterrupted if a model provider experiences a regional outage.
          </p>
          <p>
            Because your core system of record remains untouched and authoritative throughout integration, disabling or
            rolling back an experimental sidecar feature never threatens transactional history or compliance reporting.
          </p>

          <p>
            Related reading:{" "}
            <a href={withBasePath("/work/efu-life/")}>Enterprise Document Workflow Architecture</a>,{" "}
            <a href={withBasePath("/insights/rag-production-checklist/")}>RAG Production Readiness Checklist</a>, and{" "}
            <a href={withBasePath("/services/ai-systems/")}>Production AI &amp; Integration Systems Advisory</a>.
          </p>

          <p>For a documented example of conventional document capture, routing and access controls in regulated operations, see the <a href={withBasePath("/work/efu-life/")}>enterprise insurer workflow case study</a>. It illustrates why digitizing documents is only one part of the workflow.</p>

          <AuthorBox />

          <div className={styles.inquiryCtaBox}>
            <h3 className={styles.inquiryCtaTitle}>Need AI capability around a mission-critical legacy platform?</h3>
            <p className={styles.inquiryCtaDesc}>
              We can design clean read/write API boundaries that deliver automation gains while preserving existing audit
              and compliance controls.
            </p>
            <a className={styles.inquiryCtaBtn} href={withBasePath("/#contact")}>
              Discuss an Architecture Problem &rarr;
            </a>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
