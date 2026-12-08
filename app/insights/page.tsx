import type { Metadata } from "next";
import styles from "./insights.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import { withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

const image = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";

export const metadata: Metadata = {
  title: "Architecture Insights & Engineering Essays",
  description:
    "Production AI architecture teardowns, agentic guardrail blueprints, RAG checklists, and distributed systems engineering notes by Uzair Khatri.",
  alternates: {
    canonical: "https://uzairkhatri.com/insights/",
  },
  openGraph: {
    title: "AI Architecture Insights & Technical Essays — Uzair Khatri",
    description: "Production AI systems teardowns, LangGraph multi-agent guardrails, and enterprise RAG checklists.",
    url: "https://uzairkhatri.com/insights/",
    images: [{ url: image, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Architecture Insights & Technical Essays — Uzair Khatri",
    description: "Production AI systems teardowns, LangGraph multi-agent guardrails, and enterprise RAG checklists.",
    images: [image],
  },
};


const articles = [
  {
    slug: "production-ai-architecture",
    category: "Architecture Philosophy",
    readTime: "8 min read",
    date: "Sept 2026",
    title: "Why AI Projects Work in Demos but Fail in Production",
    excerpt:
      "A prototype proves a model can generate an answer under ideal conditions. An architecture guarantees the system survives compounding error rates, rate limits, schema drift, and unpredictable API costs.",
  },
  {
    slug: "ai-agent-guardrails",
    category: "Agentic Engineering",
    readTime: "11 min read",
    date: "Sept 2026",
    title: "Deterministic Guardrails for Probabilistic Agents: Pydantic, Circuit Breakers & Dead-Letter Queues",
    excerpt:
      "How to build unshakeable boundary layers around autonomous LangGraph agents: schema validation gates, error isolation, exponential retry backoff, and human escalation thresholds.",
  },
  {
    slug: "rag-production-checklist",
    category: "Retrieval Engineering",
    readTime: "9 min read",
    date: "Sept 2026",
    title: "Beyond Naive Vector Search: The Production RAG Architecture Checklist",
    excerpt:
      "Why top-k cosine similarity fails under live customer queries. Implementing chunking strategies, hybrid dense-sparse indexing, Cohere cross-encoder re-ranking, and sub-200ms latency budgets.",
  },
  {
    slug: "ai-agent-evaluation",
    category: "Systems Evaluation",
    readTime: "10 min read",
    date: "Sept 2026",
    title: "Evaluating Multi-Agent Systems in Production Without Burning Your API Budget",
    excerpt:
      "Continuous evaluation frameworks for non-deterministic agent clusters: synthetic regression tests, LLM-as-a-judge boundaries, trajectory scoring, and cost-governed automated benchmarks.",
  },
];

const libraryGuides = [
  {
    slug: "reduce-operational-costs",
    title: "How to Reduce Operational Costs Without Reducing the Workforce",
  },
  {
    slug: "growth-outpaces-software",
    title: "What to Do When Business Growth Outpaces Existing Software",
  },
  {
    slug: "evaluating-ai-prototype-production-readiness",
    title: "How to Decide Whether an AI Prototype Is Ready for Production",
  },
  {
    slug: "ai-or-conventional-automation",
    title: "Should You Use AI or Conventional Automation?",
  },
  {
    slug: "why-software-delivery-slows-down",
    title: "Why Software Teams Take Too Long to Deliver Features",
  },
  {
    slug: "turning-business-data-into-decisions",
    title: "Turning Business Data Into Better Decisions",
  },
  {
    slug: "first-10000-ai-investment",
    title: "Where Should a Business Spend Its First $10,000 on AI?",
  },
  {
    slug: "integrate-ai-without-replacing-software",
    title: "How to Integrate AI Without Replacing Existing Software",
  },
  {
    slug: "technology-costs-growing-faster-than-business",
    title: "Why Technology Costs Grow Faster Than Your Business",
  },
  {
    slug: "ai-idea-to-reliable-product",
    title: "How to Turn an AI Idea Into a Reliable Product",
  },
  {
    slug: "duplicate-payments-webhook-retries",
    title: "Why Your System Pays the Same Customer Twice",
  },
  {
    slug: "double-booking-race-conditions",
    title: "Why Two Customers Can Book the Same Slot (and Both Get Charged)",
  },
];

const directoryDestinations = [
  { href: "/services/ai-systems/", label: "Production AI Systems" },
  { href: "/services/ai-agents/", label: "AI Agent Systems" },
  { href: "/services/saas-architecture/", label: "Scalable SaaS Architecture" },
  { href: "/services/ai-audit/", label: "AI Architecture Audit" },
  { href: "/audit/", label: "$250 Architecture Pre-Mortem" },
  { href: "/strategy-call/", label: "Strategy Call" },
  { href: "/ai-playbook/", label: "Enterprise AI Playbook" },
  { href: "/library/", label: "The Problem Library Hub" },
];

export default function InsightsHub() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "Insights", url: "https://uzairkhatri.com/insights/" },
        ]}
      />

      <SubPageNav />

      <header className={styles.hubHero}>
        <div className={styles.hubHeroInner}>
          <p className={styles.hubEyebrow}>Architecture Notes &amp; Technical Essays</p>
          <h1 className={styles.hubTitle}>
            Engineering proof, <em>not marketing fluff.</em>
          </h1>
          <p className={styles.hubDesc}>
            Deep architectural teardowns, production failure mode analyses, and deterministic systems
            patterns from building production AI agents, distributed backends, and cloud SaaS platforms.
          </p>
        </div>
      </header>

      <main className={styles.hubSection}>
        <div className={styles.hubGrid}>
          {articles.map((art) => (
            <a
              href={withBasePath(`/insights/${art.slug}/`)}
              className={styles.hubCard}
              key={art.slug}
            >
              <div className={styles.hubCardHeader}>
                <div className={styles.hubCardMeta}>
                  <span>{art.category}</span>
                  <span>·</span>
                  <span>{art.readTime}</span>
                </div>
                <h2 className={styles.hubCardTitle}>{art.title}</h2>
                <p className={styles.hubCardExcerpt}>{art.excerpt}</p>
              </div>
              <span className={styles.hubCardCta}>
                Read Teardown →
              </span>
            </a>
          ))}
        </div>

        <section className={styles.directoryBlock} aria-label="Services, Strategy and Problem Library Directory">
          <div className={styles.directoryHeader}>
            <p className={styles.hubEyebrow}>Architecture Services &amp; Strategy</p>
            <h2 className={styles.directoryTitle}>Core Engagement &amp; Evaluation Pages</h2>
            <p className={styles.directoryLead}>
              Direct entry points to production architecture services, diagnostic audits, and operational problem guides.
            </p>
          </div>
          <div className={styles.directoryLinks}>
            {directoryDestinations.map((dest) => (
              <a key={dest.href} href={withBasePath(dest.href)} className={styles.directoryPill}>
                {dest.label} →
              </a>
            ))}
          </div>

          <div className={styles.directoryHeader}>
            <p className={styles.hubEyebrow}>The Problem Library</p>
            <h2 className={styles.directoryTitle}>Operational &amp; Architecture Field Guides</h2>
          </div>
          <div className={styles.libraryList}>
            {libraryGuides.map((guide) => (
              <a
                key={guide.slug}
                href={withBasePath(`/library/${guide.slug}/`)}
                className={styles.libraryLink}
              >
                <span>{guide.title}</span>
                <span className={styles.libraryArrow} aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
