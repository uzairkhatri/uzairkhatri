"use client";

import { useRef } from "react";
import Image from "next/image";
import { CV_URL, withBasePath } from "./siteLinks";
import styles from "./Landing.module.css";

const links = [
  ["Work", "/case-studies/"],
  ["Services", "/#services"],
  ["Approach", "/library/#diagnostic"],
  ["Insights", "/insights/"],
  ["About", "/#about"],
] as const;

const problem = ["Manual work", "Slow decisions", "Disconnected data", "Higher cost"];
const outcome = ["Faster operations", "Lower cost", "Better decisions", "Measurable impact"];
const layers = ["Multi-agent orchestration", "Business logic & guardrails", "Tools & integrations", "Evaluation & monitoring"];

function Architecture() {
  return (
    <figure className={styles.architecture} aria-label="Business challenges transformed into outcomes through governed AI architecture" data-studio-renderer="static">
      <svg className={styles.connections} viewBox="0 0 660 520" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="intelligence-in"><stop stopColor="#a59d92" stopOpacity=".18"/><stop offset="1" stopColor="#9ec9ff"/></linearGradient>
          <linearGradient id="intelligence-out"><stop stopColor="#b3d7ff"/><stop offset="1" stopColor="#4a86c7" stopOpacity=".3"/></linearGradient>
        </defs>
        {[0,1,2,3,4,5,6,7].map(i=><g key={i}>
          <path d={`M 151 ${173+i*22} C 210 ${173+i*22}, 232 ${258+i*2}, 269 266`} stroke="url(#intelligence-in)" fill="none" strokeWidth=".9"/>
          <path d={`M 391 266 C 438 ${262+i*2}, 454 ${173+i*22}, 509 ${173+i*22}`} stroke="url(#intelligence-out)" fill="none" strokeWidth=".9"/>
        </g>)}
        <circle cx="269" cy="266" r="3.5" fill="#c0ddff"/><circle cx="391" cy="266" r="3.5" fill="#c0ddff"/>
      </svg>
      <div className={styles.problemPanel}>
        <h2>Business<br/>problem</h2>
        <ul>{problem.map((p,i)=><li key={p}><span aria-hidden="true">{["◫","◷","⌘","△"][i]}</span>{p}</li>)}</ul>
      </div>
      <div className={styles.stack}>
        <div className={styles.stackTop}>
          <svg viewBox="0 0 40 32" width="36" height="30" fill="none" aria-hidden="true"><path d="M20 6 6 26H34Z" stroke="currentColor" strokeWidth="1.5"/><g fill="#12233c" stroke="currentColor" strokeWidth="1.5"><circle cx="20" cy="6" r="4"/><circle cx="6" cy="26" r="4"/><circle cx="34" cy="26" r="4"/></g></svg>
          <strong>Agentic AI System</strong>
        </div>
        <div className={styles.layers}>{layers.map((l,i)=><div key={l} className={styles.layer}><span aria-hidden="true">{["◇","⛨","⌘","▥"][i]}</span><span>{l}</span></div>)}</div>
        <div className={styles.stackBase} aria-hidden="true"/>
      </div>
      <div className={styles.outcomePanel}>
        <h2>Business<br/>outcome</h2>
        <ul>{outcome.map((p,i)=><li key={p}><span aria-hidden="true">{["↗","◫","◎","▥"][i]}</span>{p}</li>)}</ul>
      </div>
      <figcaption className="sr-only">Illustrative design approach: identify the problem, orchestrate agents with business rules, integrate tools, and evaluate outcomes.</figcaption>
    </figure>
  );
}

