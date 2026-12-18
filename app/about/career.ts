// Career milestones follow the owner's own CVs (titles and years), reconciled with dates he
// stated later (EFU Life + TPL Life 2021-2023, concurrent with Disrupt.com). Owner direction
// 2026-12-18: "my CV has all the timeline and titles". No unverified metrics.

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
    period: "2022–2026",
    role: "Solutions Architect",
    where: "Disrupt.com (formerly Gaditek) · Savyour and an AI search visibility platform",
    summary:
      "Owned architecture for Savyour's highest-risk flows: idempotent partner-webhook ingestion, a double-entry rewards ledger, caching for sale-day peaks and a payout queue with operator escalation. Later designed production LLM workflows with multi-agent orchestration, retrieval, asynchronous processing and output evaluation, replacing manual research with LLM search monitoring.",
    link: { href: "/work/savyour/", label: "Savyour case study" },
  },
  {
    period: "2021–2023",
    role: "Senior Java Developer, enterprise workflows",
    where: "EFU Life & TPL Life (alongside Disrupt.com)",
    summary:
      "Moved paper-based life-insurance approval chains into digital workflows on IBM FileNet P8: document capture, a central repository, case routing with multi-tier approvals, directory-based access control and audit history.",
    link: { href: "/work/efu-life/", label: "Insurance workflow case study" },
  },
  {
    period: "2020–2021",
    role: "Associate Architect",
    where: "Gaditek · Savyour, fintech / cashback rewards",
    summary:
      "Moved from leading delivery to designing the platform: reusable service packages, deployment across projects and architecture decisions made with product and engineering managers.",
  },
  {
    period: "2017–2019",
    role: "Lead Engineer",
    where: "Gaditek · Savyour, Pakistan's first cashback platform",
    summary:
      "Joined as the second engineer in the engineering department. Built the platform's backend APIs and merchant integrations in Laravel and Lumen, led a cross-functional team and mentored junior engineers.",
  },
  {
    period: "2016–2017",
    role: "Senior PHP Developer",
    where: "HHELIOS Consultants",
    summary:
      "Built Magento payment and shipping modules and supported e-commerce from order to settlement, alongside custom CMS themes, plugins and APIs for client platforms.",
  },
  {
    period: "2015–2016",
    role: "Assistant Architect, Software Development",
    where: "Snac Global",
    summary: "First architecture-track role: application structure, reusable components and technical design for the development team.",
  },
  {
    period: "2012–2015",
    role: "Web Developer to Senior Web Apps Developer",
    where: "Social Hubris and Karachi software companies",
    summary:
      "Started in 2012 with desktop business software and client web platforms, then RESTful services and data-heavy web applications. Delivered 40+ client websites and stores for businesses in the UK, US and Australia.",
  },
];

export const highlights: { value: string; label: string }[] = [
  { value: "14+", label: "years shipping production software, since 2012" },
  { value: "#2", label: "engineer at Pakistan's first cashback platform, later its Solutions Architect" },
  { value: "12", label: "industries, from fintech and life insurance to healthcare and logistics" },
  { value: "40+", label: "client websites and stores for businesses in the UK, US and Australia" },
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
    period: "Earlier work",
    role: "Business applications & operations software",
    where: "Selected historical desktop projects",
    summary:
      "Earlier project work included school administration software for accounts, inventory, reporting and notifications; trading software for sales, purchases and ledgers; pharmacy medicine inventory and transaction reporting; and travel-agency ticketing and customer records. This work gave me hands-on exposure to accounting, stock control, customer records and operational reporting.",
  },
];

export const industries: { name: string; href?: string }[] = [
  { name: "Fintech, payments & cashback", href: "/work/savyour/" },
  { name: "Life insurance & enterprise workflows", href: "/work/efu-life/" },
  { name: "Education & tutoring", href: "/work/classflow/" },
  { name: "Production AI & RAG", href: "/work/production-rag/" },
  { name: "E-commerce & retail" },
  { name: "Healthcare & clinics" },
  { name: "Logistics & transportation" },
  { name: "Childcare & schools" },
  { name: "Trading & business operations" },
  { name: "Pharmacy operations" },
  { name: "Travel services" },
  { name: "Professional services" },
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
    summary: "Worked on regulated document workflows: secure service integrations, records capture, case routing, approvals, permissions and audit history. Earlier experience included ASP.NET and C# development and SQL Server.",
    proof: { href: "/work/efu-life/", label: "Explore the insurance case study" },
  },
  {
    title: "Full-stack web & commerce platforms",
    tools: "JavaScript · React/Next.js · PHP · WordPress · Magento · OpenCart",
    summary: "Worked across client-facing web applications, CMS modules and API integrations, including commerce workflows for payments, orders and shipping. This broader product experience informs how I design interfaces and integrations.",
  },
  {
    title: "Cloud infrastructure & data platforms",
    tools: "AWS · SQS · GCP · Firebase · Docker · MySQL · MongoDB · Cassandra · Redis",
    summary: "Designed around asynchronous processing, scalable service boundaries, durable data stores, caching, observability and recovery. Considered how infrastructure choices affect latency, reliability and operating cost.",
    proof: { href: "/work/classflow/", label: "Explore a distributed SaaS case study" },
  },
  {
    title: "Engineering leadership & delivery",
    tools: "Team leadership · mentoring · design and code reviews · CI/CD · automated testing",
    summary: "Progressed from shipping features to mentoring engineers, setting architecture standards and reviewing designs. I use technical documentation, code reviews and release checks to make systems maintainable beyond the initial build.",
    proof: { href: "/library/evaluating-ai-prototype-production-readiness/", label: "Explore my production-readiness approach" },
  },
];
