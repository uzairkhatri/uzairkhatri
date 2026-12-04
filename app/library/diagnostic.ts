export const problems = {
  manual: { label: "My team spends too much time on repetitive work", title: "Remove the repeatable work first", action: "Map one high-volume workflow, separating predictable rules from ambiguous documents or messages.", measure: "Minutes per correctly completed case, including review and rework.", article: "ai-or-conventional-automation" },
  cost: { label: "Technology costs are rising faster than revenue", title: "Find the expensive outcome, not the expensive vendor", action: "Break cost down per successful transaction or customer task; isolate retries, idle capacity and duplicated services.", measure: "Total cost per successful outcome at comparable volume.", article: "technology-costs-growing-faster-than-business" },
  scale: { label: "Our software struggles as customer demand grows", title: "Locate the bottleneck before rebuilding", action: "Trace one slow customer journey under representative load. Compare queue age, database contention and downstream timeouts.", measure: "Tail latency, failed requests and throughput at peak demand.", article: "growth-outpaces-software" },
  ai: { label: "Our AI prototype works but is not ready to launch", title: "Prove safe operation before expanding autonomy", action: "Test realistic failures, define release thresholds and isolate model proposals from production writes.", measure: "End-to-end task success, unsafe actions, latency and cost per task.", article: "evaluating-ai-prototype-production-readiness" },
  delivery: { label: "Our engineering team takes too long to ship", title: "Trace the waiting time before hiring", action: "Follow a representative feature from request to release and distinguish implementation time from approval and dependency waits.", measure: "Lead time, time blocked and change failure rate.", article: "why-software-delivery-slows-down" },
  data: { label: "We have data but still make decisions too slowly", title: "Start with the decision, not another dashboard", action: "Name one recurring decision, its owner, the required source records and the action taken when a threshold is crossed.", measure: "Time from signal to action, reconciliation errors and decision outcomes.", article: "turning-business-data-into-decisions" },
} as const;

export type Problem = keyof typeof problems;
export type Evidence = "measured" | "partial" | "unknown";
export type Impact = "reversible" | "significant" | "critical";

export function diagnose(problem: Problem, evidence: Evidence, impact: Impact) {
  const selected = problems[problem];
  const gate = impact === "critical"
    ? "Keep consequential changes under independent authorization and human review. Do not automate live writes or expand production exposure until controls are tested."
    : impact === "significant"
      ? "Start in shadow mode or a limited cohort with an explicit rollback and exception owner."
      : "Use a small reversible experiment and compare its outcomes with the existing workflow.";
  const firstStep = evidence === "measured"
    ? "Use your existing baseline to set a measurable acceptance threshold before comparing solutions."
    : evidence === "partial"
      ? "Close the gaps in your baseline with representative cases and record exceptions before committing to implementation."
      : "Do not buy a solution yet. Establish a representative baseline of the current process, including failures and rework.";
  return { ...selected, firstStep, gate };
}

export const evidenceOptions = [["measured", "A reliable baseline", "We know the current volume, cost or failure rate."], ["partial", "Some measurements", "We have data, but gaps remain."], ["unknown", "Observations and complaints", "We have not measured the workflow yet."]] as const;
export const impactOptions = [["reversible", "Easy to reverse", "Small operational inconvenience."], ["significant", "Customer disruption", "Meaningful downtime, delay or rework."], ["critical", "Consequential failure", "Financial, privacy, safety or regulatory consequences."]] as const;
