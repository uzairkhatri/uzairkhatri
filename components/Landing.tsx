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
  {title:"14+ Years",detail:"Engineering & architecture",icon:"calendar"},
  {title:"Distributed Systems",detail:"Backend, cloud & integrations",icon:"layers"},
  {title:"Fintech Platforms",detail:"Concurrency & reliable data",icon:"people"},
  {title:"Agentic AI",detail:"Orchestration & evaluation",icon:"bolt"},
  {title:"Real Business Impact",detail:"Efficiency, cost & scale",icon:"chart"},
];
const journey:{title:string;detail:string;icon:IconName;href:string}[]=[
  {title:"Build",detail:"Software engineering, integrations & platforms",icon:"code",href:"/case-studies/"},
  {title:"Scale",detail:"Solution architecture, distributed & cloud systems",icon:"layers",href:"/work/savyour/"},
  {title:"Intelligence",detail:"Agentic AI, RAG, governance & adoption",icon:"spark",href:"/work/production-rag/"},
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
            <span className={styles.brandName}>Uzair Khatri<small>AI SOLUTIONS ARCHITECT <b> | </b> TECHNOLOGY ADVISOR</small></span>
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
            <p className={styles.eyebrow}>AI <span>×</span> ARCHITECTURE <span>×</span> MODERNIZATION <span>×</span> BUSINESS GROWTH</p>
            <h1 className={styles.h1}>Turn Business Challenges <em>into Scalable AI Systems.</em></h1>
            <p className={styles.mainDesc}>I help organizations design, build and scale AI-powered systems, modernize platforms and unlock measurable business outcomes — with a focus on real impact, not experimentation.</p>
            <div className={styles.ctaGroup}>
              <a href={withBasePath("/#contact-card")} className={styles.btnPrimary} data-source="homepage_hero">Discuss Your Challenge <span aria-hidden="true">↗</span></a>
              <a href={withBasePath("/case-studies/")} className={styles.btnSecondary} data-source="hero_case_studies"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="m10 7 7 5-7 5Z" fill="currentColor"/></svg>See Real Impact</a>
            </div>
            <ul className={styles.promises} aria-label="Approach">
              {["Strategy to Implementation","Production-Ready AI","Measurable Results"].map(t=><li key={t}><span aria-hidden="true">✓</span>{t}</li>)}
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
            <h2 id="about-heading">From Engineering to <em>AI Architecture.</em></h2>
            <p className={styles.aboutLead}>A hands-on builder turned architect and advisor, with 14+ years of experience turning complex business problems into practical software and AI systems.</p>
            <div className={styles.journey} aria-label="Professional journey">
              {journey.map(j=><article key={j.title}><LineIcon name={j.icon}/><div><h3>{j.title}</h3><p>{j.detail}</p><a href={withBasePath(j.href)}>{j.title==="Intelligence"?"RAG reference":"View experience"} ↗</a></div></article>)}
            </div>
            <div className={styles.aboutActions}><a href={CV_URL} data-source="about_experience">View professional experience ↗</a><a href={withBasePath("/case-studies/")} data-source="about_case_studies">Explore selected work ↗</a></div>
          </div>
        </div>
      </section>
    </header>
  );
}
