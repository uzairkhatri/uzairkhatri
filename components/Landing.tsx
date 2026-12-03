"use client";

import { useRef } from "react";
import Image from "next/image";
import { CV_URL, withBasePath } from "./siteLinks";
import ArchitectureSculpture from "./ArchitectureSculpture";
import styles from "./Landing.module.css";

const links = [
  ["Services", "/#services"],
  ["Case studies", "/case-studies/"],
  ["Problem Library", "/library/"],
  ["Insights", "/insights/"],
  ["About", "/#about"],
] as const;

export default function Landing() {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <header className={styles.heroHeaderWrap} role="banner">
      <div className={styles.navOuter}>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href={withBasePath("/")} className={styles.navBrand} aria-label="Uzair Khatri home">
            <svg width="34" height="28" viewBox="0 0 44 34" fill="none" aria-hidden="true"><path d="M3 4V19C3 25 8 30 14 30S25 25 25 19V4M7.5 4V18.5C7.5 22 10.4 25 14 25S20.5 22 20.5 18.5V4M29 4V30M33 4V30M41 4L33 16.5L41.5 30M37 4L29.5 15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span>UZAIR KHATRI<small>ARCHITECTURE &amp; ADVISORY</small></span>
          </a>
          <div className={styles.desktopLinks}>
            {links.map(([label,href])=><a key={href} href={withBasePath(href)}>{label}</a>)}
            <a href={withBasePath("/#contact-card")} className={styles.navCta} data-source="hero_nav">Discuss a problem &rarr;</a>
          </div>
          <details ref={menu} className={styles.mobileMenu} onKeyDown={e=>{if(e.key==="Escape" && menu.current){menu.current.open=false;menu.current.querySelector("summary")?.focus();}}}>
            <summary aria-label="Navigation menu">Menu <span aria-hidden="true">+</span></summary>
            <div className={styles.menuPanel}>
              {links.map(([label,href])=><a key={href} href={withBasePath(href)} onClick={()=>{if(menu.current)menu.current.open=false;}}>{label}</a>)}
              <a href={CV_URL} data-source="hero_mobile_menu">CV (PDF)</a>
              <a href={withBasePath("/#contact-card")} onClick={()=>{if(menu.current)menu.current.open=false;}}>Discuss a problem &rarr;</a>
            </div>
          </details>
        </nav>
      </div>
      <section className={styles.heroSection} aria-label="Introduction">
        <div className={styles.heroGrid}>
          <div className={styles.contentColumn}>
            <p className={styles.eyebrow}><span/> AI SOLUTIONS ARCHITECT &amp; TECHNOLOGY ADVISOR</p>
            <h1 className={styles.h1}>Bring me a <span>business problem.</span></h1>
            <p className={styles.mainDesc}>I help founders and technology leaders cut operational friction, make AI reliable, and build systems that can handle growth. We start with the problem, not a technology requirement.</p>
            <div className={styles.ctaGroup}>
              <a href={withBasePath("/library/#diagnostic")} className={styles.btnPrimary} data-source="hero_decision_desk">Find your next move <span aria-hidden="true">&rarr;</span></a>
              <a href={withBasePath("/#contact-card")} data-source="homepage_hero" className={styles.btnSecondary}>Discuss your problem</a>
            </div>
            <div className={styles.identity}>
              <Image src={withBasePath("/img/profile/hero-portrait.webp")} alt="Uzair Khatri" width={1200} height={1500} className={styles.portraitImg} sizes="96px"/>
              <div><strong>Uzair Khatri</strong><p>14+ years across software engineering, AI systems and distributed architecture.</p><a href={withBasePath("/case-studies/")}>Explore selected work &rarr;</a> <span aria-hidden="true">/</span> <a href={CV_URL} data-source="hero_identity">CV</a></div>
            </div>
          </div>
          <ArchitectureSculpture/>
        </div>
        <div className={styles.outcomeStrip} aria-label="Business outcomes">
          <a href={withBasePath("/library/reduce-operational-costs/")}><span>01 / EFFICIENCY</span><strong>Remove operational drag.</strong><span aria-hidden="true">&rarr;</span></a>
          <a href={withBasePath("/library/evaluating-ai-prototype-production-readiness/")}><span>02 / RELIABILITY</span><strong>Make AI work beyond the demo.</strong><span aria-hidden="true">&rarr;</span></a>
          <a href={withBasePath("/library/growth-outpaces-software/")}><span>03 / GROWTH</span><strong>Build for the next stage.</strong><span aria-hidden="true">&rarr;</span></a>
        </div>
      </section>
    </header>
  );
}
