"use client";
import { useState } from "react";
import styles from "./RagFlow.module.css";

const phases=[
  {title:"Query",tag:"01 / REQUEST",detail:"The API accepts a query. The local reference demonstrates the request path, not a production authentication boundary."},
  {title:"Retrieve",tag:"02 / EVIDENCE",detail:"Two lexical scoring signals: token overlap and cosine similarity over token-frequency vectors. No dense embeddings in this reference."},
  {title:"Rerank",tag:"03 / PRIORITY",detail:"Candidate retrieval and final ranking are separate interfaces so ranking changes can be tested independently."},
  {title:"Respond",tag:"04 / GENERATION",detail:"The default generator copies retrieved excerpts. It can abstain on zero evidence; an optional external provider is a different path."},
  {title:"Evaluate",tag:"05 / RELEASE GATE",detail:"Recall@5 and MRR are checked on authored synthetic fixtures. CI can fail when thresholds regress. These are not customer accuracy results."}
] as const;

export default function RagFlow(){
 const [active,setActive]=useState(1);
 return <figure className={styles.frame} aria-label="Explore the RAG reference architecture">
   <div className={styles.instrument}><span>FIG. 02 / RAG REFERENCE</span><span>ILLUSTRATED CONTROL FLOW</span></div>
   <div className={styles.graph} aria-hidden="true"><svg viewBox="0 0 420 170" fill="none">
     <path d="M32 62H105L166 35H254L315 62H388M32 62V119H388V62" stroke="#9aaeb0" strokeOpacity=".35" strokeDasharray="4 5"/>
     {[0,1,2,3,4].map((n)=>{const x=42+n*84;const y=n===2?46:76;return <g key={n}><path d={`M${x-28} ${y}l28 -16 28 16-28 16Z`} fill={active===n?"#c9a36d":"#33434b"} stroke="#e0bb80"/><path d={`M${x-28} ${y}l28 16 28 -16v14l-28 16-28 -16Z`} fill={active===n?"#7e5c35":"#1d272d"} stroke="#d4aa67" strokeOpacity=".6"/>{active===n&&<circle cx={x} cy={y} r="5" fill="#f7e4ba"/>}</g>})}
     <path className={styles.trace} d="M42 125H378" stroke="#e0bb80" strokeDasharray="4 6"/><circle cx={42+active*84} cy="125" r="5" fill="#e0bb80"/>
   </svg></div>
   <div className={styles.tabs} role="group" aria-label="RAG reference stages">{phases.map((p,i)=><button key={p.title} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{p.title}</button>)}</div>
   <figcaption className={styles.caption} aria-live="polite"><span>{phases[active].tag}</span><p>{phases[active].detail}</p></figcaption>
 </figure>
}
