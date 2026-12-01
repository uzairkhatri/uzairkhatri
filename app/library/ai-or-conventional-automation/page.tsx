import type { Metadata } from "next";
import styles from "@/app/library/library.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import { withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";

const ogImage = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";
const canonicalUrl = "https://uzairkhatri.com/library/ai-or-conventional-automation/";

export const metadata: Metadata = {
  title: "Should You Use AI or Conventional Automation?",
  description:
    "A business-first framework for choosing rules, integrations, or AI based on uncertainty, risk and total cost.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Should You Use AI or Conventional Automation? — Uzair Khatri",
    description:
      "A business-first framework for choosing rules, integrations, or AI based on uncertainty, risk and total cost.",
    url: canonicalUrl,
    images: [{ url: ogImage, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Should You Use AI or Conventional Automation? — Uzair Khatri",
    description:
      "A business-first framework for choosing rules, integrations, or AI based on uncertainty, risk and total cost.",
    images: [ogImage],
  },
};

export default function AutomationDecisionArticle() {
return <div className={styles.page}>
<BreadcrumbJsonLd items={[{name:"Home",url:"https://uzairkhatri.com/"},{name:"The Problem Library",url:"https://uzairkhatri.com/library/"},{name:"AI or Conventional Automation",url:canonicalUrl}]} />
<TechArticleJsonLd title="Should You Use AI or Conventional Automation?" description="Choose automation based on uncertainty, risk and total cost." url={canonicalUrl} image={ogImage} datePublished="2026-12-01" dateModified="2026-12-01" />
<SubPageNav backHref={withBasePath("/library/")} backLabel="Problem Library" />
<header className={styles.articleHero}><div className={styles.articleHeroInner}><span className={styles.seriesTag}>What Would Uzair Do? · Issue #04</span><h1 className={styles.articleTitle}>Should You Use AI or Conventional Automation?</h1><p className={styles.articleLead}>The right question is not whether AI can perform a task. It is whether AI improves the business outcome enough to justify its uncertainty and operating cost.</p><div className={styles.articleAuthorBar}>By Uzair Khatri · AI Solutions Architect &amp; Technology Advisor <span>·</span> <time dateTime="2026-12-01">Published Dec 1, 2026</time></div></div></header>
<article className={styles.articleContent}><div className={styles.articleInner}>
<h2>Start with the decision, not the model</h2><p>Map the workflow from input to outcome. Identify the source of truth, the decision rules, exceptions, and the cost of a wrong action. If a decision can be expressed as stable rules over structured data, conventional code is usually the simpler starting point. If the input requires interpreting ambiguous language or documents, AI may be useful.</p>
<h2>Three architectures worth comparing</h2><ul><li><strong>Rules and integrations:</strong> Use APIs, queues and validation for predictable tasks such as matching order identifiers, synchronizing statuses and applying approved pricing rules.</li><li><strong>AI-assisted decisions:</strong> Use a model to extract or classify ambiguous information, then validate its output and route uncertain cases for review.</li><li><strong>Hybrid workflows:</strong> Keep authorization, financial calculations and state changes in conventional code. Let AI handle interpretation where measured performance warrants it.</li></ul>
<h2>An illustrative invoice workflow</h2><p>Imagine a finance team receiving invoices as PDFs and structured electronic records. Structured invoices can be parsed directly. For inconsistent PDFs, OCR or a model may propose fields. Neither should independently approve payment. Match the proposed values against purchase orders, check duplicates, validate supplier identity and route discrepancies to a reviewer. The payment system remains responsible for authorization.</p>
<h2>Compare the cost of completed work</h2><p>Measure cost per correctly completed case, including model usage, infrastructure, human review, maintenance and rework. Compare both approaches on the same representative cases. For example, an illustrative 1,000-case batch costing $100 in processing and $200 in review costs $0.30 per attempted case; if only 900 cases are correctly completed, the cost per correct completion is about $0.33. These are hypothetical figures, not client results.</p>
<h2>Set a decision gate before rollout</h2><p>Define acceptable error rates by consequence, review workload, latency and operating budget. Test on representative and difficult inputs, including missing fields and conflicting records. Start with a limited rollout and monitor exceptions. If the AI approach cannot outperform the simpler baseline within those constraints, keep the conventional workflow.</p>
<p>For related decisions, read <a href={withBasePath("/library/reduce-operational-costs/")}>reducing operational costs</a> and <a href={withBasePath("/library/evaluating-ai-prototype-production-readiness/")}>evaluating AI production readiness</a>.</p>
<h2>Keep authority outside the model</h2><p>In production multi-agent work where I owned the architecture, validation and clarification were explicit workflow stages rather than instructions buried in a prompt. That separation is useful beyond AI search: the workflow owns allowed transitions and the model proposes content.</p><p>For an approval workflow, represent states and allowed transitions in deterministic code. Bind each approval to the actor, policy version and record version; reject stale approvals after material changes. Model extraction can reduce clerical effort, but cannot create authorization. Test duplicate requests, missing approvers, revoked permissions and changed amounts. Compare rules-only and hybrid designs using exception handling time and false acceptance rates.</p>
<h2>Run a side-by-side pilot</h2><p>Select a representative batch with clean records, ambiguous documents and rare but costly exceptions. Keep the current workflow as the baseline. Run candidate extraction in shadow mode without writing to the payment system. Have reviewers classify disagreements by missing evidence, incorrect extraction and policy violations. A model that performs well on ordinary invoices but misses duplicate payments should not be promoted on average accuracy alone.</p><p>Choose explicit exit criteria before the pilot: review minutes per accepted case, false approvals, unresolved exceptions and total operating cost. Include the cost of maintaining prompts, model versions and rules. If the deterministic baseline meets the requirement, stop there. If AI improves document interpretation but not authorization, deploy only that narrower capability.</p>
<h2>From my engineering experience</h2><p>In regulated insurance projects, I automated five IBM FileNet approval workflows across two insurers, mapping manual approvals into traceable service steps. Turnaround fell from weeks to days. The lesson was not that every workflow needs a model: explicit routing and auditability can deliver value without probabilistic decisions.</p>
<div className={styles.inquiryCtaBox}><h3 className={styles.inquiryCtaTitle}>Not sure which approach fits your workflow?</h3><p className={styles.inquiryCtaDesc}>Start with the business bottleneck and compare the simplest viable solutions.</p><a className={styles.inquiryCtaBtn} href={withBasePath("/#contact")}>Discuss an Architecture Problem</a></div>
</div></article><Footer /></div>;
}
