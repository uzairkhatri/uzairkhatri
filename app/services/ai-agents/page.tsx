import type { Metadata } from "next";
import FeaturedLanding from "@/components/FeaturedLanding";
import styles from "@/components/FeaturedLanding.module.css";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

const image = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";

export const metadata: Metadata = {
  title: "Multi-Agent AI Workflows & LangGraph Architecture",
  description:
    "Production multi-agent AI architecture, LangGraph stateful runtimes, deterministic guardrails, tool permissioning, and fault-isolated agent clusters.",
  alternates: {
    canonical: "https://uzairkhatri.com/services/ai-agents/",
  },
  openGraph: {
    title: "Multi-Agent AI Workflows Built for Production | Uzair Khatri",
    description: "Stateful agent runtimes, LangGraph orchestration, deterministic guardrails, and fault-isolated architectures.",
    url: "https://uzairkhatri.com/services/ai-agents/",
    images: [{ url: image, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Multi-Agent AI Workflows Built for Production | Uzair Khatri",
    description: "Stateful agent runtimes, LangGraph orchestration, deterministic guardrails, and fault-isolated architectures.",
    images: [image],
  },
};

export default function AIAgentsServicePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "Services", url: "https://uzairkhatri.com/services/ai-systems/" },
          { name: "Multi-Agent AI Workflows", url: "https://uzairkhatri.com/services/ai-agents/" },
        ]}
      />
      <FeaturedLanding
        eyebrow="Agentic AI Workflows & Runtimes"
        title={<>AI agents built to <em>handle failures without going rogue.</em></>}
        intro="An agent demo runs one task for a patient audience. In production, agents get stuck, loop until the bill arrives, return answers your app cannot read, and call tools they should not. I design agent workflows with clear limits: isolated failures, schema-checked outputs, token caps, and human approval before risky actions."
        proof="Grounded in multi-agent production orchestration, open-source FastAPI + LangGraph agent team architecture, and strict evaluation harnesses."
        primaryLabel="Book a free 30-minute call"
        primaryHref={BOOKING_URL}
        secondaryLabel="See six ways an AI prototype fails"
        secondaryHref={withBasePath("/work/wellows/")}
        stats={[
          { value: "Checkpointed", label: "Resumable graph state across partial API outages" },
          { value: "Least Privilege", label: "Explicit policy gates before any state-changing write" },
          { value: "Isolated", label: "Separate failure queues & token budgets per worker" },
        ]}
        phoneSectionLabel="Jump to agent deliverables"
        sectionEyebrow="Agent Engineering Deliverables"
        sectionTitle="How I take agents from fragile scripts to deterministic pipelines."
        sectionIntro="I design agentic systems around explicit memory boundaries, typed Pydantic/JSON contracts, rate-limit backpressure, and human approval for consequential actions."
        cards={[
          {
            eyebrow: "01 / Orchestration",
            title: "LangGraph StateGraph & Routing",
            text: "Stateful cyclic and DAG workflows, supervisor-worker delegation, and Postgres/Redis checkpointing for deterministic replay after interruptions.",
          },
          {
            eyebrow: "02 / Guardrails",
            title: "Deterministic Boundaries & Evaluation",
            text: "Input sanitization, strict schema validation, indirect prompt-injection defense, and automated regression suites catching behavior drift.",
          },
          {
            eyebrow: "03 / Retrieval Spine",
            title: "Grounded Tool & Vector Execution",
            text: "Typed search and API adapters paired with pre-retrieval permission checks so agent steps consume minimal, verified context.",
          },
          {
            eyebrow: "04 / Fault Isolation",
            title: "Dead-Letter Queues & Circuit Breakers",
            text: "Decoupling slow tool execution behind async worker queues, bounded retries, idempotency keys, and escalation gates for high-risk writes.",
          },
        ]}
        stepsEyebrow="Architecture Engagement Path"
        stepsTitle="From prototype failure points to a scalable agent runtime."
        steps={[
          { number: "01", title: "Deconstruct Workflow & Failure Modes", text: "Determine which steps belong in deterministic code vs. narrow LLM judgment calls." },
          { number: "02", title: "Define State & Tool Contracts", text: "Specify typed inputs, outputs, retry ceilings, and authorization rules outside prompt text." },
          { number: "03", title: "Build Sandboxes & Approval Gates", text: "Wire checkpointed execution, shadow validation, and human-in-the-loop escalation for writes." },
          { number: "04", title: "Instrument Tracing & Eval CI", text: "Connect OpenTelemetry traces, cost limits, and automated scenario tests before rollout." },
        ]}
        closingTitle="Need multi-agent workflows with controlled side effects?"
        closingText="Let's map your tool boundaries, human approval checkpoints, and failure recovery contract in a 30-minute technical call."
      >
        <section className={styles.deepSection} aria-labelledby="agent-architecture-control">
          <div className={styles.container}>
            <div className={`${styles.dossierFrame} ${styles.deepInner}`}>
              <div className={styles.deepHeader}>
                <p className={styles.eyebrow}>Control Plane Over Autonomy</p>
                <h2 id="agent-architecture-control">Why Open-Ended Agents Fail—And Bounded Runtimes Succeed</h2>
                <p>
                  Giving a single autonomous loop twenty raw tools and trusting prompt instructions collapses as soon as
                  a third-party API times out or retrieved text contains adversarial instructions. Reliable agent systems
                  separate reasoning from permissioned execution.
                </p>
              </div>

              <div className={styles.deepGrid}>
                <article className={styles.deepCard}>
                  <h3>Scoped Agent Roles vs. Monolithic Prompts</h3>
                  <p>
                    Instead of forcing one massive context window to research, verify facts, call billing APIs, and
                    format customer replies, supervisor graphs pass minimal structured payloads between specialized nodes.
                  </p>
                  <ul>
                    <li>Lower per-turn token consumption and faster P95 latency</li>
                    <li>Independent prompt/model upgrades per specialized step</li>
                    <li>Clear attribution when accuracy regresses on a sub-task</li>
                  </ul>
                </article>

                <article className={styles.deepCard}>
                  <h3>Code-Enforced Write Authorization</h3>
                  <p>
                    An LLM node may <em>propose</em> a refund, ticket escalation, or CRM update, but deterministic application
                    middleware owns user session verification, idempotency keys, amount ceilings, and policy checks before
                    dispatch.
                  </p>
                  <ul>
                    <li>Shadow-mode runs validate proposed actions against human history</li>
                    <li>Human-in-the-loop interrupts pause execution cleanly on disk</li>
                    <li>Policy rejections fail immediately instead of retrying endlessly</li>
                  </ul>
                </article>

                <article className={styles.deepCard}>
                  <h3>Checkpointed State &amp; Queue Recovery</h3>
                  <p>
                    External LLM APIs and third-party CRM webhooks inevitably rate-limit or time out mid-workflow. Running
                    every multi-step sequence inside checkpointed LangGraph nodes backed by Redis and Postgres ensures partial
                    research is preserved rather than restarted from zero.
                  </p>
                  <ul>
                    <li>Per-thread correlation IDs trace every LLM and tool invocation</li>
                    <li>Worker timeouts route stalled steps to dead-letter escalation</li>
                    <li>Deterministic replay reproduces historical agent failures locally</li>
                  </ul>
                </article>

                <article className={styles.deepCard}>
                  <h3>Adversarial Prompt &amp; Retrieval Sandboxing</h3>
                  <p>
                    When agents read inbound customer emails, support tickets, or web documents, retrieved prose can inject
                    malicious instructions targeting downstream tools. Treating retrieved data as untrusted input preserves
                    authorization hygiene across multi-tenant environments.
                  </p>
                  <ul>
                    <li>Tenant ACLs enforced inside database and vector store queries</li>
                    <li>Strict Pydantic schema validation strips unexpected tool calls</li>
                    <li>Rate-limit circuit breakers isolate runaway tenant loops cleanly</li>
                  </ul>
                </article>
              </div>

              <div>
                <div className={styles.deepHeader} style={{ marginBottom: "1rem" }}>
                  <p className={styles.eyebrow}>Deterministic vs. Agentic Matrix</p>
                  <h2>When Workflows Should Be Workflows vs. Agents</h2>
                </div>
                <div className={styles.comparisonWrap}>
                  <table className={styles.comparisonTable}>
                    <thead>
                      <tr>
                        <th>Task Characteristics</th>
                        <th>Recommended Pattern</th>
                        <th>Guardrail &amp; Cost Control</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><strong>Fixed rules &amp; structured payloads</strong></td>
                        <td>Deterministic APIs / state machine (zero LLM)</td>
                        <td>Unit tests, idempotency keys, sub-10ms execution</td>
                      </tr>
                      <tr>
                        <td><strong>Ambiguous inputs, fixed action sequence</strong></td>
                        <td>Typed extraction + deterministic router</td>
                        <td>Strict JSON schema parsing + confidence review queue</td>
                      </tr>
                      <tr>
                        <td><strong>Multi-step research, drafting &amp; tool verification</strong></td>
                        <td>Checkpointed LangGraph StateGraph</td>
                        <td>Max step caps, sandboxed read tools, eval CI suite</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className={styles.proofBanner}>
                <div className={styles.proofBannerBody}>
                  <p className={styles.eyebrow}>Open-Source Agent Reference</p>
                  <h3>Review the FastAPI Multi-Agent Team Architecture on GitHub</h3>
                  <p>
                    Inspect clean Python FastAPI orchestration, isolated worker contracts, and state handling patterns in
                    the public repository, paired with my agent guardrails and evaluation guides.
                  </p>
                </div>
                <div className={styles.proofActions}>
                  <a
                    href="https://github.com/uzairkhatri/fastapi-ai-team"
                    target="_blank"
                    rel="noreferrer"
                    className={styles.proofLinkPrimary}
                  >
                    View fastapi-ai-team on GitHub &rarr;
                  </a>
                  <a href={withBasePath("/insights/ai-agent-guardrails/")} className={styles.proofLinkSecondary}>
                    Agent Guardrails Guide
                  </a>
                  <a href="https://github.com/uzairkhatri" target="_blank" rel="noreferrer" className={styles.proofLinkSecondary}>
                    GitHub Profile
                  </a>
                </div>
              </div>

              <div>
                <div className={styles.deepHeader} style={{ marginBottom: "1rem" }}>
                  <p className={styles.eyebrow}>Related Resources &amp; FAQ</p>
                  <h2>Agent Architecture Questions Answered</h2>
                </div>
                <div className={styles.faqList}>
                  <div className={styles.faqItem}>
                    <h3>How do you know if a workflow actually needs AI agents?</h3>
                    <p>
                      Compare accuracy, review cost, and failure risk against deterministic rules first. Read our decision
                      guide:{" "}
                      <a href={withBasePath("/library/ai-or-conventional-automation/")} style={{ color: "#d4aa67" }}>
                        Should You Use AI or Conventional Automation?
                      </a>.
                    </p>
                  </div>
                  <div className={styles.faqItem}>
                    <h3>How do you test multi-agent regressions before shipping?</h3>
                    <p>
                      Build deterministic mock tool fixtures alongside scenario evals covering missing evidence and forbidden
                      actions. See{" "}
                      <a href={withBasePath("/insights/ai-agent-evaluation/")} style={{ color: "#d4aa67" }}>
                        AI Agent Evaluation in Production
                      </a>.
                    </p>
                  </div>
                  <div className={styles.faqItem}>
                    <h3>What prevents infinite retry loops or runaway token bills?</h3>
                    <p>
                      Hard recursion limits, per-trace token budgets, separation of semantic errors from transient HTTP 429s,
                      and dead-letter queues. Explore{" "}
                      <a href={withBasePath("/library/ai-idea-to-reliable-product/")} style={{ color: "#d4aa67" }}>
                        Turning an AI Idea Into a Reliable Product
                      </a>.
                    </p>
                  </div>
                  <div className={styles.faqItem}>
                    <h3>Need an independent review of an existing agent graph?</h3>
                    <p>
                      Start with our structured{" "}
                      <a href={withBasePath("/services/ai-audit/")} style={{ color: "#d4aa67" }}>
                        2-Week AI Architecture Audit Sprint
                      </a>{" "}
                      or run the interactive <a href={withBasePath("/audit/")} style={{ color: "#d4aa67" }}>Readiness Self-Check</a>.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </FeaturedLanding>
    </>
  );
}
