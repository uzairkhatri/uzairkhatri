"use client";

import { useRef } from "react";
import Image from "next/image";
import { CV_URL, withBasePath } from "./siteLinks";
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
  {title:"14+ Years",detail:"Building production systems",icon:"calendar"},
  {title:"Fintech Ledgers",detail:"Cashback at sale-day scale",icon:"layers"},
  {title:"Insurance Workflows",detail:"Paper files to digital cases",icon:"people"},
  {title:"Multi-Agent AI",detail:"One agent fails, the rest keep running",icon:"bolt"},
  {title:"Open-Source Proof",detail:"Public AI readiness & RAG evaluation tools",icon:"chart"},
];
const journey:{title:string;detail:string;icon:IconName;href:string}[]=[
  {title:"1. Diagnose",detail:"You bring the business problem. I check whether AI is even the right answer.",icon:"spark",href:"/library/"},
  {title:"2. Pre-Mortem",detail:"I find where it will break: data, integrations, cost and security.",icon:"layers",href:"/audit/"},
  {title:"3. Build",detail:"I design and help ship the version that holds in production.",icon:"code",href:"/case-studies/"},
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
            <span className={styles.brandName}>Uzair Khatri<small>AI SOLUTIONS ARCHITECT</small></span>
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
            <p className={styles.eyebrow}>Don’t bring me a technology requirement. Bring me a business problem.</p>
            <h1 className={styles.h1}>Find out why your AI project will fail <em>before you pay for it.</em></h1>
            <p className={styles.mainDesc}>I’m Uzair Khatri. In 14+ years building fintech ledgers, insurance workflows and multi-agent AI platforms, I’ve learned that AI rarely fails at the model. It fails at the data, the integrations and the cost. I find those risks first, then help you build the version that holds.</p>
            <div className={styles.ctaGroup}>
              <a href={withBasePath("/audit/")} className={styles.btnPrimary} data-source="homepage_hero">Get a $250 Pre-Mortem <span aria-hidden="true">↗</span></a>
              <a href={withBasePath("/#contact-card")} className={styles.btnSecondary} data-source="hero_discovery_call">Book a free 30-minute call</a>
            </div>
            <ul className={styles.promises} aria-label="Approach">
              {["Fixed $250 price","48-hour turnaround","No source code needed"].map(t=><li key={t}><span aria-hidden="true">✓</span>{t}</li>)}
            </ul>
          </div>
          <figure className={styles.architecture} data-studio-renderer="static">
            {/* The original approved mockup's illustration, not a recreation. Text and CTAs outside it are real HTML. */}
            <img src={withBasePath("/img/hero/approved-gold-architecture.webp")} width={818} height={448} fetchPriority="high" loading="eager" alt="AI-driven solution architecture: business goals, architecture and execution connected to agentic systems, data and knowledge, application integrations and cloud scale; outcomes include measurable impact, AI governance and continuous evolution." />
            <a className={styles.artDetail} href={withBasePath("/img/hero/approved-gold-architecture.webp")} target="_blank" rel="noreferrer">View architecture illustration ↗</a>
          </figure>
        </div>
        <div className={styles.proofOuter}>
          <div className={styles.proofStrip} aria-label="Experience and areas of expertise">
            {proof.map(p=><div key={p.title}><LineIcon name={p.icon}/><div><strong>{p.title}</strong><span>{p.detail}</span></div></div>)}
          </div>
        </div>
      </section>
      <section id="about" className={styles.identity} aria-labelledby="about-heading">
        <div className={styles.aboutInner}>
          <figure className={styles.aboutPortrait}>
            <div className={styles.portraitBackdrop} aria-hidden="true"/>
            <Image src={withBasePath("/img/profile/hero-portrait.webp")} alt="Uzair Khatri" width={1200} height={1500} className={styles.portraitImg} sizes="(max-width: 760px) 300px, 480px"/>
            <figcaption>Uzair Khatri <span>AI Solutions Architect &amp; Technology Advisor</span></figcaption>
          </figure>
          <div className={styles.aboutContent}>
            <p className={styles.aboutKicker}>ABOUT ME</p>
            <h2 id="about-heading">Architecture you can’t build <em>is just a diagram.</em></h2>
            <p className={styles.aboutLead}>I started as an engineer and never stopped building. For 14+ years I’ve designed and shipped the systems behind fintech, insurance and marketplace products, and now production AI. When I review your plan, I review it as the person who would have to make it work.</p>
            <div className={styles.journey} aria-label="How I work">
              {journey.map(j=><article key={j.title}><LineIcon name={j.icon}/><div><h3>{j.title}</h3><p>{j.detail}</p><a href={withBasePath(j.href)}>{j.title==="1. Diagnose"?"Problem Library":j.title==="2. Pre-Mortem"?"How it works":"Selected work"} ↗</a></div></article>)}
            </div>
            <div className={styles.aboutActions}><a href={CV_URL} data-source="about_experience">View professional experience ↗</a><a href={withBasePath("/case-studies/")} data-source="about_case_studies">Explore selected work ↗</a></div>
          </div>
        </div>
      </section>
    </header>
  );
}
