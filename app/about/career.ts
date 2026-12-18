// Career milestones follow the owner's most recent CV (Dec 2026) where CV versions differ;
// promotion years inside Savyour differ between CV versions, so that progression is shown as
// one 2017-2024 period with the titles in order. The early architecture role comes from the
// historical CV, kept at the owner's request (2026-12-18). No metrics beyond verified counts.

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
      "Hands-on contract engagement on commercial WordPress products and AI-assisted engineering workflows: code review standards, debugging and integration fixes in production software.",
  },
  {
    period: "2024–2026",
    role: "Solutions Architect",
    where: "Disrupt.com · Wellows, AI search visibility & Generative Engine Optimization (GEO) platform",
    summary:
      "Owned the architecture of Wellows, which helps brands monitor and improve their visibility in AI answers across ChatGPT, Gemini, Perplexity and Claude. Took it from prototype to a live system in 11 weeks: three LangGraph agents over Qdrant retrieval, 80% of manual workflow steps removed, API latency cut from 800 ms to 120 ms, and service contracts, RFCs and runbooks for 5 microservices.",
    link: { href: "/work/wellows/", label: "Wellows case study" },
  },
  {
    period: "2017–2024",
    role: "Senior Software Engineer → Lead Engineer → Associate Architect → Solutions Architect",
    where: "Disrupt.com (formerly Gaditek) · Savyour, Pakistan's first cashback and rewards platform (1M+ customers)",
    summary:
      "Joined as the second engineer in the engineering department and grew with the platform to own its architecture. Built the Laravel and PHP backend and merchant integrations, led and mentored 10 engineers, then split the monolith into 12 domain services (feature delivery from 3 weeks to 5 days), designed settlement flows and merchant APIs for 100+ partner integrations, and introduced ADRs and architecture reviews across 4 teams.",
    link: { href: "/work/savyour/", label: "Savyour case study" },
  },
  {
    period: "2021–2023",
    role: "Enterprise Systems Consultant (contract, concurrent)",
    where: "EFU Life & TPL Life",
    summary:
      "Built Java Spring Boot services and secure REST APIs for regulated insurance document workflows. Automated 5 IBM FileNet approval workflows, turning manual approval chains into traceable service steps and cutting turnaround from weeks to days.",
    link: { href: "/work/efu-life/", label: "Insurance workflow case study" },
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
    period: "2012–2016",
    role: "Web Developer to Senior Web Apps Developer",
    where: "Social Hubris and Karachi software companies",
    summary:
      "Started in 2012 with desktop business software and client web platforms, then RESTful services and data-heavy web applications. Delivered 40+ client web projects for businesses in the UK, US, Australia and New Zealand.",
  },
];

export const highlights: { value: string; label: string }[] = [
  { value: "14+", label: "years shipping production software, since 2012" },
  { value: "#2", label: "engineer at Pakistan's first cashback platform, later its Solutions Architect" },
  { value: "10+", label: "industries, from fintech and life insurance to healthcare and logistics" },
  { value: "40+", label: "client web projects for businesses in the UK, US, Australia and New Zealand" },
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
  { name: "Life insurance", href: "/work/efu-life/" },
  { name: "Education & childcare", href: "/work/classflow/" },
  { name: "AI search visibility & GEO", href: "/work/wellows/" },
  { name: "E-commerce & retail" },
  { name: "Healthcare & pharmacy" },
  { name: "Logistics & transportation" },
  { name: "Trading & business operations" },
  { name: "Travel services" },
  { name: "Professional services" },
  { name: "Sports & community organisations" },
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
    tools: "Python · FastAPI · LangGraph · CrewAI · MCP · Qdrant · RAG · OpenAI, Claude and Gemini APIs",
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
    tools: "AWS (ECS, Lambda, SQS, ElastiCache, API Gateway, CloudWatch) · Docker · Kubernetes · GCP · Firebase · MySQL · MongoDB · Cassandra · Redis",
    summary: "Designed around asynchronous processing, scalable service boundaries, durable data stores, caching, observability and recovery. Considered how infrastructure choices affect latency, reliability and operating cost.",
    proof: { href: "/work/classflow/", label: "Explore a distributed SaaS case study" },
  },
  {
    title: "Engineering leadership & delivery",
    tools: "Team leadership · mentoring · ADRs · RFCs · design and code reviews · CI/CD · automated testing",
    summary: "Progressed from shipping features to mentoring engineers, setting architecture standards and reviewing designs. I use technical documentation, code reviews and release checks to make systems maintainable beyond the initial build.",
    proof: { href: "/library/evaluating-ai-prototype-production-readiness/", label: "Explore my production-readiness approach" },
  },
];
