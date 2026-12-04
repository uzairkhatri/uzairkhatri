import { diagnose, type Problem, type Evidence, type Impact } from "../library/diagnostic";

// Hypothetical scenario; not a prediction of actual customer system behavior.
export function obituary(problem: Problem, evidence: Evidence, impact: Impact) {
  const d = diagnose(problem, evidence, impact);
  const title = "Here lies a project that overlooked a key principle: " + d.title + ".";
  const cause = "The team skipped a critical investigation: " + d.action;
  const prevention = "It could have been saved by tracking the right measures: " + d.measure;
  const text = [title, "Possible cause of failure: " + cause, prevention, d.firstStep, d.gate].join("\n\n");
  return { title, cause, prevention, firstStep: d.firstStep, gate: d.gate, article: d.article, text };
}
export const CLI_COMMAND = "python -m pip install -e .\nproduction-ai-readiness audit .";
