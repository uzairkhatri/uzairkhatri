import type { Metadata } from "next";
import styles from "../wellows/page.module.css";
import SubPageNav from "@/components/SubPageNav";
import ProjectVisual from "@/components/ProjectVisual";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";
import CaseStudyAuditCTA from "@/components/CaseStudyAuditCTA";
import Footer from "@/components/Footer";
import CaseSummary from "@/components/CaseSummary";

const title = "Enterprise Insurer Case Study — From Paper Queues to Controlled Digital Workflows";
const description =
  "How Uzair Khatri architected digital insurance approval workflows around document capture, case routing, access control and audit history.";
const url = "https://uzairkhatri.com/work/efu-life/";
const image = "https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    images: [{ url: image, width: 1734, height: 907, alt: "Enterprise architecture case studies" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const businessRisks = [
  { title: "The file is digital, but the case still waits", risk: "Scanning paper without indexing it leaves staff searching through files before they can act.", defense: "Automated ingestion and OCR processing, with structured metadata in a centralized content repository." },
  { title: "The document arrives, but nobody owns the next step", risk: "Manual handoffs can leave an approval waiting in the wrong queue or dependent on one person.", defense: "Automated case routing and multi-tier approval workflows that make the next operational queue explicit." },
  { title: "Making records easier to find also makes them easier to expose", risk: "Digitization without appropriate permissions and change history can increase exposure of sensitive documents.", defense: "Active Directory / LDAP integration, workflow access controls and document audit logging." },
  { title: "The approval process stops when records are unavailable", risk: "Digital routing still depends on access to the underlying policy documents.", defense: "A centralized enterprise repository within an on-premise high-availability architecture." },
];

const decisions = [
  {
    title: "Document capture and indexing",
    problem: "Physical policy documents had to become usable case records, not simply scanned files in another filing queue.",
    decision: "Implemented automated document ingestion and OCR processing, with structured metadata indexed in a centralized enterprise content repository.",
    consideration: "Capture and metadata form the entry boundary: downstream routing depends on a document being associated with the right case.",
  },
  {
    title: "Case routing and approval workflows",
    problem: "Paper-based handoffs made approval chains dependent on manual filing and movement between teams.",
    decision: "Architected automated case routing and multi-tier approval workflows to move document-driven work into digital queues.",
    consideration: "Routing rules make operational responsibilities explicit. Changes to an approval process also need to be reflected in its workflow configuration.",
  },
  {
    title: "Access controls and audit history",
    problem: "Digitizing insurance records had to preserve controlled access and a traceable history of document changes.",
    decision: "Integrated workflow access controls with Active Directory / LDAP and included document audit logging in the architecture.",
    consideration: "Digital availability and permission to view a record are separate concerns; access checks remain part of the case workflow.",
  },
  {
    title: "Repository and operational continuity",
    problem: "Case routing depends on the underlying policy documents remaining available to the teams processing them.",
    decision: "Deployed a centralized enterprise document repository within an on-premise high-availability server architecture.",
    consideration: "Capture, routing, identity, and document storage remain distinct dependencies that must be operated together.",
  },
];

