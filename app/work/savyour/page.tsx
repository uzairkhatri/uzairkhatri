import type { Metadata } from "next";
import styles from "../wellows/page.module.css";
import SubPageNav from "@/components/SubPageNav";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import ProjectVisual from "@/components/ProjectVisual";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";
import CaseStudyAuditCTA from "@/components/CaseStudyAuditCTA";
import Footer from "@/components/Footer";

const ogImage = "https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921";

export const metadata: Metadata = {
  title: "Savyour Case Study — High-Throughput Fintech SaaS Ledger",
  description:
    "How Uzair Khatri architected high-throughput webhook ingestion, double-entry financial ledgers, and hierarchical Redis caching for Savyour's cashback platform.",
  alternates: {
    canonical: "https://uzairkhatri.com/work/savyour/",
  },
  openGraph: {
    title: "Savyour Case Study — High-Throughput Fintech SaaS Ledger",
    description: "High-throughput webhook ingestion, double-entry financial ledgers, and hierarchical Redis caching for Savyour's cashback platform.",
    url: "https://uzairkhatri.com/work/savyour/",
    images: [{ url: ogImage, width: 1734, height: 907, alt: "Savyour Architecture Case Study" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Savyour Case Study — High-Throughput Fintech SaaS Ledger",
    description: "High-throughput webhook ingestion, double-entry financial ledgers, and hierarchical Redis caching for Savyour's cashback platform.",
    images: [ogImage],
  },
};


const decisions = [
  {
    title: "Idempotent Webhook Processing via HMAC & Redis Keys",
    problem:
      "Affiliate networks and merchant partners dispatch webhook notifications with unpredictable retry behaviors, out-of-order deliveries, and duplicate payloads that threatened wallet double-crediting.",
    decision:
      "Engineered an ingestion barrier verifying HMAC-SHA256 partner signatures and enforcing deterministic idempotency keys via Redis atomic operations (SETNX with sliding TTL windows sized to merchant retry envelopes) before entering async task queues.",
    tradeoff:
      "Adds lightweight cryptographic and cache verification overhead, while rejecting duplicate transaction keys across high-velocity webhook bursts and absorbing intermittent partner retries.",
  },
  {
    title: "Immutable Double-Entry Ledger with Strict Transaction Boundaries",
    problem:
      "Concurrent transaction events (crediting cashback while users initiated bank withdrawals) risked balance drift, race condition exploits, and non-reconcilable financial discrepancies.",
    decision:
      "Implemented a strict double-entry bookkeeping ledger where user balances are computed from immutable credit/debit transaction lines within atomic PostgreSQL transactions and row-level locking on hot accounts.",
    tradeoff:
      "Requires explicit transaction boundaries and advisory locks during concurrent balance updates to support verifiable audit reconciliation and prevent unrecorded balance drift.",
  },
  {
    title: "Two-Tier Hierarchical Redis Invalidation Architecture",
    problem:
      "Shopping festival surges can increase database queries against brand commission tables, partnership tiers, and user balance caches, threatening database saturation.",
    decision:
      "Designed a hierarchical Redis caching architecture with namespace-level invalidation triggered via admin partner updates and probabilistic early expiration (XFetch) to prevent cache stampedes.",
    tradeoff:
      "Cache eviction patterns require exact key hygiene across microservices, and is intended to reduce repeated database reads during peak campaigns.",
  },
  {
    title: "Decoupled Asynchronous Payout Outbox Engine",
    problem:
      "Third-party banking APIs and 1-Link payout gateways frequently timed out or rate-limited requests during high-volume withdrawal windows, blocking client threads.",
    decision:
      "Implemented the Transactional Outbox pattern, queueing payout jobs in Celery/RabbitMQ with exponential backoff, jittered retries, and automated operator dead-letter escalation.",
    tradeoff:
      "Payouts execute asynchronously with a deferred verification window rather than synchronous execution, while unhandled gateway timeouts are captured by dead-letter queues for automated reconciliation.",
  },
];

const constraints = [
  {
    label: "Latency SLA",
    title: "Fast Balance Lookups",
    text: "Consumer mobile app users expected real-time wallet balance displays, preventing expensive dynamic balance aggregations on every user screen load.",
  },
  {
    label: "Ledger Consistency",
    title: "Double-Entry Balance Accounting",
    text: "Strict mathematical reconciliation across high-volume user reward line items and merchant commission credits.",
  },
  {
    label: "Throughput Resilience",
    title: "Burst Ingestion Capacity",
    text: "Mega-sale campaigns (11.11 / Black Friday) generated massive spikes of simultaneous webhook hits from partner networks that could not be dropped or delayed.",
  },
];

const failureModes = [
  {
    tag: "Failure Mode 01",
    title: "Duplicate Affiliate Conversion Webhooks",
    impact: "Network retries from merchant affiliate networks crediting the consumer's wallet multiple times for a single order.",
    defense: "HMAC request signature verification coupled with atomic Redis idempotency keys (TTL-bounded across merchant retry windows). Duplicate requests resolve to cached 200 OK without reaching the database.",
  },
  {
    tag: "Failure Mode 02",
    title: "Database Lock Contention on Balances",
    impact: "Multiple cashback events trying to mutate the same user's balance row concurrently, leading to transaction rollbacks.",
    defense: "Immutable append-only ledger architecture. New transactions write new credit/debit journal rows without long-running row locks on user profiles, with balances projected asynchronously.",
  },
  {
    tag: "Failure Mode 03",
    title: "Redis Eviction & Cache Stampede",
    impact: "Sudden cache invalidation on popular brand commission rates triggering hundreds of simultaneous PostgreSQL queries.",
    defense: "Hierarchical cache warming with probabilistic early expiration (XFetch) and distributed mutex locking on cache misses to ensure only one worker re-queries PostgreSQL.",
  },
  {
    tag: "Failure Mode 04",
    title: "Order Return Fraud & Chargebacks",
    impact: "Consumers collecting cashback and immediately cancelling the purchase on the merchant's store.",
    defense: "Two-phase settlement state machine (Pending -> Verified -> Cleared). Cashback remains locked in escrow until the merchant's return dispute window expires.",
  },
];

const timeline = [
  ["Workstream 1", "Financial architecture and risk discovery. Audited affiliate webhook endpoints, mapped double-credit vulnerabilities, and designed the immutable ledger schema."],
  ["Workstream 2", "Built the idempotent ingestion gateway: HMAC validation, Redis atomic deduplication locks, and high-throughput SQS ingestion buffers."],
  ["Workstream 3", "Engineered double-entry ledger backend: PostgreSQL ACID transaction boundaries, debit/credit audit logging, and automated balancing triggers."],
  ["Workstream 4", "Designed hierarchical Redis caching layers: brand commission caches, user balance projections, and cache stampede protection."],
  ["Workstream 5", "Built payout outbox engine: asynchronous 1-Link bank gateway adapters, retry state machines, and dead-letter reconciliation playbooks."],
  ["Workstream 6", "Load testing with high-concurrency webhook burst simulations, chaos engineering on database failover, and verified staged cutover."],
  ["Workstream 7", "Telemetry dashboards, automated discrepancy alarms, security penetration testing, and engineering team handoff."],
];

const outcomes = [
  {
    value: "Multi-partner",
    label: "Integrated brand partners",
    note: "Supported across Daraz, Foodpanda, local retailers, and international affiliate networks through a shared ingestion workflow.",
  },
  {
    value: "Cached",
    label: "Cache architecture efficiency",
    note: "Multi-tier Redis caching absorbs read spikes on brand tiers and commission rates during major shopping campaigns.",
  },
  {
    value: "Indexed",
    label: "Wallet read projections",
    note: "In-memory caching and indexed read projections avoid dynamic balance aggregation during consumer app sessions.",
  },
  {
    value: "Reconciled",
    label: "Double-entry ledger balances",
    note: "Paired credit and debit journal entries with atomic database transactions support detection and prevention of unrecorded balance mutations.",
  },
];

export default function SavyourCaseStudy() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "Selected Work", url: "https://uzairkhatri.com/#work" },
          { name: "Savyour Case Study", url: "https://uzairkhatri.com/work/savyour/" },
        ]}
      />
      <TechArticleJsonLd
        title="Savyour Case Study — High-Throughput Fintech SaaS Ledger"
        description="How Uzair Khatri architected high-throughput webhook ingestion, double-entry financial ledgers, and hierarchical Redis caching for Savyour's cashback platform."
        url="https://uzairkhatri.com/work/savyour/"
        image="https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921"
      />
      <SubPageNav />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.heroMeta}>
              <span className={styles.tag}>Fintech / Rewards</span>
              
              <span className={styles.tag}>Solutions Architect</span>
            </div>
            <h1 className={styles.heroTitle}>
              Savyour <span style={{ display: "block", fontSize: "0.5em", color: "var(--gold-bright)", fontWeight: 700, marginTop: "0.35rem", letterSpacing: "0.02em" }}>High-Throughput Fintech SaaS Ledger</span>
            </h1>
            <p className={styles.heroSub}>Enterprise Cashback &amp; Affiliate Ecosystem</p>
            <p className={styles.heroDesc}>
              How I architected high-throughput webhook ingestion, double-entry financial ledgers,
              and hierarchical Redis caching for a consumer rewards platform serving merchant partners and consumer wallets.
            </p>
            <div className={styles.heroFacts}>
              <span><strong>Multi-partner</strong> rewards platform</span>
              <span><strong>Double-Entry</strong> immutable ledger</span>
              <span><strong>Idempotent</strong> webhook ingestion</span>
            </div>
          </div>
          <ProjectVisual type="savyour" variant="hero" />
        </div>
      </header>

      <section className={styles.section} aria-label="The problem">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>The problem</p>
          <h2 className={styles.sectionTitle}>
            Affiliate webhooks are noisy, duplicated, and financially dangerous.
          </h2>
          <div className={styles.prose}>
            <p>
              Savyour operates at the intersection of affiliate networks and consumer wallets.
              When a major shopping festival launched, merchant partners could generate bursts of status updates, purchase confirmations, and order cancellations.
            </p>
            <p>
              A single duplicate webhook processing bug would credit real money to a user&apos;s wallet twice.
              Without immutable double-entry bookkeeping, auditing where money entered and exited the system
              required manual database forensic queries.
            </p>
            <p>
              The challenge was to engineer a high-concurrency ingestion barrier that validates signatures,
              enforces idempotent key handling, preserves double-entry ledger consistency, and scales cached reads under load.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Commercial context and evidence">
