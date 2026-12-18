import type { Metadata } from "next";
import styles from "../work/wellows/page.module.css";
import own from "./page.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import { BreadcrumbJsonLd, ProfilePageJsonLd } from "@/components/JsonLd";
import { BOOKING_URL, CV_URL, withBasePath } from "@/components/siteLinks";
import { career, industries, highlights, stackEras } from "./career";

const title = "About Uzair Khatri — AI Solutions Architect";
const description =
  "Uzair Khatri is an AI Solutions Architect with 14+ years shipping fintech, insurance and marketplace systems. Career from 2012 to now across production AI, fintech, insurance, education and e-commerce systems, with links to the case studies behind them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://uzairkhatri.com/about/" },
  openGraph: { title, description, url: "https://uzairkhatri.com/about/" },
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <ProfilePageJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "About", url: "https://uzairkhatri.com/about/" },
        ]}
      />
      <SubPageNav />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>About</p>
            <h1 className={styles.heroTitle}>Uzair Khatri</h1>
            <p className={styles.heroDesc}>
              AI Solutions Architect and Technology Advisor. For 14+ years I have shipped the systems behind fintech,
              insurance and marketplace products, and now production AI. I started as an engineer and never stopped
              building, so when I review a plan I review it as the person who would have to make it work.
            </p>
            <div className={own.actions}>
              <a href={BOOKING_URL} className={own.primary} data-source="about_page_booking">Book a free 30-minute call</a>
              <a href={CV_URL} className={own.secondary} data-source="about_page_cv">View CV (PDF)</a>
            </div>
          </div>
        </div>
      </header>

      <section className={styles.section} aria-label="Experience at a glance">
        <div className={styles.sectionInner}>
          <ul className={own.highlights}>
            {highlights.map((h) => (
              <li key={h.label}>
                <strong>{h.value}</strong>
                <span>{h.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="career-heading">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Career · 2012 to now</p>
          <h2 id="career-heading" className={styles.sectionTitle}>From building features to owning how systems behave.</h2>
          <ol className={own.timeline}>
            {career.map((step) => (
              <li className={own.step} key={step.period + step.role}>
                <p className={own.period}>{step.period}</p>
                <div>
                  <h3 className={own.role}>{step.role}</h3>
                  <p className={own.where}>{step.where}</p>
                  <p className={own.summary}>{step.summary}</p>
                  {step.link && (
                    <a className={own.more} href={withBasePath(step.link.href)}>{step.link.label} →</a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="stack-heading">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Stack</p>
          <h2 id="stack-heading" className={styles.sectionTitle}>Fourteen years, three generations of stack.</h2>
          <div className={own.eras}>
            {stackEras.map((era) => (
              <div className={own.era} key={era.period}>
                <p className={own.period}>{era.period}</p>
                <h3 className={own.role}>{era.title}</h3>
                <ul className={own.industries}>
                  {era.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="industries-heading">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Industries</p>
          <h2 id="industries-heading" className={styles.sectionTitle}>More than ten industries, one habit: own how the system behaves.</h2>
          <ul className={own.industries}>
            {industries.map((i) => (
              <li key={i.name}>{i.href ? <a href={withBasePath(i.href)}>{i.name}</a> : i.name}</li>
            ))}
          </ul>
          <p className={styles.sectionDesc}>
            Selected systems are documented as case studies with their risks, decisions and limits.{" "}
            <a href={withBasePath("/case-studies/")}>See all case studies</a>.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
