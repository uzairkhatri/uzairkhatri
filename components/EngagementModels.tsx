"use client";

import React from "react";
import styles from "./EngagementModels.module.css";
import { BOOKING_URL, CV_URL, withBasePath } from "./siteLinks";

interface ServiceItem {
  number: string;
  category: string;
  title: string;
  problem: string;
  help: string;
  tech: string[];
  linkText: string;
  linkHref: string;
}

const services: ServiceItem[] = [
  {
    number: "01",
    category: "AI & AGENTIC ARCHITECTURE",
    title: "Production AI & Agentic Systems",
    problem:
      "Your AI prototype works, but making it reliable, testable, and cost-effective in production is difficult.",
    help:
      "AI agent orchestration, RAG architectures, evaluation, guardrails, failure recovery, and LLM cost controls.",
    tech: ["Python", "LangGraph", "RAG", "LLM APIs", "AWS"],
    linkText: "Explore AI Systems",
    linkHref: "/services/ai-systems/",
  },
  {
    number: "02",
    category: "DISTRIBUTED BACKEND & CONCURRENCY",
    title: "Backend & Distributed Systems",
    problem:
      "Your platform needs to handle growth, concurrency, integrations, and failures without becoming fragile.",
    help:
      "Backend architecture, APIs, asynchronous processing, event-driven workflows, caching, reliability, and performance optimization.",
    tech: ["Java", "Python", "Redis", "PostgreSQL/MySQL", "AWS", "Docker"],
    linkText: "Explore SaaS Architecture",
    linkHref: "/services/saas-architecture/",
  },
  {
    number: "03",
    category: "ENTERPRISE SYSTEMS & MODERNIZATION",
    title: "Enterprise Architecture & Integrations",
    problem:
      "Existing systems, databases, and business processes need to work together without introducing operational risk.",
    help:
      "Enterprise integration architecture, workflow automation, system modernization, secure data flows, and technical delivery planning.",
    tech: ["APIs", "Message Queues", "Cloud Infrastructure", "Databases", "Enterprise Systems"],
    linkText: "View Enterprise Architecture",
    linkHref: "/work/efu-life/",
  },
];

interface EngagementTier {
  kicker: string;
  title: string;
  priceBadge: string;
  description: string;
  scopeNote: string;
  ctaText: string;
  ctaHref: string;
  isExternal?: boolean;
  featured?: boolean;
  source: string;
}

const engagementTiers: EngagementTier[] = [
  {
    kicker: "FREE DISCOVERY",
    title: "30-Minute Architecture Discovery Call",
    priceBadge: "FREE · 30 MIN",
    description:
      "An engineer-to-engineer conversation to review your system context, surface the primary bottleneck or failure risk, and agree on an appropriate next step.",
    scopeNote:
      "Verbal call only — no written report, architecture map, or code review is included.",
    ctaText: "Book a 30-Minute Discovery Call",
    ctaHref: BOOKING_URL,
    isExternal: true,
    featured: false,
    source: "engagement_discovery_call",
  },
  {
    kicker: "PAID ARCHITECTURE REVIEW",
    title: "Production Architecture Pre-Mortem",
    priceBadge: "$250 · 48-HR TURNAROUND",
    description:
      "Fixed-scope review of one agreed technical problem. Includes 3–5 pages of prioritized findings (Risk Priority Matrix P0/P1/P2), recommended remediation approaches (no repository access required), and a 30-minute walkthrough.",
    scopeNote:
      "Scope agreed before payment. Delivered within 48 hours after scope acceptance, receipt of complete materials, and confirmed availability.",
    ctaText: "Request an Architecture Review",
    ctaHref: "/audit/",
    isExternal: false,
    featured: true,
    source: "engagement_pre_mortem_audit",
  },
  {
    kicker: "IMPLEMENTATION & ADVISORY",
    title: "Engineering Implementation & Advisory",
    priceBadge: "CUSTOM QUOTE",
    description:
      "Hands-on backend delivery, production AI system implementation, architecture remediation, and technical leadership tailored to your operational requirements.",
    scopeNote:
      "Custom scope and pricing based on agreed milestones and deliverables.",
    ctaText: "Discuss Your Project",
    ctaHref: BOOKING_URL,
    isExternal: true,
    featured: false,
    source: "engagement_implementation_advisory",
  },
];

