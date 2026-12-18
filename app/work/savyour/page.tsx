import type { Metadata } from "next";
import styles from "../wellows/page.module.css";
import SubPageNav from "@/components/SubPageNav";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import ProjectVisual from "@/components/ProjectVisual";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";
import CaseStudyAuditCTA from "@/components/CaseStudyAuditCTA";
import Footer from "@/components/Footer";
import CaseSummary from "@/components/CaseSummary";
import CaseSectionNav from "@/components/CaseSectionNav";

const ogImage = "https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921";

export const metadata: Metadata = {
  title: "Savyour Case Study — Keeping a Fintech Cashback Ledger Correct on Sale Day",
  description:
    "A pre-mortem of what could break a cashback platform on an 11.11-style sale day: duplicate credits, drifting balances, cache stampedes, payout timeouts and cancelled orders. And the fintech ledger architecture Uzair Khatri designed against each one.",
  alternates: {
    canonical: "https://uzairkhatri.com/work/savyour/",
  },
  openGraph: {
    title: "Savyour Case Study — Keeping a Fintech Cashback Ledger Correct on Sale Day",
    description: "Five ways sale day could break a cashback platform, and the idempotent ingestion, double-entry ledger and caching architecture designed to stop each one.",
    url: "https://uzairkhatri.com/work/savyour/",
    images: [{ url: ogImage, width: 1734, height: 907, alt: "Savyour Architecture Case Study" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Savyour Case Study — Keeping a Fintech Cashback Ledger Correct on Sale Day",
    description: "Five ways sale day could break a cashback platform, and the idempotent ingestion, double-entry ledger and caching architecture designed to stop each one.",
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
    key: "duplicate-webhooks",
    title: "Duplicate Affiliate Conversion Webhooks",
    impact: "Network retries from merchant affiliate networks crediting the consumer's wallet multiple times for a single order.",
    defense: "HMAC request signature verification coupled with atomic Redis idempotency keys (TTL-bounded across merchant retry windows). Duplicate requests resolve to cached 200 OK without reaching the database.",
  },
  {
    tag: "Failure Mode 02",
    key: "balance-lock-contention",
    title: "Database Lock Contention on Balances",
    impact: "Multiple cashback events trying to mutate the same user's balance row concurrently, leading to transaction rollbacks.",
    defense: "Immutable append-only ledger architecture. New transactions write new credit/debit journal rows without long-running row locks on user profiles, with balances projected asynchronously.",
  },
  {
    tag: "Failure Mode 03",
    key: "cache-stampede",
    title: "Redis Eviction & Cache Stampede",
    impact: "Sudden cache invalidation on popular brand commission rates triggering hundreds of simultaneous PostgreSQL queries.",
    defense: "Hierarchical cache warming with probabilistic early expiration (XFetch) and distributed mutex locking on cache misses to ensure only one worker re-queries PostgreSQL.",
  },
  {
    tag: "Failure Mode 04",
    key: "return-fraud",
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
    value: "1M+",
    label: "Customers served by Savyour",
    note: "Platform scale: 5,000+ transactions a day. I led backend architecture, including settlement flows and merchant APIs for 100+ partner integrations.",
  },
  {
    value: "12",
    label: "Domain services split from the monolith",
    note: "Average feature delivery dropped from 3 weeks to 5 days.",
  },
  {
    value: "4",
    label: "Engineering teams using ADRs and architecture reviews",
    note: "I introduced architecture decision records and design reviews across the teams.",
  },
  {
    value: "Double-entry",
    label: "Ledger design control",
    note: "Paired credit and debit journal entries in atomic database transactions, so every balance can be traced to recorded entries.",
  },
];

const saleDayFailures = [
  {
    title: "The same order pays out twice",
    risk: "Merchant networks retry webhooks unpredictably and sometimes deliver them out of order. Without protection, each retry credits the customer's wallet again, and that is real money leaving the business.",
    engineering: "duplicate-webhooks",
    prevented: "Verifying each partner's signature and checking an idempotency key before anything is processed. Within the configured retry window, recognized duplicates receive an \u201calready done\u201d reply rather than reprocessing.",
  },
  {
    title: "Balances drift and nobody can explain why",
    risk: "Cashback is credited while the same user is withdrawing to their bank. Without strict accounting, balances slowly diverge, and finding where money went means manual database forensics.",
    engineering: "balance-lock-contention",
    prevented: "An immutable double-entry ledger: every balance is the sum of recorded credits and debits, and nothing is ever overwritten.",
  },
  {
    title: "The database melts at peak",
    risk: "A popular brand's commission rate changes mid-sale, its cached value expires, and hundreds of requests hit the database at the same moment.",
    engineering: "cache-stampede",
    prevented: "Two-tier caching that refreshes popular values early and lets only one worker rebuild a missing entry.",
  },
  {
    title: "Withdrawals hang when the bank is slow",
    risk: "Banking and 1-Link payout gateways time out or rate-limit requests during withdrawal rushes, blocking the app while it waits.",
    prevented: "A payout queue that retries with backoff and escalates stuck payouts to an operator, to decouple customer requests from bank availability.",
  },
  {
    title: "Cashback is paid for cancelled orders",
    risk: "A user collects cashback and then returns the purchase, so the business pays a reward for a sale that never happened.",
    engineering: "return-fraud",
    prevented: "Holding cashback in stages (Pending, Verified, Cleared) until the merchant's return window has closed.",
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
        title="Savyour Case Study — Keeping a Fintech Cashback Ledger Correct on Sale Day"
        description="A pre-mortem of what could break a cashback platform on an 11.11-style sale day: duplicate credits, drifting balances, cache stampedes, payout timeouts and cancelled orders. And the fintech ledger architecture Uzair Khatri designed against each one."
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
              Savyour <span style={{ display: "block", fontSize: "0.5em", color: "var(--gold-bright)", fontWeight: 700, marginTop: "0.35rem", letterSpacing: "0.02em" }}>What could have gone wrong on sale day</span>
            </h1>
            <p className={styles.heroSub}>Enterprise Cashback &amp; Affiliate Ecosystem</p>
            <p className={styles.heroDesc}>
              On a mega-sale day like 11.11, a cashback platform takes its heaviest traffic at exactly the moment
              mistakes cost real money. This is a pre-mortem of what could have broken at Savyour, and the architecture
              I designed to reduce each failure risk before it reached a customer&apos;s wallet.
            </p>
            <div className={styles.heroFacts}>
              <span><strong>1M+</strong> customers served by Savyour</span>
              <span><strong>12</strong> domain services split from the monolith</span>
              <span><strong>5&nbsp;days</strong> average feature delivery, down from 3&nbsp;weeks</span>
            </div>
          </div>
          <ProjectVisual type="savyour" variant="hero" />
        </div>
      </header>

      <CaseSectionNav sections={[{ id: "risks", label: "Risks" }, { id: "decisions", label: "Decisions" }, { id: "architecture", label: "Architecture" }, { id: "results", label: "Results" }]} />

      <CaseSummary
        risk="On mega-sale days like 11.11, retried webhooks, racing balance updates and slow bank gateways could pay customers twice or leave balances nobody can explain."
        built="Idempotent webhook ingestion, an immutable double-entry ledger, two-tier caching and a payout queue with retries and operator escalation."
        protects="The ledger records cashback and payout activity, while idempotent ingestion is designed to prevent repeat credits from webhook retries."
        inquiryCue="Could one retry pay a customer twice?"
      />

      <section className={styles.section} aria-labelledby="savyour-role-heading" data-case-proof="savyour-role">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>My role, 2017 to 2024</p>
          <h2 id="savyour-role-heading" className={styles.sectionTitle}>From the second engineer to the platform’s Solutions Architect.</h2>
          <div className={styles.roleProse}>
            <p>
              I joined Savyour in 2017 as the second engineer in its engineering department, when it was a deals platform, and
              stayed through its growth into Pakistan’s first cashback app. I moved from Senior Software Engineer to Lead Engineer,
              Associate Architect and then Solutions Architect: building the backend APIs and merchant integrations first, then
              leading the team, and finally owning how money moved through the system.
            </p>
            <p>Public milestones of the platform while I was on its engineering and architecture team:</p>
            <ul>
              <li>
                Reported as Pakistan’s first cashback app, with cashback paid as real money rather than points (
                <a href="https://propakistani.pk/2021/06/17/savyour-pakistans-first-cashback-app-partners-with-daraz/" rel="noopener">ProPakistani, 2021</a>).
              </li>
              <li>
                More than Rs 100 million in cashback disbursed and a $3.3 million seed round in 2021 (
                <a href="https://www.dawn.com/news/1656976" rel="noopener">Dawn, 2021</a>).
              </li>
              <li>
                Savyour launched Savvy, its AI shopping assistant, in 2023 (
                <a href="https://propakistani.pk/2023/06/02/savvy-to-the-rescue-savyour-becomes-worlds-first-ever-cashback-app-with-ai-backed-shopping-assistant/" rel="noopener">ProPakistani, 2023</a>).
              </li>
            </ul>
            <p className={styles.roleNote}>These are the company’s published milestones, not personal performance figures. The architecture below is the part I owned.</p>
          </div>
        </div>
      </section>

      <section id="risks" data-chip-target="" className={styles.section} aria-label="The pre-mortem">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>The pre-mortem</p>
          <h2 className={styles.sectionTitle}>
            Five ways sale day could have gone wrong.
          </h2>
          <p className={styles.sectionDesc}>
              Savyour sits between affiliate networks and consumer wallets. When a major shopping festival launches,
              merchant partners send bursts of purchase confirmations, status updates and cancellations, all at once and
              all carrying money. The pre-mortem lens asks one question: if this platform failed on its biggest day, what
              would the cause have been?
          </p>
          <div className={styles.failureGrid} style={{ marginTop: "1.5rem" }}>
            {saleDayFailures.map((f, i) => (
              <article className={styles.failureCard} key={f.title}>
                <div className={styles.failureHeader}>
                  <span className={styles.failureTag}>{`Failure ${String(i + 1).padStart(2, "0")}`}</span>
                  <h3>{f.title}</h3>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.failureLabel}>What could go wrong</span>
                  <p>{f.risk}</p>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.defenseLabel}>Architectural defense</span>
                  <p>{f.prevented}</p>
                </div>
                {"engineering" in f && (() => {
                  const mode = failureModes.find((m) => m.key === f.engineering);
                  if (!mode) throw new Error(`Unknown failure mode key: ${String(f.engineering)}`);
                  return (
                    <details className={styles.failureDetail} data-failure-mode={mode.key}>
                      <summary>
                        <span>Engineering detail: {mode.title}</span>
                        <span className={styles.failureDetailIcon} aria-hidden="true" />
                      </summary>
                      <div className={styles.failureRow}>
                        <span className={styles.failureLabel}>Financial risk</span>
                        <p>{mode.impact}</p>
                      </div>
                      <div className={styles.failureRow}>
                        <span className={styles.defenseLabel}>Implementation</span>
                        <p>{mode.defense}</p>
                      </div>
                    </details>
                  );
                })()}
              </article>
            ))}
          </div>
          <p className={styles.sectionDesc} style={{ marginTop: "1.5rem" }}>
              The sections below document the operating constraints, decisions and architecture behind these defenses. For the business version of the first
              failure, read{" "}
              <a href={withBasePath("/library/duplicate-payments-webhook-retries/")}>
                Why Your System Pays the Same Customer Twice
              </a>
              .
          </p>
        </div>
      </section>

      <section className={styles.section} aria-label="Commercial context and evidence">
<div className={styles.sectionInner}><p className={styles.eyebrow}>Commercial context</p><h2 className={styles.sectionTitle}>Protecting cashback economics and customer trust.</h2><div className={styles.prose}><p>For a rewards business, duplicate credits can create direct financial exposure, while delayed or unexplained balances can increase support workload and undermine customer confidence. The architectural priority is to make each reward traceable from partner notification through settlement.</p><p>Business acceptance should be measured through duplicate-credit incidents, reconciliation exceptions, payout completion time and balance-read latency. These are proposed measurement criteria, not reported historical results.</p><p>Savyour was a Disrupt.com (formerly Gaditek) product, and I worked on it as an employee from 2017 to 2024. Scale and delivery figures on this page are from my CV; financial results, partner terms and internal data are not published.</p></div></div></section>
<section id="engineering" className={styles.sectionDark} aria-label="Operating constraints">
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

      <section id="decisions" data-chip-target="" className={styles.section} aria-label="Architecture decisions">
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

      <section id="architecture" data-chip-target="" className={styles.section} aria-label="System architecture">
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

      <section id="results" data-chip-target="" className={styles.section} aria-label="Outcomes">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Outcomes</p>
          <h2 className={styles.sectionTitle}>Business objectives and architectural controls.</h2>
          <p className={styles.sectionDesc}>
            The architecture addresses duplicate-credit exposure, reconciliation effort and balance-read performance. Platform scale describes Savyour; the engineering results are from my project record as Solutions Architect (2023–2024). Revenue and partner terms are not shown.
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
            focusArea="Pre-Mortem for Payment & Transaction Flows"
            title="Is your next sale day going to break something?"
            description="A fixed-scope $250 Pre-Mortem examines one critical flow, such as webhook ingestion, payouts or balance updates, for duplicate-payment, race-condition and timeout risks before your customers find them. You get 3–5 pages of findings and a 30-minute walkthrough."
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
