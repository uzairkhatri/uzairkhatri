"use client";

import { useRef } from "react";
import Image from "next/image";
import { BOOKING_URL, CV_URL, withBasePath } from "./siteLinks";
import styles from "./Landing.module.css";

const links = [
  ["Home", "/"], ["About", "/#about"], ["Solutions", "/#services"],
  ["Work", "/#work"], ["Insights", "/insights/"], ["Engagement", "/audit/"],
] as const;

const icons = {
  calendar:"M5 3v4m14-4v4M3 9h18M5 5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  layers:"m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  people:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-7a4 4 0 0 1 0 7m5 10v-2a4 4 0 0 0-4-4",
  bolt:"m13 2-9 12h7l-1 8 10-12h-8l1-8Z",
  chart:"M3 21h19M5 17v-5h3v5M11 17V8h3v9M17 17V3h3v14",
  code:"m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  spark:"M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z",
} as const;
type IconName = keyof typeof icons;
function LineIcon({name}:{name:IconName}){
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>;
}
const proof:{title:string;detail:string;icon:IconName}[] = [
  {title:"AI Systems & Agents",detail:"From idea to production",icon:"layers"},
  {title:"Architecture & Scalability",detail:"Reliable, secure and cost-aware design",icon:"code"},
  {title:"Production Readiness",detail:"Evaluation, guardrails, observability",icon:"bolt"},
  {title:"Strategic Technical Advisory",detail:"Roadmap, trade-offs and execution",icon:"chart"},
];
const journey:{title:string;detail:string;icon:IconName}[]=[
  {title:"1. Diagnose",detail:"You bring the business problem. I check whether AI is even the right answer.",icon:"spark"},
  {title:"2. Pre-Mortem",detail:"I assess one agreed risk and prioritize practical fixes.",icon:"layers"},
  {title:"3. Build",detail:"I design and help ship the version that holds in production.",icon:"code"},
];

export default function Landing(){
  const menu=useRef<HTMLDetailsElement>(null);
  const closeMenu=()=>{if(menu.current)menu.current.open=false;};
  return (
    <header className={styles.heroHeaderWrap} role="banner">
      <div className={styles.navOuter}>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href={withBasePath("/")} className={styles.navBrand} aria-label="Uzair Khatri home">
            <span className={styles.mark} aria-hidden="true">UK</span>
            <Image src={withBasePath("/img/profile/hero-portrait-320.webp")} alt="" width={40} height={40} className={styles.mobileAvatar} />
            <span className={styles.brandName}>Uzair Khatri<small>AI Solutions Architect</small></span>
          </a>
          <div className={styles.desktopLinks}>
            {links.map(([label,href],i)=><a key={href} href={withBasePath(href)} aria-current={i===0?"page":undefined}>{label}</a>)}
            <a href={withBasePath("/#contact-card")} className={styles.navCta} data-source="hero_nav">Start a Conversation ↗</a>
          </div>
          <details ref={menu} className={styles.mobileMenu} onKeyDown={e=>{if(e.key==="Escape"){closeMenu();menu.current?.querySelector("summary")?.focus();}}}>
            <summary aria-label="Navigation menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary>
            <div className={styles.menuPanel}>
              {links.map(([label,href])=><a key={href} href={withBasePath(href)} onClick={closeMenu}>{label}</a>)}
              <a href={withBasePath("/library/")} onClick={closeMenu}>Problem Library</a>
              <a href={CV_URL} data-source="hero_mobile_menu">CV (PDF)</a>
              <a href={withBasePath("/#contact-card")} onClick={closeMenu}>Start a Conversation ↗</a>
            </div>
          </details>
        </nav>
      </div>
      <section className={styles.heroSection} aria-label="Introduction">
        <div className={styles.heroGrid}>
          <div className={styles.contentColumn}>
            <h1 className={styles.h1}>Bring me the business problem. <em>Not the technology requirement.</em></h1>
            <p className={styles.mainDesc}>I find what will break in your AI or software before you build it, then help you build the version that lasts.</p>
            <div className={styles.ctaGroup}>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={styles.btnPrimary} data-booking-direct data-source="homepage_hero">Discuss your business problem <span aria-hidden="true">↗</span></a>
              <a href={withBasePath("/audit/")} className={styles.btnSecondary} data-source="hero_premortem">$250 Pre-Mortem</a>
            </div>
          </div>
          <div className={styles.heroVisual} data-studio-renderer="portrait-proof">
            <div className={styles.heroPortrait}>
              <Image src={withBasePath("/img/profile/hero-portrait.webp")} alt="Uzair Khatri" width={1200} height={1500} priority className={styles.heroPortraitImage} sizes="(max-width: 1000px) 1px, 42vw" />
            </div>
            <article className={styles.caseProof} aria-labelledby="hero-proof-title">
              <p id="hero-proof-title" className={styles.caseProofKicker}>Architecture in practice</p>
              <div className={styles.riskBlock}>
                <span className={styles.riskLabel}>Problem</span>
                <p>Two customers could book the same seat 50ms apart.</p>
              </div>
              <div className={styles.defenseBlock}>
                <span className={styles.defenseLabel}>Architecture decision</span>
                <p>45-second reservation hold with a database row-lock fallback.</p>
              </div>
              <a href={withBasePath("/work/classflow/")} data-source="hero_case_study" className={styles.proofLink}>ClassFlow · Read the case study ↗</a>
            </article>
          </div>
        </div>
        <div className={styles.proofOuter}>
          <div className={styles.proofStrip} aria-label="Experience and areas of expertise">
            {proof.map(p=><div key={p.title}><LineIcon name={p.icon}/><div><strong>{p.title}</strong><span>{p.detail}</span></div></div>)}
          </div>
        </div>
        <div className={styles.heroMetaLine}><span>Based in Karachi · working remotely</span><span><strong>14+</strong> years of production engineering</span></div>
      </section>
      <section id="about" className={styles.identity} aria-labelledby="about-heading">
        <div className={styles.aboutInner}>
          <figure className={styles.aboutArchitecture}>
            <img src={withBasePath("/img/hero/approved-gold-architecture.webp")} srcSet={`${withBasePath("/img/hero/approved-gold-architecture-480.webp")} 480w, ${withBasePath("/img/hero/approved-gold-architecture.webp")} 818w`} sizes="(max-width: 640px) 88vw, 38vw" width={818} height={448} loading="lazy" alt="AI-driven solution architecture connecting business goals, system design, and execution to agentic systems, retrieval, integrations and cloud scale." />
            <figcaption><a href={withBasePath("/img/hero/approved-gold-architecture.webp")} target="_blank" rel="noreferrer">View architecture illustration ↗</a></figcaption>
          </figure>
          <div className={styles.aboutContent}>
            <p className={styles.aboutKicker}>ABOUT ME</p>
            <h2 id="about-heading">Architecture you can’t build <em>is just a diagram.</em></h2>
            <p className={styles.aboutLead}>I started as an engineer and never stopped building. For 14+ years I’ve designed and shipped the systems behind fintech, insurance and marketplace products, and now production AI. When I review your plan, I review it as the person who would have to make it work.</p>
            <div className={styles.journey} aria-label="How I work">
              {journey.map(j=><article key={j.title}><LineIcon name={j.icon}/><div><h3>{j.title}</h3><p>{j.detail}</p></div></article>)}
            </div>
            <div className={styles.aboutActions}><a href={withBasePath("/case-studies/")} data-source="about_case_studies">Explore selected work ↗</a></div>
          </div>
        </div>
      </section>
    </header>
  );
}
