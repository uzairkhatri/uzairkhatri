import type { Metadata } from "next";
import styles from "../work/wellows/page.module.css";
import own from "./page.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import { BreadcrumbJsonLd, ProfilePageJsonLd } from "@/components/JsonLd";
import { BOOKING_URL, CV_URL, withBasePath } from "@/components/siteLinks";
import { career, highlights, industries, selectedProjects, technicalBreadth, type CareerStep } from "./career";

const title = "About Uzair Khatri — AI Solutions Architect";
const description =
  "Follow Uzair Khatri’s 14+ years in software engineering, from early business applications to leading architecture at Savyour and designing production AI systems.";
const portrait = "https://uzairkhatri.com/img/profile/hero-portrait.png";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://uzairkhatri.com/about/" },
  openGraph: {
    type: "profile", title, description, url: "https://uzairkhatri.com/about/",
    images: [{ url: portrait, width: 1200, height: 1500, alt: "Uzair Khatri" }],
  },
  twitter: { card: "summary", title, description, images: [portrait] },
};

function CareerTimeline({ steps }: { steps: CareerStep[] }) {
  return (
    <ol className={own.timeline}>
      {steps.map((step) => (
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
  );
}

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
              AI Solutions Architect and Technology Advisor. I started building software in 2012. For 14+ years I have
              worked across business applications, commerce, fintech, enterprise systems and now production AI.
              I still build, so when I review a plan I review it as the person who would have to make it work.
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
          <h2 id="career-heading" className={styles.sectionTitle}>14+ years: from engineer to architect.</h2>
          <CareerTimeline steps={career} />
        </div>
      </section>

      <section id="technical-breadth" className={styles.section} aria-labelledby="technical-heading">
        <div className={styles.sectionInner}>
          <h2 id="technical-heading" className={styles.sectionTitle}>Technical depth across the stack.</h2>
          <p className={styles.sectionDesc}>
            My experience spans application code, enterprise integration, data, cloud infrastructure and production AI.
            Related case studies illustrate how that experience translates into engineering decisions.
          </p>
          <ul className={own.capabilities}>
            {technicalBreadth.map((capability) => (
              <li className={own.capability} key={capability.title}>
                <h3 className={own.capabilityTitle}>{capability.title}</h3>
                <p className={own.capabilityTools}>{capability.tools}</p>
                <p className={own.summary}>{capability.summary}</p>
                {capability.proof && (
                  <a className={own.more} href={withBasePath(capability.proof.href)}>{capability.proof.label} →</a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="projects-heading">
        <div className={styles.sectionInner}>
          <h2 id="projects-heading" className={styles.sectionTitle}>Selected projects across other industries.</h2>
          <CareerTimeline steps={selectedProjects} />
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
