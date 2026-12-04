import type { Metadata } from "next";
import styles from "./library.module.css";
import BusinessDiagnostic from "./BusinessDiagnostic";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import { withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "The Problem Library: Software & AI Strategy",
  description:
    "An indexable catalog of real business problems, operational bottlenecks, and technology trade-offs by Uzair Khatri for founders, CTOs, and operations leaders.",
  alternates: {
    canonical: "https://uzairkhatri.com/library/",
  },
  openGraph: {
    title: "The Problem Library — Uzair Khatri",
    description:
      "Don't bring me a technology requirement. Bring me a business problem. Practical architectural breakdowns of operational costs, scaling bottlenecks, and production AI.",
    url: "https://uzairkhatri.com/library/",
    images: [{ url: "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921", width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Problem Library — Uzair Khatri",
    description:
      "Don't bring me a technology requirement. Bring me a business problem. Practical architectural breakdowns of operational bottlenecks and technology solutions.",
    images: ["https://uzairkhatri.com/linkedin-featured/services.png?v=20260921"],
  },
};

const articles = [
  {
    slug: "reduce-operational-costs",
    series: "What Would Uzair Do?",
    category: "Cost & Efficiency",
    readTime: "7 min read",
    title: "How to Reduce Operational Costs Without Reducing the Workforce",
    excerpt:
      "When tech overhead balloons, gutting headcount cuts revenue-generating capacity while leaving underlying system inefficiencies intact. How to audit redundant SaaS tiers, re-architect synchronous database bottlenecks, and deploy targeted automation to protect your margins.",
    primaryProblem: "High software overhead and operational drag threatening gross margins.",
  },
  {
    slug: "growth-outpaces-software",
    series: "What Would Uzair Do?",
    category: "Scalability & Concurrency",
    readTime: "8 min read",
    title: "What to Do When Business Growth Outpaces Existing Software",
    excerpt:
      "As a business grows, software can struggle with database contention, webhook timeouts, race conditions, and synchronous processing. A practical architectural triage for founders and engineering leaders before replatforming.",
    primaryProblem: "System crashes, degraded response times, and concurrency failures during peak sales bursts.",
  },
  {
    slug: "evaluating-ai-prototype-production-readiness",
    series: "What Would Uzair Do?",
    category: "Production AI",
    readTime: "9 min read",
    title: "How to Decide Whether an AI Prototype Is Ready for Production",
    excerpt:
      "Moving from a convincing notebook demo to paying users requires golden eval datasets, pre-retrieval ACL boundaries, spend limits, and rollback plans.",
    primaryProblem: "Uncertain reliability, security exposure, and unbounded costs in customer-facing AI launches.",
  },
  {
    slug: "ai-or-conventional-automation",
    series: "What Would Uzair Do?",
    category: "Automation",
    readTime: "8 min read",
    title: "Should You Use AI or Conventional Automation?",
    excerpt:
      "A four-quadrant decision rubric comparing deterministic APIs, structured extraction sidecars, and full LLM workflows using total cost per verified outcome.",
    primaryProblem: "Deploying probabilistic AI on deterministic workflows where rules would be faster and cheaper.",
  },
  {
    slug: "why-software-delivery-slows-down",
    series: "What Would Uzair Do?",
    category: "Delivery & Architecture",
    readTime: "8 min read",
    title: "Why Software Teams Take Too Long to Deliver Features",
    excerpt:
      "Trace wait queues across product clarification, code review, shared database schemas, and manual QA before assuming hiring more developers fixes velocity.",
    primaryProblem: "Adding headcount while invisible deployment coupling and review queues double lead time.",
  },
  {
    slug: "turning-business-data-into-decisions",
    series: "What Would Uzair Do?",
    category: "Data & Decisions",
    readTime: "8 min read",
    title: "Turning Business Data Into Better Decisions",
    excerpt:
      "Reverse-engineer analytics pipelines from specific operational actions, reconcilable definitions, and exception queues rather than vanity dashboards.",
    primaryProblem: "Teams surrounded by conflicting reports yet unable to trigger timely operational interventions.",
  },
  {
    slug: "first-10000-ai-investment",
    series: "What Would Uzair Do?",
    category: "AI Investment",
    readTime: "8 min read",
    title: "Where Should a Business Spend Its First $10,000 on AI?",
    excerpt:
      "Prioritize high-friction document triage, benchmark baseline data hygiene, and allocate seed budget across instrumentation, shadow evals, and thin vertical slices.",
    primaryProblem: "Wasting seed AI capital on premature model fine-tuning or vendor demos without ROI proof.",
  },
  {
    slug: "integrate-ai-without-replacing-software",
    series: "What Would Uzair Do?",
    category: "Integration",
    readTime: "8 min read",
    title: "How to Integrate AI Without Replacing Existing Software",
    excerpt:
      "Use read-only sidecar adapters, webhook shadow queues, and deterministic middleware so legacy ERPs and CRMs keep full ownership of business state.",
    primaryProblem: "Stalling AI adoption because teams assume legacy systems must be rewritten first.",
  },
  {
    slug: "technology-costs-growing-faster-than-business",
    series: "What Would Uzair Do?",
    category: "Cost & Efficiency",
    readTime: "8 min read",
    title: "Why Technology Costs Grow Faster Than Your Business",
    excerpt:
      "Deconstruct unit economics across database CPU waste, retry amplification, oversized context windows, and cloud idle headroom using a per-outcome cost model.",
    primaryProblem: "Cloud and LLM API spend compounding super-linearly relative to customer transactions.",
  },
  {
    slug: "ai-idea-to-reliable-product",
    series: "What Would Uzair Do?",
    category: "Production AI",
    readTime: "9 min read",
    title: "How to Turn an AI Idea Into a Reliable Product",
    excerpt:
      "Progress safely from problem specification to narrow shadow slice, held-out failure testing, failure contracts, and staged rollout with reversible switches.",
    primaryProblem: "Promising AI product concepts stalling in perpetual pilot limbo or failing post-launch.",
  },  {
    slug: "duplicate-payments-webhook-retries",
    series: "What Would Uzair Do?",
    category: "Payments & Reliability",
    readTime: "6 min read",
    title: "Why Your System Pays the Same Customer Twice",
    excerpt:
      "Partners retry webhooks, and every retry can credit a wallet again. How duplicate payouts surface on peak sale days, and the signature, idempotency, ledger and settlement controls that stop them.",
    primaryProblem: "Duplicate payouts and unexplained balance drift during high-traffic campaigns.",
  },
  {
    slug: "double-booking-race-conditions",
    series: "What Would Uzair Do?",
    category: "Payments & Reliability",
    readTime: "6 min read",
    title: "Why Two Customers Can Book the Same Slot (and Both Get Charged)",
    excerpt:
      "Two clicks 50 milliseconds apart, one seat, two charges. Why double bookings pass every test, appear at launch, and how reservation holds, fallbacks and idempotent payments stop them.",
    primaryProblem: "Double bookings and duplicate charges when demand spikes at launch.",
  },
];

export default function ProblemLibraryPage() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "The Problem Library", url: "https://uzairkhatri.com/library/" },
        ]}
      />

      <SubPageNav backHref={withBasePath("/")} backLabel="Home" />

      <header className={styles.hubHero}>
        <div className={styles.hubHeroInner}>
          <div className={styles.hubEyebrow}>Signature Editorial Collection</div>
          <h1 className={styles.hubTitle}>
            The Problem <span>Library.</span>
          </h1>
          <p className={styles.hubSubtitle}>
            A collection of real business challenges, operational bottlenecks, and technology trade-offs.
            Written for founders, CEOs, CTOs, and operations leaders who need independent diagnostic judgment rather
            than generic technology sales pitches.
          </p>

          <div className={styles.editorialSignature}>
            <span>
              <strong>Signature Principle:</strong> &ldquo;Don&apos;t bring me a technology requirement. Bring me a business problem.&rdquo;
            </span>
            <span>·</span>
            <span>
              <strong>Series:</strong> What Would Uzair Do?
            </span>
          </div>
        </div>
      </header>

      <BusinessDiagnostic />

      <section className={styles.articlesSection} aria-label="Problem Library Articles">
        <div className={styles.articlesGrid}>
          {articles.map((article) => (
            <a
              key={article.slug}
              href={withBasePath(`/library/${article.slug}/`)}
              className={styles.articleCard}
            >
              <div className={styles.cardMeta}>
                <span className={styles.cardCategory}>{article.category}</span>
                <span>·</span>
                <span>{article.series}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className={styles.cardTitle}>{article.title}</h2>
              <p className={styles.cardExcerpt}>{article.excerpt}</p>
              <div className={styles.cardFooter}>
                <span>Read Diagnosis &amp; Solutions</span>
                <span aria-hidden="true">&rarr;</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
