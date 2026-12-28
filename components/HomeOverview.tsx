"use client";

import { useState } from "react";
import { BOOKING_URL, withBasePath } from "./siteLinks";
import styles from "./HomeOverview.module.css";

const services = [
  {title:"Know what will break.",desc:"Independent architecture review before you commit budget—spot data boundaries, cost leaks, and failure modes early.",href:"/audit/",n:"01"},
  {title:"AI demo that can’t go live?",desc:"Agents, RAG and evaluation taken from pilot to production, as I did for Wellows in 11 weeks.",href:"/services/ai-systems/",n:"02"},
  {title:"Payments failing at peak?",desc:"Fix duplicate payments, race conditions and cost leaks in what you already run, as I did at Savyour.",href:"/services/saas-architecture/",n:"03"},
];
const work = [
  {title:"Savyour",cat:"distributed",risk:"Retried webhooks could pay the same wallet twice on sale day",detail:"Cashback ledger designed to protect against duplicate credits",href:"/work/savyour/"},
  {title:"Enterprise workflows",cat:"distributed",risk:"Paper handoffs stalled insurance approval chains",detail:"Approval work moved into digital workflows",href:"/work/efu-life/"},
  {title:"Wellows",cat:"ai",risk:"Analysts pasting prompts into chatbots by hand, every week",detail:"Tracks brand citations in AI answers",href:"/work/wellows/"},
  {title:"ClassFlow",cat:"distributed",risk:"Hours of manual tutor dispatch and spreadsheet payouts",detail:"Scheduling & payout pipeline automated",href:"/work/classflow/"},
  {title:"Production RAG",cat:"ai",risk:"No reliable way to tell when answers get worse",detail:"Public RAG reference with evaluation gates in CI",href:"/work/production-rag/"},
  {title:"Production AI Readiness",cat:"ai",risk:"AI shipped without evals, cost limits or guardrails",detail:"Public CLI reference on GitHub: static checks for evals, cost controls & guardrails",href:"https://github.com/uzairkhatri/production-ai-readiness"},
];
const ladder = [
  {price:"Free",name:"30-minute call",desc:"Talk through the problem and leave with a clear next step.",href:BOOKING_URL,external:true},
  {price:"$250",name:"Pre-Mortem",desc:"One agreed problem. 3–5 pages of prioritized findings and a walkthrough.",href:"/audit/",external:false},
  {price:"Custom quote",name:"Planned two-week audit",desc:"Diagnostic for agreed risks: data boundaries, cost, resilience and evaluation.",href:"/services/ai-audit/",external:false},
  {price:"Custom",name:"Build with me",desc:"Implementation sprints or ongoing architecture advisory.",href:"/#contact-card",external:false},
];

export default function HomeOverview(){
  const [filter, setFilter] = useState<"all" | "ai" | "distributed">("all");
  const visibleWork = filter === "all" ? work : work.filter((w) => w.cat === filter);

  return <div className={styles.boneBand}>
    <div className={styles.wrap}>
      <section id="services" className={styles.services} aria-labelledby="services-heading">
        <span id="capabilities" aria-hidden="true"/><span id="start" aria-hidden="true"/>
        <h2 id="services-heading">What I can help you solve.</h2>
        <div className={styles.servicesGrid}>
          {services.map(s=><a key={s.href} className={styles.service} href={withBasePath(s.href)}>
            <span className={styles.index}>{s.n}</span>
            <h3>{s.title}</h3><p>{s.desc}</p><span className={styles.arrow} aria-hidden="true">↗</span>
          </a>)}
        </div>
        <div className={styles.ladderWrap} aria-labelledby="ladder-heading">
          <h3 id="ladder-heading" className={styles.ladderHeading}>How working together starts. <em>Small, then bigger.</em></h3>
          <ol className={styles.ladder}>
            {ladder.map((l,i)=><li key={l.name}>
              <a href={l.external?l.href:withBasePath(l.href)} {...(l.external?{target:"_blank",rel:"noreferrer"}:{})} data-booking-direct={l.external && l.href===BOOKING_URL ? true : undefined} data-source="home_ladder" className={styles.step}>
                <span className={styles.stepNo}>{`Step ${i+1}`}</span>
                <strong className={styles.stepPrice}>{l.price}</strong>
                <span className={styles.stepName}>{l.name}</span>
                <span className={styles.stepDesc}>{l.desc}</span>
              </a>
            </li>)}
          </ol>
        </div>
      </section>
      <section id="work" className={styles.work} aria-labelledby="selected-work-heading">
        <span id="experience" aria-hidden="true"/>
        <div className={styles.workHeader}>
          <h2 id="selected-work-heading">Systems I’ve built.</h2>
          <div className={styles.workControls}>
            <div className={styles.filterGroup} role="group" aria-label="Filter systems">
              <button type="button" className={`${styles.filterBtn} ${filter==="all"?styles.filterActive:""}`} onClick={()=>setFilter("all")}>All</button>
              <button type="button" className={`${styles.filterBtn} ${filter==="ai"?styles.filterActive:""}`} onClick={()=>setFilter("ai")}>Production AI</button>
              <button type="button" className={`${styles.filterBtn} ${filter==="distributed"?styles.filterActive:""}`} onClick={()=>setFilter("distributed")}>Distributed</button>
            </div>
            <a href={withBasePath("/case-studies/")}>All case studies &rarr;</a>
          </div>
        </div>
        <div className={styles.workGrid}>{visibleWork.map((w,idx)=>{
          const isExt = w.href.startsWith("http");
          return <a key={w.href} href={isExt?w.href:withBasePath(w.href)} {...(isExt?{target:"_blank",rel:"noreferrer"}:{})} data-source="selected-work">
            <span className={styles.workNum}>{String(idx+1).padStart(2,"0")}</span>
            <strong>{w.title}</strong>
            <em className={styles.risk}><b>Risk</b>{w.risk}</em>
            <span className={styles.fixLine}><b>Fix</b>{w.detail}</span>
            <i aria-hidden="true">↗</i>
          </a>;
        })}</div>
      </section>
    </div>
  </div>;
}
