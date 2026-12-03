"use client";

import { useRef } from "react";
import Image from "next/image";
import { CV_URL, withBasePath } from "./siteLinks";
import StudioObject from "./StudioObject";
import styles from "./Landing.module.css";

const links = [
  ["Services", "/#services"],
  ["Case studies", "/case-studies/"],
  ["Problem Library", "/library/"],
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
            <p className={styles.mainDesc}>AI, automation and software architecture that solve real business problems.</p>
            <div className={styles.ctaGroup}>
              <a href={withBasePath("/#contact-card")} data-source="homepage_hero" className={styles.btnPrimary}>Discuss your problem</a>
              <a href={withBasePath("/library/#diagnostic")} className={styles.btnSecondary} data-source="hero_decision_desk">Explore the Decision Desk <span aria-hidden="true">&rarr;</span></a>
            </div>
            <div id="about" className={styles.identity}>
              <Image src={withBasePath("/img/profile/hero-portrait.webp")} alt="Uzair Khatri" width={1200} height={1500} className={styles.portraitImg} sizes="64px"/>
              <div><strong>Uzair Khatri</strong><p>14+ years in engineering &amp; architecture.</p></div>
            </div>
          </div>
          <StudioObject/>
        </div>
      </section>
    </header>
  );
}