export default function EFULifeCaseStudy() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://uzairkhatri.com/" },
        { name: "Case Studies", url: "https://uzairkhatri.com/case-studies/" },
        { name: "Enterprise Insurer Case Study", url },
      ]} />
      <TechArticleJsonLd title={title} description={description} url={url} image={image} />
      <SubPageNav />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.heroMeta}>
              <span className={styles.tag}>Enterprise Insurance</span>
              <span className={styles.tag}>Enterprise Architect</span>
            </div>
            <h1 className={styles.heroTitle}>Enterprise Insurer <span style={{ display: "block", fontSize: "0.5em", color: "var(--gold-bright)", fontWeight: 700, marginTop: "0.35rem", letterSpacing: "0.02em" }}>A scanned document is not a finished workflow.</span></h1>
            <p className={styles.heroSub}>Regulated Document Workflow Architecture</p>
            <p className={styles.heroDesc}>
              An insurance case is not complete when its papers are scanned. The right records need to reach the right approval queue, with controlled access and a traceable history. I architected that connected digital path for a national life insurer.
            </p>
            <div className={styles.heroFacts}>
              <span><strong>Indexed</strong> document capture</span>
              <span><strong>Automated</strong> approval routing</span>
              <span><strong>Controlled</strong> document access</span>
            </div>
          </div>
          <ProjectVisual type="efu" variant="hero" />
        </div>
      </header>

      <CaseSummary
        risk="Insurance cases moved on paper. Scanning alone would not route records to the right approval queue, keep them private or show who changed what."
        built="Document capture with OCR and metadata, a central repository, automated case routing with multi-tier approvals, Active Directory / LDAP access control and audit logging."
        protects="Approval work moved into digital workflows with access controls and audit history."
        evidence={{ text: "The documented workflow shows the capture, routing and access-control decisions. No independently verified approval-time or cost-saving figures are reported." }}
      />

      <section className={styles.section} aria-labelledby="efu-problem">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>The business pre-mortem</p>
          <h2 id="efu-problem" className={styles.sectionTitle}>Four ways a paperless project can leave the real problem untouched.</h2>
          <p className={styles.sectionDesc}>These hypothetical risks explain why the documented architecture addressed more than document scanning. They are not a record of actual incidents or independently measured savings.</p>
          <div className={styles.failureGrid} style={{ marginTop: "1.5rem" }}>
            {businessRisks.map((risk, index) => (
              <article className={styles.failureCard} key={risk.title}>
                <div className={styles.failureHeader}>
                  <span className={styles.failureTag}>Risk {String(index + 1).padStart(2, "0")}</span>
                  <h3>{risk.title}</h3>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.failureLabel}>Business exposure</span><p>{risk.risk}</p>
                </div>
                <div className={styles.failureRow}>
                  <span className={styles.defenseLabel}>Architectural defense</span><p>{risk.defense}</p>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.sectionDesc} style={{ marginTop: "1.5rem" }}>Related decision frameworks: <a href={withBasePath("/library/ai-or-conventional-automation/")}>Should you use AI or conventional automation?</a> and <a href={withBasePath("/library/integrate-ai-without-replacing-software/")}>How to integrate AI without replacing existing software</a>.</p>
        </div>
      </section>

      <section id="engineering" className={styles.sectionDark} aria-labelledby="efu-architecture">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrowLight}>What I Architected</p>
          <h2 id="efu-architecture" className={styles.sectionTitleLight}>Capture, content, and case routing.</h2>
          <p className={styles.sectionDescLight}>
            My implementation connected document ingestion, centralized document
            storage, and automated case routing workflows, with identity and
            audit controls supporting the path from a scanned document to an
            assigned case.
          </p>
          <div className={styles.decisionGrid}>
            {decisions.map((item) => (
              <article className={styles.decisionCard} key={item.title}>
                <h3>{item.title}</h3>
                <div className={styles.decisionBlock}><span>Problem</span><p>{item.problem}</p></div>
                <div className={styles.decisionBlock}><span>Implementation</span><p>{item.decision}</p></div>
                <div className={styles.decisionBlock}><span>Operating consideration</span><p>{item.consideration}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="efu-review">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>What I would verify before release</p>
          <h2 id="efu-review" className={styles.sectionTitle}>Automation should move the case, not remove accountability.</h2>
          <div className={styles.prose}>
            <p>For a new document workflow, I would verify document-to-case matching, exception queues for uncertain extraction, approval ownership, permission enforcement and audit history. If AI assists extraction, the authoritative approval rules should remain explicit and testable.</p>
            <p>Measure case completion time, waiting time between approvals, misrouted documents and rework, using a representative baseline. These are proposed review measures and safeguards, not additional claims about the insurer's historical implementation.</p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="efu-outcome">
        <div className={styles.sectionInner}>
          <p className={styles.eyebrow}>Outcome</p>
          <h2 id="efu-outcome" className={styles.sectionTitle}>Approval work moved into digital workflows.</h2>
          <div className={styles.prose}>
            <p>
              Multiple enterprise approval chains were automated, transitioning
              document-heavy insurance workflows from manual paper queues into structured
              digital case routing with role-based permissions.
            </p>
            <p>
              Document ingestion, repository storage, and automated case routing
              replaced manual filing queues with a connected digital path for
              case processing.
            </p>
            <p>
              Access controls and audit logging remained part of that path,
              supporting controlled document handling as operations moved toward
              paperless delivery.
            </p>
          </div>
          <p className={styles.diagramNote}>Public details summarized under mutual NDA. No independently verified processing-time, cost-saving or compliance metrics are claimed.</p>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="efu-contact">
        <div className={styles.sectionInner}>
          <CaseStudyAuditCTA
            focusArea="Enterprise Workflow Modernization"
            title="Where does your approval process actually get stuck?"
            description="A fixed-scope $250 Pre-Mortem examines one agreed document, case-routing or access-control problem. Get prioritized findings, recommended fixes and a 30-minute walkthrough before committing to modernization."
          />
          <div className={styles.ctaActions} style={{ marginTop: "1.5rem" }}>
            <a className={styles.ctaSecondary} href={withBasePath("/case-studies/")}>All Case Studies &rarr;</a>
            <a className={styles.backWork} href={withBasePath("/#work")}>Back to Selected Work &rarr;</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
