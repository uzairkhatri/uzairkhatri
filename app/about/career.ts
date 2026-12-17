// Single source of truth for the public career timeline (WEB-006).
// Every entry is public-safe: no client identities beyond those already published
// on this site, no metrics, no personal identifiers.
// "[FILL: …]" marks a fact the owner must confirm. tests/about-career.test.cjs
// fails while any placeholder remains, so this page cannot ship unconfirmed.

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
    where: "Independent",
    summary:
      "Helping CTOs and founders decide what is worth building, AI, simpler automation or a fix to an existing system, then designing the version that holds up in production. Public references: a RAG evaluation reference with CI quality gates and a production-AI readiness CLI.",
    link: { href: "/work/production-rag/", label: "Production RAG reference" },
  },
  {
    period: "[FILL: years]",
    role: "AI search platform engineering",
    where: "[FILL: approved public description]",
    summary:
      // Same wording as the live homepage card (components/HomeOverview.tsx); nothing beyond what is already published.
      "Replaced manual research (analysts pasting prompts into chatbots by hand, every week) with LLM search monitoring.",
    link: { href: "/case-studies/", label: "Selected work" },
  },
  {
    period: "2017 – [FILL: end year]",
    role: "[FILL: confirmed title progression, e.g. Lead Engineer → Associate Architect → Solution Architect]",
    where: "Savyour (fintech / cashback) [FILL: confirm employer name used on CV and LinkedIn]",
    summary:
      "[FILL: confirm 'joined as engineer #2'] Grew with Pakistan's first cashback platform from early engineering to architecture: idempotent partner-webhook ingestion, a double-entry rewards ledger, caching for sale-day peaks and a payout queue with operator escalation.",
    link: { href: "/work/savyour/", label: "Savyour case study" },
  },
  {
    period: "[FILL: confirmed years]",
    role: "[FILL: confirmed title] — IBM FileNet",
    where: "Life insurance (enterprise document workflows)",
    summary:
      "Moved paper-based insurance approval chains into digital workflows: document capture, a central repository, case routing with multi-tier approvals, directory-based access control and audit history.",
    link: { href: "/work/efu-life/", label: "Insurance workflow case study" },
  },
  {
    period: "2012 – 2016",
    role: "Web and commerce engineering",
    where: "Software houses and agencies, Karachi",
    summary:
      "The foundation years: building and maintaining client web applications and e-commerce systems, including custom payment and shipping modules. Where the habit of owning production behaviour, not just shipping features, started.",
  },
];

export const industries: { name: string; href?: string }[] = [
  { name: "Fintech & payments", href: "/work/savyour/" },
  { name: "Insurance & enterprise workflows", href: "/work/efu-life/" },
  { name: "Marketplaces & e-commerce" },
  { name: "Education platforms", href: "/work/classflow/" },
  { name: "Production AI & RAG", href: "/work/production-rag/" },
];
