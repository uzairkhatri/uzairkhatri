"use client";

import { useRef } from "react";
import Image from "next/image";
import { BOOKING_URL, CV_URL, withBasePath } from "./siteLinks";
import styles from "./Landing.module.css";

const links = [["Home","/"],["About","/about/"],["Work","/case-studies/"],["Services","/#services"],["Insights","/insights/"]] as const;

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
  {title:"Strategy & Architecture",detail:"From problem to scalable solution",icon:"layers"},
  {title:"AI & Automation",detail:"Agentic workflows that deliver",icon:"bolt"},
  {title:"Systems & Integration",detail:"Fit for your business, not generic",icon:"layers"},
  {title:"Measurable Outcomes",detail:"Clarity, control, and business impact",icon:"chart"},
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
            <span className={styles.brandName}>Uzair Khatri<small>AI SOLUTIONS ARCHITECT &amp; TECHNOLOGY ADVISOR</small></span>
          </a>
          <div className={styles.desktopLinks}>
            {links.map(([label,href])=><a key={href} href={withBasePath(href)} aria-current={href === "/" ? "page" : undefined}>{label}</a>)}
            
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={styles.navCta} data-booking-direct data-source="hero_nav">Book a free call ↗</a>
          </div>
          <details ref={menu} className={styles.mobileMenu} onKeyDown={e=>{if(e.key==="Escape"){closeMenu();menu.current?.querySelector("summary")?.focus();}}}>
            <summary aria-label="Navigation menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg></summary>
            <div className={styles.menuPanel}>
              {links.map(([label,href])=><a key={href} href={withBasePath(href)} onClick={closeMenu}>{label}</a>)}
              <a href={CV_URL} data-source="hero_mobile_menu" onClick={closeMenu}>CV</a>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" data-booking-direct data-source="hero_mobile_menu" onClick={closeMenu}>Book a free call ↗</a>
            </div>
          </details>
        </nav>
      </div>
      <section className={styles.heroSection} aria-label="Introduction">
        <div className={styles.heroGrid}>
          <div className={styles.contentColumn}>
            <p className={styles.eyebrow}>BRING ME A BUSINESS PROBLEM.</p>
            <h1 className={styles.h1}>AI that holds up <em>with real customers.</em></h1>
            <p className={styles.roleLine} data-role-line="">14+ years <span aria-hidden="true">·</span> Wellows <span aria-hidden="true">·</span> Savyour</p>
            <p className={styles.mainDesc}>I’ve owned the architecture of systems serving 1M+ customers and taken AI platforms from prototype to production, starting as Savyour’s second engineer. I help CTOs and founders decide what’s worth building, then build the version that survives production.</p>
            <div className={styles.ctaGroup}>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={styles.btnPrimary} data-booking-direct data-source="homepage_hero">Book a free 30-minute call <span aria-hidden="true">↗</span></a>
              <a href={withBasePath("/case-studies/")} className={styles.btnSecondary} data-source="hero_selected_work">See how I’ve solved similar problems</a>
            </div>
            <a href={CV_URL} className={styles.hiringLink} data-source="hero_hiring_cv">Hiring an AI architect? View CV (PDF) <span aria-hidden="true">→</span></a>
          </div>
          <div className={styles.heroVisual} data-studio-renderer="agentic-system">
            <div className={styles.heroPortrait}>
              <picture>
                <source
                  media="(max-width: 640px)"
                  srcSet={`${withBasePath("/img/profile/hero-portrait-320.webp")} 320w, ${withBasePath("/img/profile/hero-portrait-640.webp")} 640w`}
                  sizes="(max-width: 375px) 150px, (max-width: 430px) 166px, 190px"
                />
                <Image src={withBasePath("/img/profile/hero-portrait.webp")} alt="Uzair Khatri" width={1200} height={1500} loading="eager" fetchPriority="high" className={styles.heroPortraitImage} />
              </picture>
            </div>
            <figure className={styles.systemDiagram} aria-label="A business challenge leads to choosing what to build: AI architecture, automation and orchestration, or business systems and integration, toward measurable business impact.">
              <div className={styles.diagramInput}><LineIcon name="spark"/><span>Business <br/>Challenge</span></div>
              <div className={styles.systemStack}>
                <div className={styles.stackTop}><LineIcon name="people"/>Choose what to build</div>
                <div className={styles.stackLayer}><LineIcon name="layers"/>AI Architecture</div>
                <div className={styles.stackLayer}><LineIcon name="bolt"/>Automation &amp; Orchestration</div>
                <div className={styles.stackLayer}><LineIcon name="code"/>Business Systems &amp; Integration</div>
                <div className={styles.stackBase}/>
              </div>
              <div className={styles.diagramOutput}><LineIcon name="chart"/><span>Measurable <br/>Business Impact</span></div>
            </figure>
          </div>
        </div>
        <div className={styles.proofOuter}>
          <div className={styles.proofStrip} aria-label="Experience and areas of expertise">
            {proof.map(p=><div key={p.title}><LineIcon name={p.icon}/><div><strong>{p.title}</strong><span>{p.detail}</span></div></div>)}
          </div>
          <article className={styles.mobileFieldNote} aria-labelledby="mobile-field-note-heading">
            <p className={styles.fieldNoteLabel}>Field note <span aria-hidden="true">/</span> Savyour</p>
            <h2 id="mobile-field-note-heading">One sale could pay twice.</h2>
            <p className={styles.fieldNoteCopy}>A partner can resend the same sale. At Savyour, I designed a check that recognizes the retry before the wallet balance changes.</p>
            <a href={withBasePath("/work/savyour/")}>Read the Savyour case study <span aria-hidden="true">→</span></a>
          </article>
        </div>
        <div className={styles.heroMetaLine}><span>Based in Karachi · working remotely</span></div>
      </section>
      <section id="about" className={styles.identity} aria-labelledby="about-heading">
        <div className={styles.aboutInner}>
          <div className={styles.aboutContent}>
            <p className={styles.aboutKicker}>ABOUT ME</p>
            <h2 id="about-heading">Architecture you can’t build <em>is just a diagram.</em></h2>
            <p className={styles.aboutLead}>I started as an engineer and never stopped building. Over <a href={withBasePath("/about/")} data-source="about_career">14+ years</a> I’ve shipped PHP, .NET, Java and Python systems across ten-plus industries, and now production AI.</p>
            <ul className={styles.leadList} aria-label="How I lead engineering" data-leadership="">
              <li><strong>10</strong> engineers mentored</li>
              <li><strong>4</strong> teams on architecture decision records</li>
              <li><strong>12</strong> services split from one monolith</li>
            </ul>
            <div className={styles.journey} aria-label="How I work">
              {journey.map(j=><article key={j.title}><LineIcon name={j.icon}/><div><h3>{j.title}</h3><p>{j.detail}</p></div></article>)}
            </div>
            <div className={styles.aboutActions}>
              <a href={withBasePath("/case-studies/")} data-source="about_case_studies">Explore selected work ↗</a>
              <a href={withBasePath("/library/duplicate-payments-webhook-retries/")} data-source="about_library">Why a system pays the same customer twice ↗</a>
              <a href={withBasePath("/library/evaluating-ai-prototype-production-readiness/")} data-source="about_library">Is your AI prototype ready for production? ↗</a>
              <a href={withBasePath("/library/ai-or-conventional-automation/")} data-source="about_library">AI or conventional automation? ↗</a>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