<div className={styles.sectionInner}><p className={styles.eyebrow}>Commercial context</p><h2 className={styles.sectionTitle}>Protecting cashback economics and customer trust.</h2><div className={styles.prose}><p>For a rewards business, duplicate credits can create direct financial exposure, while delayed or unexplained balances can increase support workload and undermine customer confidence. The architectural priority is to make each reward traceable from partner notification through settlement.</p><p>Business acceptance should be measured through duplicate-credit incidents, reconciliation exceptions, payout completion time and balance-read latency. These are proposed measurement criteria, not reported historical results.</p><p>This account describes architectural patterns and responsibilities documented in the existing portfolio. Detailed transaction volumes, financial savings, delivery dates and client audit results are not independently verified for publication.</p></div></div></section>
<section className={styles.sectionDark} aria-label="Operating constraints">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrowLight}>Operating constraints</p>
          <h2 className={styles.sectionTitleLight}>
            The financial rules that governed every database transaction.
          </h2>
          <p className={styles.sectionDescLight}>
            When an application handles real money, architectural shortcuts result in regulatory penalties
            and balance corruption. These constraints defined our technical boundaries.
          </p>
          <div className={styles.constraintsGrid}>
            {constraints.map((c) => (
              <div className={styles.constraintCard} key={c.label}>
                <span className={styles.constraintLabel}>{c.label}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Architecture decisions">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Architecture decisions</p>
          <h2 className={styles.sectionTitleLight}>
            Designing for reconciled financial integrity and high-throughput ingestion.
          </h2>
          <p className={styles.sectionDescLight}>
            Every architectural boundary prioritized mathematical auditability, cryptographic payload
            verification, and system resilience under volatile third-party traffic surges.
          </p>
          <div className={styles.decisionGrid}>
            {decisions.map((decision) => (
              <article className={styles.decisionCard} key={decision.title}>
                <h3>{decision.title}</h3>
                <div className={styles.decisionBlock}>
                  <span>Problem</span>
                  <p>{decision.problem}</p>
                </div>
                <div className={styles.decisionBlock}>
                  <span>Decision</span>
                  <p>{decision.decision}</p>
                </div>
                <div className={styles.decisionBlock}>
                  <span>Tradeoff accepted</span>
                  <p>{decision.tradeoff}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="System architecture">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>System architecture</p>
          <h2 className={styles.sectionTitle}>How the financial pipeline flows.</h2>
          <div className={styles.diagram}>
            <div className={styles.diagramLabel}>Financial Ingestion &amp; Ledger Security Boundary</div>
            <div className={styles.diagramBody}>
              <div className={styles.diagramRow}>
                <div className={styles.diagramNode}>
                  <strong>Partner Webhooks</strong>
                  <span>Affiliate networks &amp; merchants</span>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={`${styles.diagramNode} ${styles.diagramCore}`}>
                  <strong>HMAC &amp; Idempotency Gate</strong>
                  <span>SHA-256 validation &amp; Redis SETNX</span>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={styles.diagramAgents}>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Async Task Queue (Celery)</strong>
                    <span>Decoupled event calculation &amp; commission splits</span>
                  </div>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Two-Tier Redis Cache</strong>
                    <span>Cached brand tiers &amp; balance reads</span>
                  </div>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Payout Outbox Engine</strong>
                    <span>Bank &amp; 1-Link gateway dispatch queue</span>
                  </div>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={styles.diagramNode}>
                  <strong>Double-Entry Ledger Store</strong>
                  <span>PostgreSQL ACID journal records</span>
                </div>
              </div>

              <div className={styles.diagramInfra}>
                <div className={styles.diagramInfraItem}>
                  <span>Redis Sentinel</span>
                  <p>Idempotency &amp; cache cluster</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>PostgreSQL RDS</span>
                  <p>ACID double-entry ledger</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>RabbitMQ / Celery</span>
                  <p>Async transaction queues</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>Bank &amp; 1-Link APIs</span>
                  <p>Disbursement endpoints</p>
                </div>
              </div>
            </div>
            <p className={styles.diagramNote}>
              Double-entry accounting enforced. Balance queries derive state from the sum of signed credit/debit
              entries across auditable ledger accounts rather than mutable balance columns.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Failure modes and defenses">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Failure modes & defenses</p>
          <h2 className={styles.sectionTitle}>
            How architectural controls address financial edge cases.
          </h2>
          <p className={styles.sectionDesc}>
            Financial ledgers cannot rely on optimistic assumptions. These scenarios illustrate the risks addressed by the architectural controls.
          </p>
          <div className={styles.failureGrid}>
            {failureModes.map((f) => (
              <article className={styles.failureCard} key={f.tag}>
                <div className={styles.failureHeader}>
                  <span className={styles.failureTag}>{f.tag}</span>
                  <h3>{f.title}</h3>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.failureLabel}>Financial Risk</span>
                  <p>{f.impact}</p>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.defenseLabel}>Architectural Defense</span>
                  <p>{f.defense}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionDark} aria-label="Build timeline">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrowLight}>Build timeline</p>
          <h2 className={styles.sectionTitleLight}>Implementation workstreams.</h2>
          <div className={styles.timeline}>
            {timeline.map(([period, text]) => (
              <div className={styles.timelineItem} key={period}>
                <span className={styles.timelinePeriod}>{period}</span>
                <p className={styles.timelineText}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Outcomes">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Outcomes</p>
          <h2 className={styles.sectionTitle}>Business objectives and architectural controls.</h2>
          <p className={styles.sectionDesc}>
            The architecture addresses duplicate-credit exposure, reconciliation effort and balance-read performance. Quantified improvements are not presented because supporting measurements are not available for public verification.
          </p>
          <div className={styles.outcomeGrid}>
            {outcomes.map((outcome) => (
              <article className={styles.outcomeCard} key={outcome.value}>
                <strong className={styles.outcomeValue}>{outcome.value}</strong>
                <h3 className={styles.outcomeLabel}>{outcome.label}</h3>
                <p className={styles.outcomeNote}>{outcome.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-label="Call to action">
        <div className={styles.ctaInner}>
          <CaseStudyAuditCTA
            focusArea="High-Concurrency SaaS & Data Pipelines"
            title="Building high-throughput transactional backends?"
            description="If you're dealing with webhook surges, distributed race conditions, or cache consistency issues, let's stress-test your idempotency keys, message queues, and ledger boundaries."
          />
          <div className={styles.ctaActions} style={{ marginTop: "1.5rem" }}>
            <a href={withBasePath("/#work")} className={styles.ctaSecondary}>
              View all work &rarr;
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
