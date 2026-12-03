"use client";

import { useRef, useState, useEffect } from "react";
import { withBasePath } from "@/components/siteLinks";
import { trackEvent } from "@/components/analytics";
import { diagnose, problems, type Problem, type Evidence, type Impact } from "./diagnostic";
import styles from "./diagnostic.module.css";

const steps = ["Business problem", "Evidence", "Risk boundary"];
const evidenceOptions = [["measured", "A reliable baseline", "We know the current volume, cost or failure rate."], ["partial", "Some measurements", "We have data, but gaps remain."], ["unknown", "Observations and complaints", "We have not measured the workflow yet."]] as const;
const impactOptions = [["reversible", "Easy to reverse", "Small operational inconvenience."], ["significant", "Customer disruption", "Meaningful downtime, delay or rework."], ["critical", "Consequential failure", "Financial, privacy, safety or regulatory consequences."]] as const;
const problemOptions = Object.entries(problems);

export default function BusinessDiagnostic() {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState<Problem | "">("");
  const [evidence, setEvidence] = useState<Evidence | "">("");
  const [impact, setImpact] = useState<Impact | "">("");
  const heading = useRef<HTMLHeadingElement>(null);
  const focusOnChange = useRef(false);
  useEffect(() => {
    if (focusOnChange.current) { heading.current?.focus(); focusOnChange.current = false; }
  }, [step]);
  function go(next: number) { focusOnChange.current = true; setStep(next); }
  const result = step === 3 && problem && evidence && impact ? diagnose(problem,evidence,impact) : null;
  const selected = step === 0 ? problem : step === 1 ? evidence : impact;
  const restart = () => { setProblem(""); setEvidence(""); setImpact(""); go(0); };
  return (
    <section id="diagnostic" className={styles.section} aria-labelledby="diagnostic-title">
      <div className={styles.panel}>
        <div className={styles.intro}>
          <p className={styles.kicker}>What would Uzair do? / Decision desk</p>
          <h2 id="diagnostic-title">Before you spend another dollar on technology.</h2>
          <p>Three decisions. A practical next move, a metric to track, and a boundary you should not cross. No email required.</p>
          <div className={styles.preview} aria-label="What your brief covers">
            <span>01 / Investigate</span><span>02 / Measure</span><span>03 / Bound the risk</span>
          </div>
          <p className={styles.note}>Rule-based guidance, not a live audit. Your answers stay in this page; existing site analytics may record completion, not your selections.</p>
        </div>
        <div className={styles.workspace}>
          <div className={styles.instrument}><span>DECISION ENGINE / 01</span><span>{step===3?"BRIEF READY":"STEP 0"+(step+1)+" / 03"}</span></div>
          <ol className={styles.progress} aria-label="Diagnostic progress">
            {steps.map((label,i)=><li key={label} aria-current={step===i?"step":undefined} data-complete={i<step}><span>{i<step?"✓":"0"+(i+1)}</span><span>{label}</span></li>)}
          </ol>
          {!result && <form className={styles.form} onSubmit={e=>{
            e.preventDefault();
            if (!selected || step>2) return;
            if (step===2) {
              if (!problem || !evidence || !impact) return;
              trackEvent("business_diagnostic_complete");
            }
            go(step+1);
          }}>
            <div className={styles.question} key={step}>
              <h3 ref={heading} tabIndex={-1}>{step===0?"What is costing you the most?":step===1?"How well have you measured it?":"What if the change goes wrong?"}</h3>
              <fieldset>
                <legend className="sr-only">{steps[step]}</legend>
                {step===0 ? problemOptions.map(([key,item],i)=><label key={key} className={styles.option}><input required type="radio" name="problem" checked={problem===key} onChange={()=>setProblem(key as Problem)}/><span className={styles.optionCopy}><strong>{item.label}</strong></span><span className={styles.optionIndex} aria-hidden="true">0{i+1}</span></label>)
                : step===1 ? evidenceOptions.map(([key,label,detail])=><label key={key} className={styles.option}><input required type="radio" name="evidence" checked={evidence===key} onChange={()=>setEvidence(key)}/><span className={styles.optionCopy}><strong>{label}</strong><small>{detail}</small></span></label>)
                : impactOptions.map(([key,label,detail])=><label key={key} className={styles.option}><input required type="radio" name="impact" checked={impact===key} onChange={()=>setImpact(key)}/><span className={styles.optionCopy}><strong>{label}</strong><small>{detail}</small></span></label>)}
              </fieldset>
            </div>
            <div className={styles.controls}>
              {step>0?<button className={styles.reset} type="button" onClick={()=>go(step-1)}>&larr; Back</button>:<span className={styles.note}>No registration.</span>}
              <button type="submit" className={styles.primary} disabled={!selected}>{step===2?"Show my decision brief":"Continue"} &rarr;</button>
            </div>
          </form>}
          {result && <div className={styles.result} role="region" aria-label="Your decision brief">
            <p className={styles.kicker}>Your decision brief</p>
            <h3 ref={heading} tabIndex={-1}>{result.title}</h3>
            <dl>
              <div><dt>01 / Investigate first</dt><dd>{result.action}</dd></div>
              <div><dt>02 / Before committing budget</dt><dd>{result.firstStep}</dd></div>
              <div><dt>03 / Measure success</dt><dd>{result.measure}</dd></div>
              <div><dt>04 / Release boundary</dt><dd>{result.gate}</dd></div>
            </dl>
            <div className={styles.actions}>
              <a href={withBasePath("/library/"+result.article+"/")}>Read the relevant framework &rarr;</a>
              <a href={withBasePath("/#contact-card")} data-source="business_diagnostic" className={styles.primary}>Discuss this problem &rarr;</a>
              <button type="button" className={styles.reset} onClick={restart}>Start over</button>
            </div>
          </div>}
        </div>
      </div>
    </section>
  );
}
