import type { ReactNode } from "react";
import styles from "./FeaturedLanding.module.css";
import { BOOKING_URL, EMAIL_URL } from "./siteLinks";
import SubPageNav from "./SubPageNav";
import Footer from "./Footer";

type Stat = { value: string; label: string };
type Card = { eyebrow?: string; title: string; text: string; href?: string; linkLabel?: string };
type Step = { number: string; title: string; text: string };

type FeaturedLandingProps = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  proof: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  stats: Stat[];
  phoneSectionLabel?: string;
  sectionEyebrow: string;
  sectionTitle: string;
  sectionIntro?: string;
  cards: Card[];
  stepsEyebrow: string;
  stepsTitle: string;
  steps: Step[];
  children?: ReactNode;
  closingTitle: string;
  closingText: string;
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9h10M10 5l4 4-4 4" />
    </svg>
  );
}

export default function FeaturedLanding({
  eyebrow,
  title,
  intro,
  proof,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  stats,
  phoneSectionLabel,
  sectionEyebrow,
  sectionTitle,
  sectionIntro,
  cards,
  stepsEyebrow,
  stepsTitle,
  steps,
  children,
  closingTitle,
  closingText,
}: FeaturedLandingProps) {
  const evidence = (
    <>
      <p className={styles.proof}>{proof}</p>

      <div className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </>
  );
  return (
    <main className={phoneSectionLabel ? `${styles.page} ${styles.phonePrioritized}` : styles.page}>
      <SubPageNav />

      {/* Section 1: Hero Dossier */}
      <header className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.dossierFrame}>

            <div className={styles.heroInner}>
              <div className={styles.eyebrowRow}>
                <p className={styles.eyebrow}>{eyebrow}</p>
              </div>

              <h1>{title}</h1>
              <p className={styles.intro}>{intro}</p>

              <div className={styles.actions}>
                <a className={styles.primary} href={primaryHref} target={primaryHref.startsWith("http") ? "_blank" : undefined} rel={primaryHref.startsWith("http") ? "noreferrer" : undefined}>
                  {primaryLabel}<ArrowIcon />
                </a>
                {secondaryLabel && secondaryHref ? (
                  <a
                    className={styles.secondary}
                    href={secondaryHref}
                    target={secondaryHref.startsWith("http") ? "_blank" : undefined}
                    rel={secondaryHref.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {secondaryLabel}
                  </a>
                ) : null}
              </div>

              {phoneSectionLabel ? (
                <>
                  <a className={styles.phoneJump} href="#featured-list">
                    {phoneSectionLabel} <span aria-hidden="true">↓</span>
                  </a>
                  <div className={styles.desktopEvidence}>{evidence}</div>
                </>
              ) : evidence}
            </div>
          </div>
        </div>
      </header>

      {/* Section 2: Capabilities / Case Studies Dossier */}
      <section className={styles.lightSection}>
        <div className={styles.container}>
          <div className={styles.dossierFrame}>

            <div className={styles.sectionInner}>
              <p className={styles.darkEyebrow}>{sectionEyebrow}</p>
              <div className={styles.sectionHeading}>
                <h2 id={phoneSectionLabel ? "featured-list" : undefined} tabIndex={phoneSectionLabel ? -1 : undefined}>{sectionTitle}</h2>
                {sectionIntro ? <p>{sectionIntro}</p> : null}
              </div>
              <div className={styles.cardGrid}>
                {cards.map((card) => (
                  <article className={styles.card} key={card.title}>
                    <div className={styles.cardBody}>
                      {card.eyebrow ? <span className={styles.cardKicker}>{card.eyebrow}</span> : null}
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                      {card.href && card.linkLabel ? (
                        <a href={card.href}>{card.linkLabel}<ArrowIcon /></a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
              {phoneSectionLabel && <div className={styles.phoneEvidence}>{evidence}</div>}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Execution Steps Dossier */}
      <section className={styles.darkSection}>
        <div className={styles.container}>
          <div className={styles.dossierFrame}>

            <div className={styles.sectionInner}>
              <p className={styles.eyebrow}>{stepsEyebrow}</p>
              <h2 className={styles.darkTitle}>{stepsTitle}</h2>
              <div className={styles.steps}>
                {steps.map((step) => (
                  <article key={step.number}>
                    <span>{step.number}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {children}

      {/* Section 4: Closing Strategy Call Dossier */}
      <section className={styles.closing}>
        <div className={styles.container}>
          <div className={styles.closingInner}>

            <div>
              <p className={styles.eyebrow}>Start with clarity</p>
              <h2>{closingTitle}</h2>
              <p>{closingText}</p>
            </div>
            <div className={styles.closingActions}>
              <a className={styles.primary} href={BOOKING_URL} target="_blank" rel="noreferrer">Book a free 30-minute call<ArrowIcon /></a>
              <a className={styles.email} href={EMAIL_URL}>Email Uzair</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