export default function Landing() {
  const menu=useRef<HTMLDetailsElement>(null);
  return (
    <header className={styles.heroHeaderWrap} role="banner">
      <div className={styles.navOuter}>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href={withBasePath("/")} className={styles.navBrand} aria-label="Uzair Khatri home">
            <svg width="54" height="42" viewBox="0 0 54 42" fill="none" aria-hidden="true">
              <path d="M4 5H12V24C12 31 15 34 20 34C25 34 28 30 28 24V5H36V25C36 36 29 40 20 40C10 40 4 35 4 25Z" fill="#f2f6fa"/>
              <path d="M31 5H39V18L51 5H54L39 22 54 39H44L31 24Z" fill="#f2f6fa"/>
              <path d="M20 28 44 5H54L24 34Z" fill="#87b6ff"/>
            </svg>
            <span>Uzair Khatri<small>AI Solutions Architect &amp; Technology Advisor</small></span>
          </a>
          <div className={styles.desktopLinks}>
            {links.map(([label,href])=><a key={href} href={withBasePath(href)}>{label}</a>)}
            <a href={withBasePath("/#contact-card")} className={styles.navCta} data-source="hero_nav">Discuss a Challenge &rarr;</a>
          </div>
          <details ref={menu} className={styles.mobileMenu} onKeyDown={e=>{if(e.key==="Escape"&&menu.current){menu.current.open=false;menu.current.querySelector("summary")?.focus();}}}>
            <summary aria-label="Navigation menu"><span aria-hidden="true">☰</span></summary>
            <div className={styles.menuPanel}>
              {links.map(([label,href])=><a key={href} href={withBasePath(href)} onClick={()=>{if(menu.current)menu.current.open=false;}}>{label}</a>)}
              <a href={withBasePath("/library/")}>Problem Library</a>
              <a href={CV_URL} data-source="hero_mobile_menu">CV (PDF)</a>
              <a href={withBasePath("/#contact-card")} onClick={()=>{if(menu.current)menu.current.open=false;}}>Discuss a Challenge &rarr;</a>
            </div>
          </details>
        </nav>
      </div>
      <section className={styles.heroSection} aria-label="Introduction">
        <div className={styles.mountain} aria-hidden="true" style={{backgroundImage: `url("${withBasePath("/img/hero/approved-mountain.svg")}")`}} />
        <div className={styles.heroGrid}>
          <div className={styles.contentColumn}>
            <p className={styles.eyebrow}>AI <span>/</span> AGENTIC SYSTEMS <span>/</span> ARCHITECTURE</p>
            <h1 className={styles.h1}>You see a problem.<em>I see a system waiting to be designed.</em></h1>
            <span className={styles.blueRule} aria-hidden="true"/>
            <p className={styles.mainDesc}>I turn complex business challenges into intelligent, governed AI systems — from idea and architecture to production and scale.</p>
            <div className={styles.ctaGroup}>
              <a href={withBasePath("/#contact-card")} data-source="homepage_hero" className={styles.btnPrimary}>Discuss Your Challenge <span aria-hidden="true">↗</span></a>
              <a href={withBasePath("/library/#diagnostic")} className={styles.btnSecondary} data-source="hero_decision_desk"><span aria-hidden="true">▷</span> See How I Work</a>
            </div>
          </div>
          <Architecture />
        </div>
        <div className={styles.proofStrip} aria-label="Experience and areas of expertise">
          <div><strong>14+ years</strong><span>Engineering &amp; architecture</span></div>
          <div><strong>Production AI</strong><span>Agents, RAG &amp; orchestration</span></div>
          <div><strong>Scalable systems</strong><span>Cloud, data &amp; integrations</span></div>
        </div>
      </section>
      <section id="about" className={styles.identity} aria-label="About Uzair Khatri">
        <Image src={withBasePath("/img/profile/hero-portrait.webp")} alt="Uzair Khatri" width={1200} height={1500} className={styles.portraitImg} sizes="(max-width: 640px) 90px, 126px"/>
        <div><strong>Uzair Khatri</strong><p>AI Solutions Architect &amp; Technology Advisor. I bridge business problems and engineering decisions, with a focus on practical, reliable systems.</p><a href={CV_URL}>View experience ↗</a></div>
      </section>
    </header>
  );
}