function ServiceArtwork({ number }: { number: string }) {
  return <svg className={styles.serviceArtwork} viewBox="0 0 320 144" aria-hidden="true" fill="none">
    <g stroke="#c7ac7f" strokeOpacity=".14" strokeWidth=".8"><path d="M20 24H300M20 48H300M20 72H300M20 96H300M20 120H300M40 12V132M80 12V132M120 12V132M160 12V132M200 12V132M240 12V132M280 12V132"/></g>
    {number==="01" ? <g stroke="#e0bb80" strokeWidth="1.3">
      <path className={styles.artTrace} d="M48 72H104L160 35 216 72H272M104 72 160 109 216 72M160 35V109" strokeDasharray="5 5"/>
      <path d="m128 72 32-18 32 18-32 18Z" fill="#e0bb801d"/><path d="m128 72 32 18 32-18v14l-32 18-32-18Z" fill="#755e3b"/>
      {[48,104,216,272].map(x=><rect key={x} x={x-9} y="63" width="18" height="18" rx="3" fill="#202d35"/>)}
      {[35,109].map(y=><circle key={y} cx="160" cy={y} r="5" fill="#d7b47e"/>)}
    </g> : number==="02" ? <g stroke="#e0bb80" strokeWidth="1.2">
      <path className={styles.artTrace} d="M42 72H96M136 72H184M224 72H278M116 51V24H204V51M116 93V120H204V93" strokeDasharray="4 5"/>
      {[116,204].map(x=><g key={x}><path d={"M"+(x-20)+" 51h40v42h-40Z"} fill="#29343a"/><path d={"M"+(x-13)+" 60h26m-26 8h26m-26 8h26"} stroke="#9daeb0"/></g>)}
      <circle cx="42" cy="72" r="8" fill="#d7b47e"/><circle cx="278" cy="72" r="8" fill="#d7b47e"/>
    </g> : <g stroke="#e0bb80" strokeWidth="1.3">
      <path className={styles.artTrace} d="M46 36H96L160 72 224 36H274M46 108H96L160 72 224 108H274" strokeDasharray="5 5"/>
      <path d="M160 49 182 61V83L160 95 138 83V61Z" fill="#394349"/><path d="m150 71 7 6 13-12"/>
      {[36,108].map(y=><g key={y}><rect x="28" y={y-11} width="36" height="22" rx="3" fill="#202d35"/><rect x="256" y={y-11} width="36" height="22" rx="3" fill="#202d35"/></g>)}
    </g>}
  </svg>
}

