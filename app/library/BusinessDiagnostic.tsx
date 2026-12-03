"use client";
import { useState } from "react";
import { withBasePath } from "@/components/siteLinks";
import { trackEvent } from "@/components/analytics";
import { diagnose, problems, type Problem, type Evidence, type Impact } from "./diagnostic";
import styles from "./diagnostic.module.css";

export default function BusinessDiagnostic() {
  const [problem, setProblem] = useState<Problem | "">("");
  const [evidence, setEvidence] = useState<Evidence | "">("");
  const [impact, setImpact] = useState<Impact | "">("");
  const [show, setShow] = useState(false);
  const result = show && problem && evidence && impact ? diagnose(problem, evidence, impact) : null;
  const ready = Boolean(problem && evidence && impact);
  return (
    <section id="diagnostic" className={styles.section} aria-labelledby="diagnostic-title">
      <div className={styles.panel}>
        <div className={styles.intro}>
          <p className={styles.kicker}>What would Uzair do? / Decision desk</p>
          <h2 id="diagnostic-title">Before you spend another dollar on technology.</h2>
          <p>Three decisions. A practical next move, a metric to track, and a boundary you should not cross. No email required.</p>
          <p className={styles.note}>Rule-based guidance, not a live system audit. Your answers stay in this page; existing site analytics may record completion, not your selections.</p>
        </div>
        <form className={styles.form} onSubmit={(e) => {
          e.preventDefault();
          if (!ready) return;
          setShow(true);
          trackEvent("business_diagnostic_complete");
        }}>
          <fieldset>
            <legend>01 / What is costing you the most?</legend>
            {Object.entries(problems).map(([key, item]) => (
              <label key={key} className={styles.option}><input required type="radio" name="problem" checked={problem === key} onChange={() => { setProblem(key as Problem); setShow(false); }} />{item.label}</label>
            ))}
          </fieldset>
          <fieldset>
            <legend>02 / How well have you measured it?</legend>
            {([["measured", "We have a reliable baseline"], ["partial", "Some numbers, but not the full picture"], ["unknown", "Mostly observations and complaints"]] as const).map(([key, label]) => (
              <label key={key} className={styles.option}><input required type="radio" name="evidence" checked={evidence === key} onChange={() => { setEvidence(key); setShow(false); }} />{label}</label>
            ))}
          </fieldset>
          <fieldset>
            <legend>03 / What if a proposed change goes wrong?</legend>
            {([["reversible", "Small, easily reversible inconvenience"], ["significant", "Customer disruption or meaningful rework"], ["critical", "Financial, privacy, safety or regulatory consequences"]] as const).map(([key, label]) => (
              <label key={key} className={styles.option}><input required type="radio" name="impact" checked={impact === key} onChange={() => { setImpact(key); setShow(false); }} />{label}</label>
            ))}
          </fieldset>
          <button type="submit" disabled={!ready || show} className={styles.primary}>Show my decision brief &rarr;</button>
        </form>
        {result && <div className={styles.result} role="region" aria-label="Your decision brief" aria-live="polite">
          <p className={styles.kicker}>Your decision brief</p>
          <h3>{result.title}</h3>
          <dl>
            <dt>Investigate first</dt><dd>{result.action}</dd>
            <dt>Before committing budget</dt><dd>{result.firstStep}</dd>
            <dt>Measure success</dt><dd>{result.measure}</dd>
            <dt>Release boundary</dt><dd>{result.gate}</dd>
          </dl>
          <div className={styles.actions}>
            <a href={withBasePath("/library/" + result.article + "/")}>Read the relevant framework &rarr;</a>
            <a href={withBasePath("/#contact-card")} data-source="business_diagnostic" className={styles.primary}>Discuss this problem</a>
            <button type="button" className={styles.reset} onClick={() => { setProblem(""); setEvidence(""); setImpact(""); setShow(false); document.getElementById("diagnostic-title")?.scrollIntoView({ block: "start" }); }}>Start over</button>
          </div>
        </div>}
      </div>
    </section>
  );
}
