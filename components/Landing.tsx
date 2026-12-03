"use client";

import { useRef } from "react";
import Image from "next/image";
import { CV_URL, withBasePath } from "./siteLinks";
import styles from "./Landing.module.css";

const links = [
  ["AI", "/services/ai-systems/"],
  ["Agentic Systems", "/library/#diagnostic"],
  ["Architecture", "/services/saas-architecture/"],
  ["Engagements", "/#services"],
  ["Insights", "/insights/"],
] as const;

function Architecture() {
  return (
    <figure className={styles.architecture} data-studio-renderer="static" aria-label="Illustrative agentic system design">
      <picture>
        <source media="(max-width: 760px)" srcSet={withBasePath("/img/hero/approved-agentic-mobile.webp")} />
        {/* Native picture selects the approved composition for each screen, without client scripts. */}
        <img src={withBasePath("/img/hero/approved-agentic-desktop.webp")} alt="Agentic AI system: multi-agent orchestration, business logic and guardrails, tools and integrations, evaluation and monitoring. Transform manual work, slow decisions, disconnected data and higher cost into faster operations, lower cost, better decisions and measurable impact." width={701} height={825} fetchPriority="high" loading="eager" />
      </picture>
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
            <span>Uzair Khatri<small>AI Solutions Architect</small></span>
          </a>
          <div className={styles.desktopLinks}>
            {links.map(([label,href])=><a key={href} href={withBasePath(href)}>{label}</a>)}
            <a href={withBasePath("/#contact-card")} className={styles.navCta} data-source="hero_nav">Let&apos;s Talk ↗</a>
          </div>
          <details ref={menu} className={styles.mobileMenu} onKeyDown={e=>{if(e.key==="Escape"&&menu.current){menu.current.open=false;menu.current.querySelector("summary")?.focus();}}}>
            <summary aria-label="Navigation menu"><span aria-hidden="true">☰</span></summary>
            <div className={styles.menuPanel}>
              {links.map(([label,href])=><a key={href} href={withBasePath(href)} onClick={()=>{if(menu.current)menu.current.open=false;}}>{label}</a>)}
              <a href={withBasePath("/case-studies/")}>Work</a>
              <a href={withBasePath("/library/")}>Problem Library</a>
              <a href={withBasePath("/#about")}>About</a>
              <a href={CV_URL} data-source="hero_mobile_menu">CV (PDF)</a>
              <a href={withBasePath("/#contact-card")} onClick={()=>{if(menu.current)menu.current.open=false;}}>Discuss a Challenge &rarr;</a>
            </div>
          </details>
        </nav>
      </div>
      <section className={styles.heroSection} aria-label="Introduction">
        <div className={styles.heroGrid}>
          <div className={styles.mountain} aria-hidden="true" style={{backgroundImage: `url("${withBasePath("/img/hero/approved-mountain.webp")}")`}} />
          <div className={styles.contentColumn}>
            <p className={styles.eyebrow}>AI <span>/</span> AGENTIC SYSTEMS <span>/</span> ARCHITECTURE</p>
            <h1 className={styles.h1}>You see a problem.<em><span>I see a system</span><span> waiting to be designed.</span></em></h1>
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
          <div><strong>14+ Years</strong><span>Engineering &amp; architecture</span></div>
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
