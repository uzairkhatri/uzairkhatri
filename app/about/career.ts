// Single source of truth for the public career section (WEB-006).
// VERIFIED-ONLY VARIANT: every role label and summary below is already published on this
// site (case-study headers and homepage cards) or is a neutral description of the work.
// No dates beyond "Now", no employer names beyond published case studies, no metrics.
// When the owner confirms dates and titles, add them here; any FILL placeholder marker
// makes tests/about-career.test.cjs fail, so unconfirmed facts cannot ship.

export type CareerStep = {
  period: string;
  role: string;
  where: string;
  summary: string;
  link?: { href: string; label: string };
};

export const career: CareerStep[] = [
  {
    period: "Now",
    role: "AI Solutions Architect & Technology Advisor",
    where: "Architecture review and production AI",
    summary:
      "Helping CTOs and founders decide what is worth building, AI, simpler automation or a fix to an existing system, then designing the version that holds up in production. Public references: a RAG evaluation reference with CI quality gates and a production-AI readiness CLI.",
    link: { href: "/work/production-rag/", label: "Production RAG reference" },
  },
  {
    period: "AI platforms",
    role: "Solutions Architect",
    where: "AI search visibility platform",
    summary:
      // Same wording as the live homepage card (components/HomeOverview.tsx).
      "Replaced manual research (analysts pasting prompts into chatbots by hand, every week) with LLM search monitoring.",
    link: { href: "/case-studies/", label: "Selected work" },
  },
  {
    period: "Fintech",
    role: "Solutions Architect",
    where: "Savyour, fintech / cashback rewards",
    summary:
      "Architecture for a cashback platform's busiest days: idempotent partner-webhook ingestion, a double-entry rewards ledger, caching for sale-day peaks and a payout queue with operator escalation.",
    link: { href: "/work/savyour/", label: "Savyour case study" },
  },
  {
    period: "EdTech",
    role: "Lead Architect",
    where: "ClassFlow, live tutoring SaaS",
    summary:
      "Replaced hours of manual tutor dispatch and spreadsheet payouts with an automated scheduling and payout pipeline.",
    link: { href: "/work/classflow/", label: "ClassFlow case study" },
  },
  {
    period: "Insurance",
    role: "Enterprise document workflow architecture",
    where: "Enterprise insurer",
    summary:
      "Moved paper-based insurance approval chains into digital workflows: document capture, a central repository, case routing with multi-tier approvals, directory-based access control and audit history.",
    link: { href: "/work/efu-life/", label: "Insurance workflow case study" },
  },
  {
    period: "Foundations",
    role: "Web and commerce engineering",
    where: "Early career",
    summary:
      "Building and maintaining client web applications and e-commerce systems. Where the habit of owning production behaviour, not just shipping features, started.",
  },
];

export const industries: { name: string; href?: string }[] = [
  { name: "Fintech & payments", href: "/work/savyour/" },
  { name: "Insurance & enterprise workflows", href: "/work/efu-life/" },
  { name: "Marketplaces & e-commerce" },
  { name: "Education platforms", href: "/work/classflow/" },
  { name: "Production AI & RAG", href: "/work/production-rag/" },
];
