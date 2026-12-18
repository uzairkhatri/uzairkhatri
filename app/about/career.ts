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
  {
    period: "Earlier work",
    role: "Business applications & operations software",
    where: "Selected historical desktop projects",
    summary:
      "Earlier project work included school administration software for accounts, inventory, reporting and notifications; trading software for sales, purchases and ledgers; pharmacy medicine inventory and transaction reporting; and travel-agency ticketing and customer records. This work gave me hands-on exposure to accounting, stock control, customer records and operational reporting.",
  },
];

export const industries: { name: string; href?: string }[] = [
  { name: "Fintech & payments", href: "/work/savyour/" },
  { name: "Insurance & enterprise workflows", href: "/work/efu-life/" },
  { name: "Marketplaces & e-commerce" },
  { name: "Trading & business operations" },
  { name: "Pharmacy operations" },
  { name: "Travel services" },
  { name: "Education platforms", href: "/work/classflow/" },
  { name: "Production AI & RAG", href: "/work/production-rag/" },
];


// Each entry explains a capability in context. The linked cases are examples, not
// a claim that every tool listed was used in that particular engagement.
export type TechnicalCapability = {
  title: string;
  tools: string;
  summary: string;
  proof?: { href: string; label: string };
};

export const technicalBreadth: TechnicalCapability[] = [
  {
    title: "Production AI & agent architecture",
    tools: "Python · FastAPI · LangGraph · Qdrant · RAG",
    summary: "Designed agent orchestration, grounded retrieval, typed outputs, queues, evaluation and cost controls. Built engineering references that demonstrate measurable retrieval quality and release gates.",
    proof: { href: "/work/production-rag/", label: "Explore the RAG reference" },
  },
  {
    title: "Distributed backends & financial systems",
    tools: "PHP · Laravel · Lumen · Redis · PostgreSQL · Celery",
    summary: "Built backend APIs and merchant integrations, then designed transaction boundaries, idempotent event ingestion, rewards ledgers, asynchronous processing and caching for high-traffic financial workflows.",
    proof: { href: "/work/savyour/", label: "Explore the fintech case study" },
  },
  {
    title: "Enterprise applications & integration",
    tools: "Java · Spring Boot · IBM FileNet · LDAP · REST APIs",
    summary: "Worked on regulated document workflows: secure service integrations, records capture, case routing, approvals, permissions and audit history. Earlier experience included desktop .NET development; database experience includes SQL Server.",
    proof: { href: "/work/efu-life/", label: "Explore the insurance case study" },
  },
  {
    title: "Full-stack web & commerce platforms",
    tools: "JavaScript · React/Next.js · PHP · WordPress · Magento · OpenCart",
    summary: "Worked across client-facing web applications, CMS modules and API integrations, including commerce workflows for payments, orders and shipping. This broader product experience informs how I design interfaces and integrations.",
  },
  {
    title: "Cloud infrastructure & data platforms",
    tools: "AWS · SQS · Docker · Kubernetes · MySQL · MongoDB · Redis",
    summary: "Designed around asynchronous processing, scalable service boundaries, durable data stores, caching, observability and recovery. Considered how infrastructure choices affect latency, reliability and operating cost.",
    proof: { href: "/work/classflow/", label: "Explore a distributed SaaS case study" },
  },
  {
    title: "Engineering leadership & delivery",
    tools: "Design reviews · ADRs · RFCs · CI/CD · automated testing",
    summary: "Progressed from shipping features to mentoring engineers, setting architecture standards and reviewing designs. I use technical documentation, code reviews and release checks to make systems maintainable beyond the initial build.",
    proof: { href: "/library/evaluating-ai-prototype-production-readiness/", label: "Explore my production-readiness approach" },
  },
];
