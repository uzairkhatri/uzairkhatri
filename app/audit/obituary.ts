import { diagnose, type Problem, type Evidence, type Impact } from "../library/diagnostic";

// Illustrative epitaphs per problem type. Hypothetical scenarios, not descriptions of any client.
const epitaphs: Record<Problem, { epitaph: string; cause: string }> = {
  manual: {
    epitaph: "an automation project that automated the wrong half",
    cause: "The easy, predictable steps were automated. The messy documents and exceptions stayed manual and ate every hour it promised to save.",
  },
  cost: {
    epitaph: "a product that ran out of money before it ran out of users",
    cause: "Every successful task cost a little more than the last, and nobody could say which retry, idle server or duplicate service was burning the budget.",
  },
  scale: {
    epitaph: "a rewrite that fixed the wrong bottleneck",
    cause: "Demand grew, the system slowed, and the team rebuilt it without tracing where requests were actually waiting. The new version slowed down in the same place.",
  },
  ai: {
    epitaph: "an AI feature that worked perfectly in the demo",
    cause: "It went live without realistic failure tests and with permission to write to production. Its first confident mistake reached customers before anyone noticed.",
  },
  delivery: {
    epitaph: "a team that hired its way to slower releases",
    cause: "New engineers joined a queue. Features waited in review, approvals and shared environments far longer than they took to build.",
  },
  data: {
    epitaph: "a dashboard nobody acted on",
    cause: "The numbers arrived, disagreed with each other, and every decision went back to gut feel.",
  },
};

// Hypothetical scenario; not a prediction of actual customer system behavior.
export function obituary(problem: Problem, evidence: Evidence, impact: Impact) {
  const d = diagnose(problem, evidence, impact);
  const e = epitaphs[problem];
  const title = "Here lies " + e.epitaph + ". The principle worth testing: " + d.title + ".";
  const cause = e.cause + " What nobody checked first: " + d.action;
  const prevention = "What could have reduced the risk: investigate early, test the controls, and track these measures. " + d.measure;
  const text = [title, "Possible cause of failure: " + cause, prevention, d.firstStep, d.gate].join("\n\n");
  return { title, cause, prevention, firstStep: d.firstStep, gate: d.gate, article: d.article, text };
}
export const CLI_COMMAND = "git clone https://github.com/uzairkhatri/production-ai-readiness\ncd production-ai-readiness\npython -m pip install -e .\nproduction-ai-readiness audit examples/sample-ai-app";
