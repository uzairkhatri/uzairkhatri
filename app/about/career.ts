// Public career milestones use broad periods supported by the supplied career history.
// Avoid disputed promotion dates, private employer/client identities and unverified metrics.
// The selected projects are listed separately because their periods are not confirmed.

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
    period: "2026",
    role: "Contract Software Engineer",
    where: "Commercial software products",
    summary:
      "Worked on commercial WordPress products and AI-assisted engineering workflows, applying code review standards, debugging and integration fixes to production software.",
  },
  {
    period: "2024–2026",
    role: "Solutions Architect",
    where: "AI search visibility platform",
    summary:
      "Designed production LLM workflows using multi-agent orchestration, retrieval, asynchronous processing and output evaluation. Replaced manual research with LLM search monitoring.",
    link: { href: "/case-studies/", label: "Selected work" },
  },
  {
    period: "2017–2024",
    role: "Engineer to Solutions Architect",
    where: "Savyour, fintech / cashback rewards",
    summary:
      "Progressed from backend engineering and technical leadership to system architecture. Built and maintained APIs, mentored engineers, and designed idempotent partner-webhook ingestion, a double-entry rewards ledger, caching for sale-day peaks and a payout queue with operator escalation.",
    link: { href: "/work/savyour/", label: "Savyour case study" },
  },
  {
    period: "2012–2017",
    role: "Software and commerce engineering",
    where: "Business applications, web platforms and e-commerce",
    summary:
      "Started in software development in 2012 with desktop business software and client web platforms. Developed PHP applications, CMS extensions, REST APIs, Magento payment and shipping modules, and supported e-commerce workflows from order to settlement. Expanded into technical design, deployment and application reliability.",
  },
];

export const selectedProjects: CareerStep[] = [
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
];

export const industries: { name: string; href?: string }[] = [
  { name: "Fintech & payments", href: "/work/savyour/" },
  { name: "Insurance & enterprise workflows", href: "/work/efu-life/" },
  { name: "Marketplaces & e-commerce" },
  { name: "Education platforms", href: "/work/classflow/" },
  { name: "Production AI & RAG", href: "/work/production-rag/" },
];
