"use client";

import { useRef, useState, useEffect } from "react";
import { withBasePath } from "@/components/siteLinks";
import { trackDiagnosticComplete } from "@/components/analytics";
import { problems, evidenceOptions, impactOptions, type Problem, type Evidence, type Impact } from "../library/diagnostic";
import { obituary, CLI_COMMAND } from "./obituary";
import styles from "./page.module.css";

export function ObituaryCard({ result, onRequest, onCopy }: { result: ReturnType<typeof obituary>; onRequest: () => void; onCopy: () => void }) {
  return <div className={styles.obituaryCard}>
    <p className={styles.scenarioLabel}>HYPOTHETICAL FAILURE SCENARIO</p>
    <h3>{result.title}</h3>
    <p><strong>Possible cause of failure.</strong> {result.cause}</p>
    <p>{result.prevention}</p><p>{result.firstStep}</p><p>{result.gate}</p>
    <p><strong>Want me to confirm this on your real system?</strong></p>
    <div className={styles.inlineActions}>
      <a href="#request-audit" onClick={onRequest} data-source="audit_obituary" className={styles.primaryButton}>Request a $250 Pre-Mortem</a>
      <a href={withBasePath("/library/"+result.article+"/")} className={styles.secondaryButton}>Read the relevant framework</a>
      <button type="button" onClick={onCopy} className={styles.secondaryButton}>Copy result</button>
    </div>
  </div>;
}
async function copyText(value: string, setStatus: (message: string) => void) {
  try { await navigator.clipboard.writeText(value); setStatus("Copied to clipboard."); }
  catch { setStatus("Clipboard unavailable. Select the text and copy it manually."); }
}
export function ObituaryDiagnostic({ onRequest }: { onRequest: () => void }) {
  const [problem,setProblem]=useState<Problem|"">("");
  const [evidence,setEvidence]=useState<Evidence|"">("");
  const [impact,setImpact]=useState<Impact|"">("");
  const [result,setResult]=useState<ReturnType<typeof obituary>|null>(null);
  const [status,setStatus]=useState("");
  const heading=useRef<HTMLDivElement>(null);
  const focusResult=useRef(false);
  useEffect(()=>{ if(result&&focusResult.current){heading.current?.focus();focusResult.current=false;} },[result]);
  return <section className={styles.editorialSection} id="obituary" aria-labelledby="obituary-title">
    <div className={styles.sectionHeading}><span>The Obituary / Diagnostic</span><h2 id="obituary-title">It’s six months from now. Your AI project failed.</h2><p>Answer three questions. I’ll write a possible cause of failure.</p></div>
    <div className={styles.obituaryPanel}>
      <form className={styles.obituaryForm} onSubmit={e=>{e.preventDefault();if(!problem||!evidence||!impact)return;setStatus("");focusResult.current=true;setResult(obituary(problem,evidence,impact));trackDiagnosticComplete("audit_obituary");}}>
        <label>01 / What is costing you the most?
          <select required value={problem} onChange={e=>{setProblem(e.target.value as Problem|"");setResult(null);setStatus("");}}><option value="">Select your business problem</option>{Object.entries(problems).map(([key,item])=><option key={key} value={key}>{item.label}</option>)}</select>
        </label>
        <label>02 / How well have you measured it?
          <select required value={evidence} onChange={e=>{setEvidence(e.target.value as Evidence|"");setResult(null);setStatus("");}}><option value="">Select evidence level</option>{evidenceOptions.map(([key,label,detail])=><option key={key} value={key}>{label} — {detail}</option>)}</select>
        </label>
        <label>03 / What if the change goes wrong?
          <select required value={impact} onChange={e=>{setImpact(e.target.value as Impact|"");setResult(null);setStatus("");}}><option value="">Select impact level</option>{impactOptions.map(([key,label,detail])=><option key={key} value={key}>{label} — {detail}</option>)}</select>
        </label>
        <button type="submit" className={styles.primaryButton} disabled={!problem||!evidence||!impact}>Write my project obituary →</button>
        <p className={styles.editorialNote}>Rule-based guidance, not a live audit. No email required. Answers stay in this page; existing analytics may record completion, not your selections.</p>
      </form>
      <div className={styles.obituaryOutput} ref={heading} tabIndex={-1} role="region" aria-label="Hypothetical project obituary">
        {result?<ObituaryCard result={result} onRequest={onRequest} onCopy={()=>void copyText(result.text,setStatus)}/>:<div className={styles.obituaryCard}><p className={styles.scenarioLabel}>YOUR SCENARIO</p><h3>Find the missing step before it becomes a failure.</h3><p>Complete the three questions to see a possible failure path, a measure to track and a boundary for your release.</p></div>}
        <p className={styles.copyStatus} role="status">{status}</p>
      </div>
    </div>
  </section>;
}
export function ToolPreview({ onRequest }: { onRequest: () => void }) {
  const [status,setStatus]=useState("");
  return <section className={styles.editorialSection} id="readiness-tool" aria-labelledby="readiness-tool-title">
    <div className={styles.toolPanel}>
      <div><p className={styles.scenarioLabel}>OPEN-SOURCE ENGINEERING PROOF</p><h2 id="readiness-tool-title">Run my tool before you pay me.</h2><p>Production AI Readiness is my open-source CLI for checking an AI repository for evidence of evaluations, cost controls and guardrails. It catches gaps in static repository evidence; the Pre-Mortem covers what needs engineering judgment.</p><div className={styles.inlineActions}><a href="https://github.com/uzairkhatri/production-ai-readiness" target="_blank" rel="noreferrer" className={styles.secondaryButton}>View on GitHub</a><a href="#request-audit" onClick={onRequest} data-source="audit_readiness_tool" className={styles.primaryButton}>Get the human review ($250)</a></div></div>
      <div className={styles.commandPanel}><p className={styles.scenarioLabel}>QUICK START / TRY IT ON THE BUILT-IN SAMPLE APP</p><pre><code>{CLI_COMMAND}</code></pre><button type="button" onClick={()=>void copyText(CLI_COMMAND,setStatus)} className={styles.secondaryButton}>Copy commands</button><p className={styles.copyStatus} role="status">{status}</p><p className={styles.editorialNote}>Static readiness signal, not a production-safety certification. To audit your own project, run <code>production-ai-readiness audit .</code> from that project’s directory.</p></div>
    </div>
  </section>;
}
