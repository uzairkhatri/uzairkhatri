// Single source of truth for the public career section (WEB-006).
// VERIFIED-ONLY VARIANT: every role label and summary below is already published on this
// site (case-study headers and homepage cards) or is a neutral description of the work.
// Dated chronology from the owner's own CVs (2012 onward), reconciled with dates he stated
// in Dec 2026 (Disrupt.com 2017-2026, EFU/TPL 2021-2023 concurrent). No metrics.
// Any FILL placeholder marker makes tests/about-career.test.cjs fail.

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
    period: "2022 – 2026",
    role: "Solutions Architect",
    where: "Disrupt.com (formerly Gaditek) · Savyour and an AI search visibility platform",
    summary:
      "Architecture for Savyour's busiest sale days (idempotent partner webhooks, a double-entry rewards ledger, sale-day caching, a payout queue with operator escalation) and for an AI search visibility platform that replaced weekly manual prompt research with LLM search monitoring.",
    link: { href: "/work/savyour/", label: "Savyour case study" },
  },
  {
    period: "2021 – 2023",
    role: "Senior Java Developer, enterprise workflows",
    where: "EFU Life & TPL Life (alongside Disrupt.com)",
    summary:
      "Moved paper-based insurance approval chains into digital workflows on IBM FileNet P8: document capture, a central repository, case routing with multi-tier approvals, directory-based access control and audit history.",
    link: { href: "/work/efu-life/", label: "Insurance workflow case study" },
  },
  {
    period: "2017 – 2021",
    role: "Lead Engineer, then Associate Architect",
    where: "Gaditek · Savyour, Pakistan's first cashback platform",
    summary:
      "Joined as the second engineer on the team. Built and led the platform's backend, mentored junior engineers and moved from feature delivery to owning the architecture.",
  },
  {
    period: "Client work",
    role: "Lead Architect",
    where: "ClassFlow, live tutoring SaaS",
    summary:
      "Replaced hours of manual tutor dispatch and spreadsheet payouts with an automated scheduling and payout pipeline.",
    link: { href: "/work/classflow/", label: "ClassFlow case study" },
  },
  {
    period: "2016 – 2017",
    role: "Senior PHP Developer",
    where: "HHELIOS Consultants",
    summary: "Built end-to-end web applications, including their architecture and backend services.",
  },
  {
    period: "2015 – 2016",
    role: "Assistant Architect, Software Development",
    where: "Snac Global",
    summary: "First architecture role: designing application structure and reusable components for the engineering team.",
  },
  {
    period: "2012 – 2015",
    role: "Web Developer to Senior Web Apps Developer",
    where: "Social Hubris and Karachi software companies",
    summary:
      "Started in web and e-commerce engineering, then RESTful services and data-heavy web applications. Where the habit of owning production behaviour, not just shipping features, started.",
  },
];

export const highlights: { value: string; label: string }[] = [
  { value: "14+", label: "years shipping production software, 2012 to now" },
  { value: "10+", label: "industries, from fintech and insurance to healthcare and logistics" },
  { value: "40+", label: "client websites and stores for businesses in the UK, US and Australia" },
  { value: "3", label: "eras of stack: web and commerce, platforms and enterprise, cloud and AI" },
];

export const stackEras: { period: string; title: string; tech: string[] }[] = [
  {
    period: "2022 – now",
    title: "Cloud, data and production AI",
    tech: ["Python", "FastAPI", "Java Spring Boot", "AWS", "LangGraph", "CrewAI", "RAG pipelines", "OpenSearch", "OpenAI, Claude and Gemini APIs", "Evaluation in CI"],
  },
  {
    period: "2016 – 2021",
    title: "Platforms, fintech and enterprise",
    tech: ["Laravel and Lumen", "Java", "IBM FileNet P8", "MySQL", "SQL Server", "MongoDB", "Redis", "Cassandra", "GCP and Firebase", "Docker", "Twilio and SendGrid"],
  },
  {
    period: "2012 – 2016",
    title: "Web, CMS and e-commerce",
    tech: ["PHP", "CodeIgniter, Yii and CakePHP", "WordPress, Drupal and Joomla", "Magento and OpenCart", "ASP.NET and C#", "JavaScript and jQuery", "Payment and shipping modules"],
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
  { name: "Travel" },
  { name: "Professional services" },
  { name: "Sports & community organisations" },
];
