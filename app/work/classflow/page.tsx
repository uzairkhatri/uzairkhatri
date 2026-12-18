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
  title: "ClassFlow Case Study — Booking, Checkout and Payout Reliability",
  description:
    "How Uzair Khatri designed ClassFlow's tutoring marketplace around booking conflicts, reliable session state and idempotent instructor payouts.",
  alternates: {
    canonical: "https://uzairkhatri.com/work/classflow/",
  },
  openGraph: {
    title: "ClassFlow Case Study — Booking, Checkout and Payout Reliability",
    description: "How ClassFlow addressed booking conflicts, interrupted live sessions and payment retries with reservation holds, server-owned session state and automated payouts.",
    url: "https://uzairkhatri.com/work/classflow/",
    images: [{ url: ogImage, width: 1734, height: 907, alt: "ClassFlow Architecture Case Study" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ClassFlow Case Study — Booking, Checkout and Payout Reliability",
    description: "How ClassFlow addressed booking conflicts, interrupted live sessions and payment retries with reservation holds, server-owned session state and automated payouts.",
    images: [ogImage],
  },
};


const decisions = [
  {
    title: "Dynamic Matchmaking Engine vs. Manual Dispatch",
    problem:
      "Operational coordinators manually reviewed student requests, teacher subject strengths, timezone differences, and calendar slots, creating multi-hour booking turnaround bottlenecks and scheduling conflicts.",
    decision:
      "Designed a real-time heuristic scoring pipeline evaluating 3-tier weighting (timezone offsets, historical completion ratings, and active instructor workload) resolving matches with low-latency execution.",
    tradeoff:
      "Algorithmic assignment requires continuous calibration of teacher load ceilings to prevent superstar burnout, replacing hours of manual dispatch with automated matching.",
  },
  {
    title: "Redis Distributed Mutex (Redlock) for Concurrency Safety",
    problem:
      "Peak registration bursts created race conditions where multiple students attempted to confirm bookings for the same teacher calendar window at the exact same moment.",
    decision:
      "Implemented a distributed lock pattern using Redis Redlock with a 45-second lease time and atomic lease release on checkout completion, intended to coordinate concurrent reservation attempts across nodes within the lease boundary.",
    tradeoff:
      "Introduced a hard operational dependency on Redis cluster availability, backed by automated fallback to database row-level locking during failovers.",
  },
  {
    title: "Bidirectional WebSocket Lifecycle State Machine",
    problem:
      "Polling HTTP endpoints for classroom events (student check-in, instructor late warnings, connection drops, session completion) generated massive request volume and a 10-15s state lag.",
    decision:
      "Built a real-time event pipeline over FastAPI WebSockets paired with Redis Pub/Sub, streaming classroom state transitions and automated grace-period timers to all parties with low-latency updates.",
    tradeoff:
      "Stateful socket connections required dedicated sticky-session management and reconnect jitter logic on client apps.",
  },
  {
    title: "Idempotent Automated Payouts with Stripe Connect",
    problem:
      "Instructors were paid via manual spreadsheet calculations at week-end, resulting in high administrative labor, human calculation discrepancies, and delayed disbursements.",
    decision:
      "Designed an event-driven webhook pipeline consuming verified session completion events, computing commission splits within ACID database transactions, and dispatching Stripe Transfers idempotently.",
    tradeoff:
      "Required cryptographic webhook signature validation and dead-letter queue replay mechanisms, but transitioned manual payout calculations into automated workflows.",
  },
];

const constraints = [
  {
    label: "Latency SLA",
    title: "Algorithmic Matchmaking",
    text: "Students required rapid instructor matching across dynamic availability matrices without incurring slow sequential database table scans.",
  },
  {
    label: "Concurrency Safety",
    title: "Strict Double-Booking Prevention",
    text: "During opening flash surges, multiple users checking out the same time slot had to be resolved deterministically without human operator intervention.",
  },
  {
    label: "Financial Precision",
    title: "Idempotent Automated Ledgers",
    text: "Automating instructor payouts via Stripe Connect required strict idempotency to prevent duplicate transfers or ledger balance drift.",
  },
];

const failureModes = [
  {
    tag: "Failure Mode 01",
    title: "Concurrent Checkout Race Condition",
    impact: "Two students clicking 'Book' within 50ms of each other both getting charged for a single instructor seat.",
    defense: "Redis Redlock distributed mutex. An atomic 45-second reservation hold is acquired before entering the checkout tunnel; concurrent requests fail fast with an immediate 'slot held by another student' state.",
  },
  {
    tag: "Failure Mode 02",
    title: "Stripe Webhook Delivery Drops & Retries",
    impact: "Unreliable network conditions dropping Stripe payment confirmation webhooks or sending duplicate events.",
    defense: "HMAC signature verification combined with an idempotent transactional outbox pattern in PostgreSQL. Duplicate webhook payloads match existing event IDs and return 200 OK without re-triggering payouts.",
  },
  {
    tag: "Failure Mode 03",
    title: "Live WebSocket Connection Drops",
    impact: "Transient client network disconnects causing ongoing classes to prematurely trigger abandonment or non-attendance penalties.",
    defense: "Graceful 90-second heartbeat reconnection window stored in Redis. Session timers remain authoritative on the server, resuming seamlessly upon client reconnection.",
  },
  {
    tag: "Failure Mode 04",
    title: "Database Lock Contention at Peak Surge",
    impact: "Sudden surges locking the instructor schedule table, causing connection starvation and 504 Gateway Timeouts.",
    defense: "PgBouncer connection pooling with read-replica routing for availability search, isolating write-heavy transaction commits behind serialized row-level locks.",
  },
];

const businessRisks = [
  {
    title: "Two customers want the same seat",
    risk: "Two students could click Book within 50ms and both be charged for one instructor slot.",
    defense: "A 45-second reservation lease before checkout, with a documented database row-lock fallback.",
    reading: { title: "Why two customers can book the same slot", href: "/library/double-booking-race-conditions/" },
  },
  {
    title: "A payment confirmation arrives twice",
    risk: "A dropped or retried webhook could delay a payment update or trigger another instructor payout.",
    defense: "Signature verification and an idempotent transactional outbox in PostgreSQL.",
    reading: { title: "Why your system pays the same customer twice", href: "/library/duplicate-payments-webhook-retries/" },
  },
  {
    title: "A student loses their connection mid-class",
    risk: "A temporary network interruption could mark a student absent or end a session early.",
    defense: "Server-owned session timers with a documented 90-second reconnection window.",
  },
  {
    title: "Demand spikes when popular slots open",
    risk: "Schedule-table contention could exhaust available connections and leave customers waiting.",
    defense: "Connection pooling and read-replica routing for availability searches, with serialized booking writes.",
  },
  {
    title: "Every booking creates more manual work",
    risk: "Coordinators had to match teachers across time zones and reconcile weekly spreadsheet payouts.",
    defense: "Heuristic teacher matching and automated commission calculations and payout dispatch.",
  },
];

const timeline = [
  ["Phase 01", "Architecture and operational discovery. Audited teacher scheduling workflows, identified race condition vectors, and formalized the state machine spec."],
  ["Phase 02", "Built the dynamic matchmaking algorithm: timezone resolution matrix, instructor scoring criteria, and fast ranking pipeline."],
  ["Phase 03", "Implemented distributed locking with Redis Redlock: atomic reservation holds, checkout lease management, and concurrency stress testing."],
  ["Phase 04", "Constructed real-time WebSocket state layer: live room heartbeats, session timers, and Redis Pub/Sub broadcast infrastructure."],
  ["Phase 05", "Engineered Stripe Connect payout engine: automated balance calculations, idempotent transfer dispatches, and audit trail logging."],
  ["Phase 06", "Load testing, failover drills, telemetry dashboards, team runbooks, and staged production rollout."],
];

const outcomes = [
  {
    value: "Automated",
    label: "Scheduling & payout pipeline",
    note: "Teacher scheduling, slot reservations, and payout allocations transitioned into automated system paths.",
  },
  {
    value: "Dynamic",
    label: "Teacher match scoring",
    note: "Multi-factor heuristic scoring across concurrent instructor availability slots.",
  },
  {
    value: "Mutex-Gated",
    label: "Slot reservation safety",
    note: "Atomic reservation leases via Redis Redlock designed to reduce concurrent checkout collisions.",
  },
  {
    value: "Idempotent",
    label: "Automated payout dispatch",
    note: "Documented idempotent payout workflow for instructor disbursements via Stripe Connect.",
  },
];

export default function ClassFlowCaseStudy() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "Selected Work", url: "https://uzairkhatri.com/#work" },
          { name: "ClassFlow Case Study", url: "https://uzairkhatri.com/work/classflow/" },
        ]}
      />
      <TechArticleJsonLd
        title="ClassFlow Case Study — Booking, Checkout and Payout Reliability"
        description="How Uzair Khatri designed ClassFlow's tutoring marketplace around booking conflicts, reliable session state and idempotent instructor payouts."
        url="https://uzairkhatri.com/work/classflow/"
        image="https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921"
      />
      <SubPageNav />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.heroMeta}>
              <span className={styles.tag}>Live Tutoring / EdTech SaaS</span>
              <span className={styles.tag}>End-to-End Platform Architecture</span>
              <span className={styles.tag}>Lead Architect</span>
            </div>
            <h1 className={styles.heroTitle}>
              ClassFlow <span style={{ display: "block", fontSize: "0.5em", color: "var(--gold-bright)", fontWeight: 700, marginTop: "0.35rem", letterSpacing: "0.02em" }}>One seat. Two customers. What happens next?</span>
            </h1>
            <p className={styles.heroSub}>Automated Global Tutoring &amp; Scheduling Engine</p>
            <p className={styles.heroDesc}>
              A tutoring marketplace has to protect three things at once: the customer's booking, the teacher's time and the money moving between them. ClassFlow replaced manual scheduling and payout workflows with automated paths designed around those risks.
            </p>
            <div className={styles.heroFacts}>
              <span><strong>45-second</strong> reservation hold</span>
              <span><strong>90-second</strong> reconnection window</span>
              <span><strong>Automated</strong> instructor payouts</span>
            </div>
          </div>
          <ProjectVisual type="classflow" variant="hero" />
        </div>
      </header>

      <CaseSectionNav sections={[{ id: "risks", label: "Risks" }, { id: "decisions", label: "Decisions" }, { id: "architecture", label: "Architecture" }, { id: "results", label: "Results" }]} />

      <CaseSummary
        risk="Two students could reach checkout for the same tutor and time slot. At week’s end, staff worked out instructor payouts by hand."
        built="I designed a 45-second hold on the tutor’s slot during checkout and an automated Stripe Connect payout workflow that checks for repeat requests."
        protects="The system handled reservations and calculated instructor payouts automatically. If a student lost connection during class, they had 90 seconds to rejoin."
        showOutcome
      />

      <section id="risks" data-chip-target="" className={styles.section} aria-label="The business pre-mortem">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>The pre-mortem</p>
          <h2 className={styles.sectionTitle}>Five ways a busy booking day could hurt the business.</h2>
          <p className={styles.sectionDesc}>
            These scenarios illustrate the risks addressed by ClassFlow&apos;s documented architecture. They are not a count of incidents prevented or a claim of independently verified financial savings.
          </p>
          <div className={styles.failureGrid} style={{ marginTop: "1.5rem" }}>
            {businessRisks.map((risk, index) => (
              <article className={styles.failureCard} key={risk.title}>
                <div className={styles.failureHeader}>
                  <span className={styles.failureTag}>Risk {String(index + 1).padStart(2, "0")}</span>
                  <h3>{risk.title}</h3>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.failureLabel}>Business exposure</span>
                  <p>{risk.risk}</p>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.defenseLabel}>Architectural defense</span>
                  <p>{risk.defense}</p>
                  {risk.reading && <p><a href={withBasePath(risk.reading.href)}>{risk.reading.title} &rarr;</a></p>}
                </div>
              </article>
            ))}
          </div>
          <p className={styles.sectionDesc} style={{ marginTop: "1.5rem" }}>
            Building a marketplace with similar risks? A <a href={withBasePath("/audit/")}>fixed-scope $250 Architecture Pre-Mortem</a> can examine one agreed booking, payment or reliability problem before you commit to a solution.
          </p>
        </div>
      </section>

      <section id="engineering" className={styles.sectionDark} aria-label="Operating constraints">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrowLight}>Operating constraints</p>
          <h2 className={styles.sectionTitleLight}>
            The operational requirements that dictated the architecture.
          </h2>
          <p className={styles.sectionDescLight}>
            Scaling a live educational platform with concurrent payments leaves no room for loose
            consistency. These constraints shaped our database transaction model and locking design.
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
            Designing for strict consistency and low-latency execution.
          </h2>
          <p className={styles.sectionDescLight}>
            Every architectural decision balanced strict concurrency boundaries against frictionless
            student booking experience and minimal manual operator intervention.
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
          <h2 className={styles.sectionTitle}>How the lifecycle components coordinate.</h2>
          <div className={styles.diagram}>
            <div className={styles.diagramLabel}>Distributed State &amp; Concurrency Boundary</div>
            <div className={styles.diagramBody}>
              <div className={styles.diagramRow}>
                <div className={styles.diagramNode}>
                  <strong>Student Booking Request</strong>
                  <span>FastAPI gateway</span>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={`${styles.diagramNode} ${styles.diagramCore}`}>
                  <strong>Redis Mutex (Redlock)</strong>
                  <span>Atomic 45s reservation hold &amp; race prevention</span>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={styles.diagramAgents}>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Match Scoring Engine</strong>
                    <span>Heuristic timezone &amp; instructor load ranking</span>
                  </div>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>WebSocket State Hub</strong>
                    <span>Real-time class heartbeats &amp; room lifecycle</span>
                  </div>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Stripe Connect Engine</strong>
                    <span>Idempotent commission split &amp; automated transfer</span>
                  </div>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={styles.diagramNode}>
                  <strong>PostgreSQL ACID Store</strong>
                  <span>Transactional booking &amp; ledger records</span>
                </div>
              </div>

              <div className={styles.diagramInfra}>
                <div className={styles.diagramInfraItem}>
                  <span>Redis Cluster</span>
                  <p>Distributed locks &amp; pub/sub</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>AWS ECS Fargate</span>
                  <p>Autoscaling FastAPI services</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>Stripe Connect</span>
                  <p>Global teacher disbursements</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>CloudWatch &amp; Sentry</span>
                  <p>State tracing &amp; alerts</p>
                </div>
              </div>
            </div>
            <p className={styles.diagramNote}>
              The reservation layer was designed to reject competing checkout attempts before database writes or payment requests. A lease is not a permanent correctness guarantee. The database must remain the authoritative booking boundary. Architecture patterns and execution stages are presented for evaluation; private client telemetry and independent production benchmarks are not available.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Failure modes and defenses">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Failure modes & defenses</p>
          <h2 className={styles.sectionTitle}>
            The engineering controls behind those business risks.
          </h2>
          <p className={styles.sectionDesc}>
            These are the documented failure modes and safeguards. Their effectiveness depends on the transaction boundaries, retry behavior and failover conditions.
          </p>
          <div className={styles.failureGrid}>
            {failureModes.map((f) => (
              <article className={styles.failureCard} key={f.tag}>
                <div className={styles.failureHeader}>
                  <span className={styles.failureTag}>{f.tag}</span>
                  <h3>{f.title}</h3>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.failureLabel}>Concurrency Risk</span>
                  <p>{f.impact}</p>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.defenseLabel}>Architectural Safeguard</span>
                  <p>{f.defense}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Engineering review boundaries">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>What I would verify before release</p>
          <h2 className={styles.sectionTitle}>A reservation lock is not enough on its own.</h2>
          <div className={styles.prose}>
            <p>For a new booking system, I would verify that both the normal reservation path and any database fallback enforce the same durable uniqueness invariant. I would test lease expiry during checkout, reject stale reservation ownership at commit, and reconcile late payments.</p>
            <p>For payouts, I would verify durable event deduplication, atomic processing state, provider-side idempotency, and reconciliation of missing confirmations. These are review recommendations, not additional claims about the historical implementation.</p>
            <p>The corresponding business measures are booking conflicts, duplicate charges, payout exceptions and time to recover an interrupted session. No independently verified baseline or improvement figures are available for publication.</p>
          </div>
        </div>
      </section>

      <section className={styles.sectionDark} aria-label="Build timeline">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrowLight}>Delivery sequence</p>
          <h2 className={styles.sectionTitleLight}>Six architectural phases from specification to production operation.</h2>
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
          <h2 className={styles.sectionTitle}>What changed in the documented workflows.</h2>
          <p className={styles.sectionDesc}>
            Manual scheduling and payout workflows transitioned into automated system paths. The reservation and payment controls address concurrency and duplicate-processing risks; quantified improvements are not available for independent verification.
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
            focusArea="Pre-Mortem for Booking, Checkout & Payouts"
            title="Could two customers pay for your last available slot?"
            description="A fixed-scope $250 Pre-Mortem examines one agreed booking, checkout or payout problem. Get 3–5 pages of prioritized findings and recommended fixes, plus a 30-minute walkthrough."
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