export default function EngagementModels() {
  return (
    <section
      className={styles.section}
      id="services"
      aria-labelledby="services-heading"
    >
      {/* Retain legacy navigation hash anchors */}
      <div
        id="capabilities"
        style={{ position: "absolute", top: 0, height: 0, width: 0 }}
        aria-hidden="true"
      />
      <div
        id="about"
        style={{ position: "absolute", top: 0, height: 0, width: 0 }}
        aria-hidden="true"
      />

      <div className={styles.container}>
        {/* Section 04 Header */}
        <header className={styles.headerBlock}>
          <div className={styles.eyebrowPill}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>HOW I CAN HELP</span>
          </div>

          <h2 id="services-heading" className={styles.heading}>
            Complex Systems.{" "}
            <span className={styles.headingAccent}>Clear Solutions.</span>
          </h2>

          <p className={styles.subtitle}>
            I help teams turn difficult engineering challenges into reliable,
            maintainable systems—from production AI and backend architecture to
            integrations and performance improvements.
          </p>
        </header>

        {/* 3-Column Core Services Grid */}
        <div
          className={styles.servicesGrid}
          role="list"
          aria-label="Core Engineering Services"
        >
          {services.map((svc) => (
            <article
              key={svc.number}
              className={styles.serviceCard}
              role="listitem"
            >
              <div className={styles.serviceCardHeader}>
                <span className={styles.serviceNumber}>[{svc.number}]</span>
                <span className={styles.serviceCategory}>{svc.category}</span>
              </div>

              <ServiceArtwork number={svc.number} />
              <h3 className={styles.serviceTitle}>{svc.title}</h3>

              <div className={styles.serviceBody}>
                <div className={styles.problemBox}>
                  <strong className={styles.boxLabel}>THE CHALLENGE</strong>
                  <p className={styles.boxText}>{svc.problem}</p>
                </div>

                <div className={styles.helpBox}>
                  <strong className={styles.boxLabelGold}>HOW I HELP</strong>
                  <p className={styles.boxText}>{svc.help}</p>
                </div>
              </div>

              <div className={styles.serviceCardFooter}>
                <div
                  className={styles.techPillsList}
                  aria-label={`Technologies for ${svc.title}`}
                >
                  {svc.tech.map((t) => (
                    <span key={t} className={styles.techPill}>
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={withBasePath(svc.linkHref)}
                  className={styles.serviceLink}
                  aria-label={`${svc.linkText} for ${svc.title}`}
                >
                  <span>{svc.linkText}</span>
                  <span className={styles.linkArrow} aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Engagement Models Sub-Section */}
        <div className={styles.engagementSection}>
          <div className={styles.engagementHeader}>
            <div className={styles.subEyebrow}>ENGAGEMENT</div>
            <h3 className={styles.engagementHeading}>
              Ways We Can Work Together
            </h3>
            <p className={styles.engagementSub}>
              From a focused 30-minute discovery call to fixed-scope architecture
              pre-mortems and hands-on implementation sprints.
            </p>
          </div>

          <div
            className={styles.engagementsGrid}
            role="list"
            aria-label="Ways to engage"
          >
            {engagementTiers.map((tier) => {
              const targetHref = tier.isExternal
                ? tier.ctaHref
                : withBasePath(tier.ctaHref);

              return (
                <article
                  key={tier.kicker}
                  className={`${styles.engagementCard} ${
                    tier.featured ? styles.engagementCardFeatured : ""
                  }`}
                  role="listitem"
                >
                  <div className={styles.engagementCardHeader}>
                    <span className={styles.engagementKicker}>
                      {tier.kicker}
                    </span>
                    <span
                      className={`${styles.engagementPriceBadge} ${
                        tier.featured ? styles.priceBadgeGold : ""
                      }`}
                    >
                      {tier.priceBadge}
                    </span>
                  </div>

                  <h4 className={styles.engagementTitle}>{tier.title}</h4>
                  <p className={styles.engagementDesc}>{tier.description}</p>

                  <div className={styles.scopeNoteBox}>
                    <span className={styles.scopeDot} aria-hidden="true" />
                    <span className={styles.scopeNoteText}>
                      {tier.scopeNote}
                    </span>
                  </div>

                  <a
                    href={targetHref}
                    target={tier.isExternal ? "_blank" : undefined}
                    rel={tier.isExternal ? "noreferrer" : undefined}
                    data-source={tier.source}
                    className={
                      tier.featured
                        ? styles.engagementBtnGold
                        : styles.engagementBtnOutline
                    }
                    aria-label={`${tier.ctaText} — ${tier.title}`}
                  >
                    <span>{tier.ctaText}</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        {/* Recruiter & Direct Inquiries Pathway */}
        <div className={styles.recruiterPathway}>
          <div className={styles.recruiterTextWrap}>
            <span className={styles.recruiterPrompt}>
              Recruiting or hiring for a Senior / Principal Engineering role?
            </span>
            <span className={styles.recruiterSubtext}>
              Review my 14+ years of engineering leadership, verified case
              studies, and technical CV.
            </span>
          </div>

          <div className={styles.recruiterActions}>
            <a
              href={withBasePath("/case-studies/")}
              data-source="engagement_recruiter"
              data-recruiter-cta="engagement_recruiter_case_studies"
              className={styles.recruiterBtnOutline}
            >
              <span>Case Studies</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a
              href={CV_URL}
              target="_blank"
              rel="noreferrer"
              data-source="engagement_recruiter"
              className={styles.recruiterBtnGold}
            >
              <span>View CV (PDF)</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
