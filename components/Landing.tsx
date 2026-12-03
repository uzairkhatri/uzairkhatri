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

function Architecture() {
  return (
    <figure className={styles.architecture} data-studio-renderer="static">
      <picture>
        <source media="(max-width: 1000px)" srcSet={withBasePath("/img/hero/first-composition-mobile.webp")} />
        <img src={withBasePath("/img/hero/first-composition-desktop.webp")} alt="Illustrative flow from business problems through multi-agent orchestration, business logic and guardrails, tools and integrations, evaluation and monitoring, to business outcomes." fetchPriority="high" loading="eager" />
      </picture>
    </figure>
  );
}

const proof = [
  {title:"14+ Years",detail:"Engineering & architecture",path:"M5 3v4m14-4v4M3 9h18M5 5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 13h2m3 0h2m3 0h1M7 17h2m3 0h2m3 0h1"},
  {title:"Production AI",detail:"Agents & orchestration",path:"m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5"},
  {title:"Scalable systems",detail:"Cloud, data & integrations",path:"M12 6v6m-7 5 7-5 7 5M12 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM5 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm14 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"},
  {title:"Business impact",detail:"Efficiency · cost · scale",path:"m2 18 7-7 4 4 9-11m-7 0h7v7"},
] as const;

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
            <a href={withBasePath("/#contact-card")} className={styles.navCta} data-source="hero_nav">Discuss a Challenge ↗</a>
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
        <div className={styles.heroGrid}>
          <div className={styles.contentColumn}>
            <p className={styles.eyebrow}>AI <span>/</span> AGENTIC SYSTEMS <span>/</span> ARCHITECTURE <span>/</span> EXECUTION</p>
            <h1 className={styles.h1}>You see a problem.<em><span>I see a system</span><span> waiting to be designed.</span></em></h1>
            <p className={styles.mainDesc}>I turn complex business challenges into intelligent, governed AI systems — from idea and architecture to production and scale.</p>
            <div className={styles.ctaGroup}>
              <a href={withBasePath("/#contact-card")} data-source="homepage_hero" className={styles.btnPrimary}>Discuss Your Challenge <span aria-hidden="true">↗</span></a>
              <a href={withBasePath("/library/#diagnostic")} className={styles.btnSecondary} data-source="hero_decision_desk"><span aria-hidden="true">▷</span> See How I Work</a>
            </div>
          </div>
          <Architecture />
        </div>
        <div className={styles.proofStrip} aria-label="Experience and areas of expertise">
          {proof.map(p=><div key={p.title}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.path}/></svg><div><strong>{p.title}</strong><span>{p.detail}</span></div></div>)}
        </div>
      </section>
      <section id="about" className={styles.identity} aria-labelledby="about-heading">
        <div className={styles.aboutInner}>
          <figure className={styles.aboutPortrait}>
            <Image src={withBasePath("/img/profile/hero-portrait.webp")} alt="Uzair Khatri" width={1200} height={1500} className={styles.portraitImg} sizes="(max-width: 760px) 260px, (max-width: 1100px) 300px, 380px"/>
            <figcaption><div><strong>Uzair Khatri</strong><span>AI Solutions Architect &amp; Technology Advisor</span></div><a href={CV_URL} data-source="about_portrait_cv" aria-label="View CV">CV ↗</a></figcaption>
          </figure>
          <div className={styles.aboutContent}>
            <p className={styles.aboutKicker}>01 / PERSPECTIVE</p>
            <h2 id="about-heading">The business decision comes first.<br/><em>The architecture follows.</em></h2>
            <p className={styles.aboutLead}>I bring 14+ years of hands-on engineering and architecture experience to decisions about what to build, what to change and what to leave alone.</p>
            <p className={styles.aboutBody}>From commerce integrations to distributed fintech platforms and agentic AI, my work has moved from building individual systems to designing how entire systems fit together. I consider the operating model, technical constraints and cost of failure before choosing an implementation.</p>
            <div className={styles.aboutActions}>
              <a href={withBasePath("/case-studies/")} data-source="about_case_studies">Explore selected work <span aria-hidden="true">↗</span></a>
              <a href={CV_URL} data-source="about_experience">View professional experience <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className={styles.journey} aria-label="Professional journey">
            <article><span>01 / ENGINEERING</span><h3>Commerce &amp; integrations</h3><p>Built backend services, integrated business platforms and connected operational workflows.</p></article>
            <article><span>02 / ARCHITECTURE</span><h3>Distributed platforms</h3><p>Designed for concurrency, data consistency, reliability and scale.</p><a href={withBasePath("/work/savyour/")} data-source="about_savyour">Fintech case study ↗</a></article>
            <article><span>03 / INTELLIGENCE</span><h3>Agentic AI systems</h3><p>Designing orchestration, retrieval, evaluation and execution boundaries.</p><a href={withBasePath("/work/production-rag/")} data-source="about_rag">Public RAG reference ↗</a></article>
          </div>
        </div>
      </section>
    </header>
  );
}
