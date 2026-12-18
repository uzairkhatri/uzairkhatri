import type { Metadata } from "next";
import styles from "./page.module.css";
import SubPageNav from "@/components/SubPageNav";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import ProjectVisual from "@/components/ProjectVisual";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";
import CaseStudyAuditCTA from "@/components/CaseStudyAuditCTA";
import Footer from "@/components/Footer";
import CaseSummary from "@/components/CaseSummary";

const ogImage = "https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921";

export const metadata: Metadata = {
  title: "Wellows — AI Search Visibility & GEO Platform: Taking a Multi-Agent AI Prototype to Production",
  description:
    "Wellows is an AI search visibility and Generative Engine Optimization (GEO) platform that helps brands understand, monitor and improve their visibility in AI-generated answers across ChatGPT, Gemini, Perplexity and Claude. Uzair Khatri was its Solutions Architect at Disrupt.com and designed the multi-agent architecture that took it from prototype to production.",
  alternates: {
    canonical: "https://uzairkhatri.com/work/wellows/",
  },
  openGraph: {
    title: "Wellows — AI Search Visibility & GEO Platform: Taking a Multi-Agent AI Prototype to Production",
    description: "Wellows is an AI search visibility and Generative Engine Optimization (GEO) platform that helps brands understand, monitor and improve their visibility in AI-generated answers across ChatGPT, Gemini, Perplexity and Claude. Uzair Khatri was its Solutions Architect at Disrupt.com and designed the multi-agent architecture that took it from prototype to production.",
    url: "https://uzairkhatri.com/work/wellows/",
    images: [{ url: ogImage, width: 1734, height: 907, alt: "Wellows AI search visibility and GEO architecture case study" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wellows — AI Search Visibility & GEO Platform: Taking a Multi-Agent AI Prototype to Production",
    description: "Wellows is an AI search visibility and Generative Engine Optimization (GEO) platform that helps brands understand, monitor and improve their visibility in AI-generated answers across ChatGPT, Gemini, Perplexity and Claude. Uzair Khatri was its Solutions Architect at Disrupt.com and designed the multi-agent architecture that took it from prototype to production.",
    images: [ogImage],
  },
};


const decisions = [
  {
    title: "Multi-agent over monolith",
    problem:
      "A single AI pipeline for citation monitoring, technical auditing, and content drafting would share failure modes. One model hallucination or rate-limit would block everything.",
    decision:
      "Designed three specialized agents with isolated responsibilities, separate retry logic, and a shared retrieval layer. Failure in one agent does not propagate to the rest of the system.",
    tradeoff:
      "More orchestration complexity upfront, but operational independence at scale. LangGraph handled the coordination contract.",
  },
  {
    title: "Vector search as the retrieval spine",
    problem:
      "LLM outputs needed grounding in real brand data: keyword corpuses, competitive citations, and crawl artifacts, without re-indexing on every query.",
    decision:
      "Built a vector search layer with chunked ingestion pipelines. Agents query the same store while new data is ingested asynchronously.",
    tradeoff:
      "Requires careful chunk sizing and embedding consistency. Paid off in fast semantic retrieval across large brand corpora at query time.",
  },
  {
    title: "Remediation grounded in the same retrieval layer as the audit",
    problem:
      "Measuring a visibility gap is only half the product. Drafting content to close that gap without the brand corpus and citation findings produced output that contradicted the platform's own analysis.",
    decision:
      "Connected the content drafting agent to the same Qdrant store the monitoring agents query, so every draft is grounded in the crawl artifacts and citation history that identified the gap in the first place.",
    tradeoff:
      "Remediation inherits the retrieval layer's freshness constraints, but measurement and fix stay consistent and one ingestion pipeline serves both.",
  },
  {
    title: "FastAPI for the agent API surface",
    problem:
      "Orchestration results needed to be consumed by a frontend product team without coupling them to LangGraph internals.",
    decision:
      "Wrapped agent outputs in a clean FastAPI layer with typed response schemas. The frontend receives structured JSON instead of internal orchestration details.",
    tradeoff:
      "An extra serialization layer, but essential for team separation. Agent internals can change without breaking the product contract.",
  },
  {
    title: "AWS-native infrastructure",
    problem:
      "Managed AI wrappers abstract away control at the cost of observability and cost predictability, both non-negotiable at production scale.",
    decision:
      "Used SQS for async job queuing, ECS for agent containers, and CloudWatch for observability. Kept AI logic in code, not in proprietary platform abstractions.",
    tradeoff:
      "More infrastructure ownership, but the team owns failure paths, instrumentation, and cost controls.",
  },
];

const constraints = [
  {
    label: "Latency SLA",
    title: "Grounded Vector Retrieval",
    text: "Brand monitoring queries demanded rapid dashboard rendering, precluding naive, synchronous multi-LLM re-ranking on the critical user path.",
  },
  {
    label: "Tenant Cost Governance",
    title: "Strict Token Spend Caps",
    text: "Continuous crawling, citation audits, and multi-agent remediation pipelines could easily balloon API costs if agent loops ran unbounded without strict token quotas and deterministic cycle limits.",
  },
  {
    label: "Failure Isolation",
    title: "Strict State Isolation",
    text: "A transient timeout or parsing exception in the content drafting agent is isolated from corrupting memory or interrupting ongoing technical audits.",
  },
];

const failureModes = [
  {
    tag: "Failure Mode 01",
    title: "Model Hallucination & Schema Drift",
    impact: "An LLM returning unstructured markdown or omitting required schema keys would crash the downstream frontend dashboard.",
    defense: "Strict Pydantic JSON schema contracts enforced on every agent step. If validation fails, LangGraph triggers an automated correction prompt with lowered temperature before routing to human fallback.",
  },
  {
    tag: "Failure Mode 02",
    title: "Third-Party Rate Limits (HTTP 429)",
    impact: "Concurrent enterprise brand audits overwhelming OpenAI or Perplexity rate limits, causing pipeline abortion and data loss.",
    defense: "Decoupled asynchronous worker queues using AWS SQS and Celery with exponential backoff and jitter, combined with automated model failover via AWS Bedrock.",
  },
  {
    tag: "Failure Mode 03",
    title: "Cascading Multi-Agent Deadlocks",
    impact: "One slow or stuck agent blocking the entire evaluation graph, leaving user requests hanging indefinitely.",
    defense: "Independent circuit breakers per agent. If an agent fails after 3 retry cycles, the orchestrator issues a partial result flag, saves checkpoints, and completes the remaining workflow.",
  },
  {
    tag: "Failure Mode 04",
    title: "Vector Retrieval Context Poisoning",
    impact: "Outdated crawl snippets or redundant competitive brand mentions polluting the LLM context window with high noise.",
    defense: "Semantic deduplication, chunked ingestion pipelines with TTL expiration, and cross-encoder re-ranking ensuring only the top-5 verified citations enter the prompt.",
  },
];

const timeline = [
  ["Week 1-2", "Architecture clarity session. Mapped product goals, user flows, constraints, and the three agent contracts before implementation."],
  ["Week 3-4", "Built the writing assistant drafting remediation content against retrieved brand context, plus the vector ingestion pipeline, OpenAI integration, and production output schema."],
  ["Week 5-6", "Built the technical audit agent, crawler integration, remediation output format, and LangGraph orchestration wiring."],
  ["Week 7-8", "Built Citation Intelligence: multi-LLM monitoring across ChatGPT, Gemini, and Perplexity with sentiment diff logic."],
  ["Week 9-10", "Production hardening: retry logic, cost controls, observability dashboards, load testing, and FastAPI contract finalization."],
  ["Week 11", "Handoff: architecture documentation, agent operating playbooks, team onboarding, and verified test suites."],
];

const outcomes = [
  {
    value: "11 weeks",
    label: "Prototype to live business system",
    note: "Three production agents on LangGraph with isolated state and independent retry logic over a shared Qdrant retrieval layer.",
  },
  {
    value: "80%",
    label: "Manual workflow steps removed",
    note: "Automated extraction and classification behind an LLM evaluator gate at 0.85 confidence replaced weekly spreadsheet research.",
  },
  {
    value: "800 → 120 ms",
    label: "API latency",
    note: "Profiled slow paths, moved blocking work to queues and simplified service calls.",
  },
  {
    value: "10K+",
    label: "Articles a month through the remediation layer",
    note: "Content generation and automated page fixes close the citation gaps the monitoring finds.",
  },
  {
    value: "200 ms",
    label: "Vector retrieval SLA held under production load",
    note: "Qdrant retrieval layer shared by monitoring, auditing and drafting.",
  },
  {
    value: "5",
    label: "Microservices with service contracts, RFCs and runbooks",
    note: "OpenAI and Claude in production with AWS Bedrock failover; AWS SQS with dead-letter isolation so failed jobs retry without blocking the pipeline.",
  },
];

const prototypeFailures = [
  {
    title: "The dashboard crashes when the AI answers in the wrong format",
    risk: "An LLM returns loose text or leaves out a required field, and the customer-facing dashboard that expects structured data breaks.",
    prevented: "A strict schema check on every agent step. If an answer fails validation, the agent retries with a correction prompt before handing off to a human.",
  },
  {
    title: "A busy audit week hits the AI provider's rate limits",
    risk: "Many brand audits run at once, the AI providers start refusing requests, and pipelines abort halfway, losing data.",
    prevented: "Work queued and retried with backoff, plus automatic failover to another model provider when one is overloaded.",
  },
  {
    title: "One stuck agent freezes everyone's report",
    risk: "A single slow or stuck agent blocks the whole workflow, and customer requests hang indefinitely.",
    prevented: "A separate circuit breaker per agent. After three retry cycles, the documented design saves checkpoints and flags partial results so remaining work can proceed.",
  },
  {
    title: "Stale data makes the AI confidently wrong",
    risk: "Outdated crawl snippets and duplicate competitor mentions flood the AI's context, so its answers sound sure but rest on noise.",
    prevented: "Deduplication, expiry on old crawl data, and re-ranking to select the top five citations for the prompt. This does not independently guarantee factual accuracy.",
  },
  {
    title: "Agent loops run up the AI bill",
    risk: "Continuous crawling, audits and drafting loops multiply API calls, and costs balloon with no one noticing until the invoice arrives.",
    prevented: "Token quotas and deterministic cycle limits are documented cost-control requirements; their effectiveness depends on enforcement across retries and providers.",
  },
  {
    title: "The fix contradicts the audit",
    risk: "Content drafted without the brand's data and citation findings contradicted the platform's own analysis of what was missing.",
    prevented: "The drafting agent reads from the same retrieval layer as the monitoring agents, to ground drafting in the same crawl artifacts and citation findings. The resulting content still needs evaluation.",
  },
];

export default function AiSearchVisibilityCaseStudy() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "Selected Work", url: "https://uzairkhatri.com/#work" },
          { name: "Wellows Case Study", url: "https://uzairkhatri.com/work/wellows/" },
        ]}
      />
      <TechArticleJsonLd
        title="Wellows — AI Search Visibility & GEO Platform: Taking a Multi-Agent AI Prototype to Production"
        description="Wellows is an AI search visibility and Generative Engine Optimization (GEO) platform that helps brands understand, monitor and improve their visibility in AI-generated answers across ChatGPT, Gemini, Perplexity and Claude. Uzair Khatri was its Solutions Architect at Disrupt.com and designed the multi-agent architecture that took it from prototype to production."
        url="https://uzairkhatri.com/work/wellows/"
        image="https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921"
        datePublished="2026-11-29"
        dateModified="2026-12-18"
      />
      <SubPageNav />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.heroMeta}>
              <span className={styles.tag}>AI Agents / SaaS</span>
              <span className={styles.tag}>11-week delivery</span>
              <span className={styles.tag}>Solutions Architect</span>
            </div>
            <h1 className={styles.heroTitle}>
              Wellows <span style={{ display: "block", fontSize: "0.5em", color: "var(--gold-bright)", fontWeight: 700, marginTop: "0.35rem", letterSpacing: "0.02em" }}>What breaks when an AI prototype meets real customers</span>
            </h1>
            <p className={styles.heroSub}>AI Search Visibility &amp; Generative Engine Optimization (GEO) Platform</p>
            <p className={styles.heroDesc}>
              Wellows helps brands understand, monitor and improve their visibility in AI-generated answers across ChatGPT,
              Gemini, Perplexity and Claude. I was its Solutions Architect at Disrupt.com. The prototype had proved the idea:
              brands want to know whether AI assistants recommend them, and want the gaps fixed. But it was a set of disconnected scripts. The architecture addressed production failure risks through three specialized agents with separate failure paths.
              Prototype to live business system in eleven weeks.
            </p>
            <div className={styles.heroFacts}>
              <span><strong>Agent-level</strong> failure isolation</span>
              <span><strong>Schema-checked</strong> agent outputs</span>
              <span><strong>Token quotas</strong> and cycle limits</span>
            </div>
            <p className={styles.heroLive}>
              <span className={styles.tag} style={{ borderColor: "rgba(212, 170, 103, 0.4)", color: "#d4aa67" }}>
                Production Venture Deployment
              </span>
            </p>
          </div>
          <ProjectVisual type="wellows" variant="hero" />
        </div>
      </header>

      <CaseSummary
        risk="Analysts repeated the same prompts across AI search engines each week and logged brand mentions in spreadsheets. A stalled request could hold up an entire audit."
        built="I split citation monitoring, technical audits and drafting into three agents. I gave them a shared evidence store and moved long-running work into queues."
        protects="The platform monitored citations continuously. If one agent stalled, the others could finish and the system could flag the report as partial."
        showOutcome
      />

      <section className={styles.section} aria-label="The problem">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>01 / Commercial Context &amp; The Problem</p>
          <h2 className={styles.sectionTitle}>
            The Commercial Blind Spot: Invisibility in Conversational AI Search
          </h2>
          <div className={styles.prose}>
            <p>
              As enterprise buyers and consumers rapidly shifted their decision-making from traditional search engine result
              pages to conversational AI engines (ChatGPT, Perplexity, Google Gemini, and Claude), brands encountered a critical
              commercial problem: <strong>they were disappearing from high-intent purchase recommendations without knowing it</strong>.
            </p>
            <p>
              Traditional SEO intelligence platforms only measure blue-link rankings on legacy SERPs.
              When an enterprise software buyer asks an LLM: <em>&ldquo;What are the top 3 compliance solutions for fintechs in 2026?&rdquo;</em>,
              brands had no programmatic way to know if they were being recommended, omitted, or hallucinated against competitors.
            </p>
            <p>
              Marketing agencies attempted to bridge this gap through manual audit spreadsheets—having junior analysts copy-paste hundreds
              of prompts into multiple chatbots weekly. This manual approach was commercially unviable: it cost agencies dozens of billable
              hours per client each month, provided zero historical trend tracking, and could not generate verified remediation advice.
            </p>
            <p>
              The venture had a clear commercial hypothesis: brands need automated visibility intelligence and automated remediation. The early
              prototype proved market interest, but the underlying system was a fragile collection of disconnected scripts. Citation monitoring,
              technical auditing, and content drafting each ran manually with no shared context, no rate-limit defenses, and no operational
              cost controls.
            </p>
            <p>
              As Solutions Architect, I had to keep the audit useful even when a provider timed out. I separated the work into agents but kept the evidence shared. A draft could then draw on the same sources that exposed a gap in the first place.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="The pre-mortem">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>02 / The pre-mortem</p>
          <h2 className={styles.sectionTitle}>Six ways the prototype could fail in production.</h2>
          <p className={styles.sectionDesc}>
            A demo runs one request at a time with clean data and a patient audience. Production has concurrent
            customers, flaky providers, stale data and a monthly bill. The following hypothetical scenarios connect those risks to documented architectural defenses. They are not a record of incidents or measured prevention results.
          </p>
          <div className={styles.failureGrid} style={{ marginTop: "1.5rem" }}>
            {prototypeFailures.map((f, i) => (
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
              </article>
            ))}
          </div>
          <p className={styles.sectionDesc} style={{ marginTop: "1.5rem" }}>
            The sections below document the constraints, decisions and defenses in engineering detail. For the
            business version of this problem, read{" "}
            <a href={withBasePath("/library/evaluating-ai-prototype-production-readiness/")}>
              How to Decide Whether an AI Prototype Is Ready for Production
            </a>
            .
          </p>
        </div>
      </section>

      <section id="engineering" className={styles.sectionDark} aria-label="Operating constraints">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrowLight}>Operating constraints</p>
          <h2 className={styles.sectionTitleLight}>
            The non-negotiable boundaries before writing code.
          </h2>
          <p className={styles.sectionDescLight}>
            Prototypes ignore limits. Production architectures are defined by them. These three
            constraints anchored every architectural choice we made.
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

      <section className={styles.sectionDark} aria-label="Architecture decisions">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrowLight}>Architecture decisions</p>
          <h2 className={styles.sectionTitleLight}>
            The decisions that determined whether the system would survive production.
          </h2>
          <p className={styles.sectionDescLight}>
            These were not implementation details. They were the product boundaries that made the
            platform operable under real traffic, real cost, and real failure modes.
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
          <h2 className={styles.sectionTitle}>How the agents connect.</h2>
          <div className={styles.diagram}>
            <div className={styles.diagramLabel}>AWS infrastructure boundary</div>
            <div className={styles.diagramBody}>
              <div className={styles.diagramRow}>
                <div className={styles.diagramNode}>
                  <strong>Brand / user request</strong>
                  <span>FastAPI entry point</span>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={`${styles.diagramNode} ${styles.diagramCore}`}>
                  <strong>LangGraph orchestrator</strong>
                  <span>Routes tasks, manages retries, coordinates outputs</span>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={styles.diagramAgents}>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Content drafting</strong>
                    <span>Writing assistant drafting grounded remediation content</span>
                  </div>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Technical auditing</strong>
                    <span>Technical audits and remediation workflows</span>
                  </div>
                  <div className={`${styles.diagramNode} ${styles.diagramAgent}`}>
                    <strong>Citation Intelligence</strong>
                    <span>Brand mention tracking across LLM ecosystems</span>
                  </div>
                </div>
                <div className={styles.diagramArrow} aria-hidden="true" />
                <div className={styles.diagramNode}>
                  <strong>Shared retrieval layer</strong>
                  <span>Vector search and real-time ingestion pipelines</span>
                </div>
              </div>

              <div className={styles.diagramInfra}>
                <div className={styles.diagramInfraItem}>
                  <span>SQS</span>
                  <p>Async job queue</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>ECS</span>
                  <p>Agent containers</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>CloudWatch</span>
                  <p>Observability</p>
                </div>
                <div className={styles.diagramInfraItem}>
                  <span>OpenAI / Claude</span>
                  <p>LLM backends</p>
                </div>
              </div>
            </div>
            <p className={styles.diagramNote}>
              Agent-level retry isolation is designed to limit cascading failures. Shared infrastructure and dependencies still require monitoring and recovery controls.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-label="Failure modes and defenses">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Failure modes & defenses</p>
          <h2 className={styles.sectionTitle}>
            Where naive AI systems break — and how this architecture survives.
          </h2>
          <p className={styles.sectionDesc}>
            A resilient AI system is engineered around worst-case execution. These are the primary failure
            vectors identified during pressure-testing and the deterministic defenses built to neutralize them.
          </p>
          <div className={styles.failureGrid}>
            {failureModes.map((f) => (
              <article className={styles.failureCard} key={f.tag}>
                <div className={styles.failureHeader}>
                  <span className={styles.failureTag}>{f.tag}</span>
                  <h3>{f.title}</h3>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.failureLabel}>Production Impact</span>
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
          <h2 className={styles.sectionTitleLight}>Eleven weeks, prototype to production.</h2>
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
          <h2 className={styles.sectionTitle}>What the architecture delivered.</h2>
          <p className={styles.sectionDesc}>
            Figures from my own record of the work as Solutions Architect (2024–2026). Revenue and customer data
            belong to Disrupt.com and are not shown here.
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

          <div style={{ marginTop: "2.5rem", padding: "1.25rem 1.5rem", background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(212, 170, 103, 0.2)", borderRadius: "8px", fontSize: "0.85rem", color: "#8e959b", lineHeight: "1.6" }}>
            <strong style={{ color: "#d4aa67", display: "block", marginBottom: "0.35rem", textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "0.75rem" }}>Evidence &amp; Boundary Disclosure</strong>
            Wellows is a Disrupt.com product. I worked on it as an employee, as Solutions Architect from 2024 to 2026. The figures above are engineering results from my CV; commercial results such as revenue, customer names and acquisition costs belong to Disrupt.com and are not published here. Implementation details are limited to architecture patterns, not proprietary code or internal data.
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-label="Call to action">
        <div className={styles.ctaInner}>
          <CaseStudyAuditCTA
            focusArea="Pre-Mortem for AI Agents & LLM Workflows"
            title="Your AI demo works. What will break when customers arrive?"
            description="A fixed-scope $250 Pre-Mortem examines one critical risk in your AI system, such as agent loops, malformed outputs, rate limits, retrieval quality or token cost, before launch. You get 3–5 pages of findings and a 30-minute walkthrough."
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
