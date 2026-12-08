import type { Metadata } from "next";
import FeaturedLanding from "@/components/FeaturedLanding";
import landingStyles from "@/components/FeaturedLanding.module.css";
import { BOOKING_URL, withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

const image = "https://uzairkhatri.com/linkedin-featured/case-studies.jpg?v=20261126";

export const metadata: Metadata = {
  title: "AI & Enterprise SaaS Case Studies",
  description: "Selected architecture work across production AI, multi-agent workflows, scalable SaaS platforms, and enterprise cloud systems.",
  alternates: { canonical: "https://uzairkhatri.com/case-studies/" },
  openGraph: { title: "Real Systems. Real Tradeoffs.", description: "Selected AI and enterprise architecture work by Uzair Khatri.", url: "https://uzairkhatri.com/case-studies/", images: [{ url: image, width: 1024, height: 536 }] },
  twitter: { card: "summary_large_image", title: "Real Systems. Real Tradeoffs.", description: "Selected AI and enterprise architecture work by Uzair Khatri.", images: [image] },
};

export default function CaseStudies() {
  return <>
    <BreadcrumbJsonLd items={[{ name: "Home", url: "https://uzairkhatri.com/" },{ name: "Case Studies", url: "https://uzairkhatri.com/case-studies/" }]} />
    <FeaturedLanding
      eyebrow="Selected work"
      title={<>Real systems. <em>Real operating constraints.</em></>}
      intro="A selection of architecture work where reliability, integration, speed, security, and measurable quality mattered more than a polished demo."
      proof="My role sits at the point where product ambition meets technical reality: setting boundaries, choosing tradeoffs, and helping teams ship systems they can operate."
      primaryLabel="View the Production RAG case study"
      primaryHref={withBasePath("/work/production-rag/")}
      secondaryLabel="Discuss a similar challenge"
      secondaryHref={BOOKING_URL}
      stats={[{value:"Recall@5 + MRR",label:"Retrieval quality made measurable in the public RAG reference"},{value:"CI gate",label:"Evaluation thresholds can block retrieval regressions"},{value:"Enterprise",label:"Core-system experience in regulated insurance"}]}
      phoneSectionLabel="Jump to selected work"
      sectionEyebrow="Selected engagements"
      sectionTitle="Different systems. The same standard of engineering judgment."
      sectionIntro="Public engineering references sit alongside selected client work. Confidential details are kept out; the focus is architecture, responsibility, and production evidence."
      cards={[
        {eyebrow:"Engineering reference / Production RAG",title:"From RAG demo to measurable production architecture",text:"Public local reference with lexical retrieval, reranking, source citations, synthetic Recall@5 and MRR evaluation, CI gates, trace IDs and explicit limitations.",href:withBasePath("/work/production-rag/"),linkLabel:"Read engineering case study"},
        {eyebrow:"AI platform / Venture Studio",title:"Multi-agent search visibility platform",text:"Designed a production architecture for brand citation monitoring across LLM ecosystems, with technical auditing and grounded content remediation to close the gaps it finds, coordinated with LangGraph.",href:withBasePath("/work/wellows/"),linkLabel:"Read full case study"},
        {eyebrow:"EdTech SaaS / ClassFlow",title:"Live tutoring marketplace & distributed concurrency",text:"Architected automated tutor matching, Redis Redlock distributed locks to prevent double-booking collisions, and automated Stripe Connect payouts.",href:withBasePath("/work/classflow/"),linkLabel:"Read full case study"},
        {eyebrow:"Fintech & Ledgers / Savyour",title:"High-concurrency rewards & transaction safety",text:"Engineered decoupled event ingestion, Redis caching, and PostgreSQL ACID transaction boundaries to process partner affiliate conversions with low-latency reliability.",href:withBasePath("/work/savyour/"),linkLabel:"Read case study"},
        {eyebrow:"Regulated InsurTech / Core systems",title:"Enterprise architecture for regulated insurance workflows",text:"Architecture experience supporting core enterprise insurance platforms for a Tier-1 national life insurer, where data integrity, auditability, integration, and continuity were non-negotiable.",href:withBasePath("/work/efu-life/"),linkLabel:"Read full case study"},
      ]}
      stepsEyebrow="How I evaluate the work"
      stepsTitle="The result is more than code shipped."
      steps={[{number:"01",title:"Business outcome",text:"What measurable workflow, customer, revenue, or operating result did the system need to improve?"},{number:"02",title:"Architecture decision",text:"Which technical boundary or tradeoff removed the greatest delivery or operational risk?"},{number:"03",title:"Production evidence",text:"How were quality, reliability, observability, security, performance, and cost validated beyond a demo?"},{number:"04",title:"Team ownership",text:"Could the team understand, change, and operate the system after the architecture engagement ended?"}]}
      closingTitle="Your system can become the next strong case study."
      closingText="If the problem is technically difficult, integration-heavy, or stuck between prototype and production, let’s map the path forward."
    >
      <section className={landingStyles.deepSection} aria-label="Services and Problem Library">
        <div className={landingStyles.container}>
          <div className={landingStyles.deepInner}>
            <div className={landingStyles.deepHeader}>
              <p className={landingStyles.eyebrow}>Architecture Capabilities &amp; Guides</p>
              <h2>Where these patterns apply next</h2>
              <p>
                Explore the dedicated service practices, technical audit process, and operational field guides behind these production systems.
              </p>
            </div>
            <div className={landingStyles.proofActions}>
              <a className={landingStyles.proofLinkSecondary} href={withBasePath("/services/ai-systems/")}>Production AI Systems</a>
              <a className={landingStyles.proofLinkSecondary} href={withBasePath("/services/ai-agents/")}>AI Agent Systems</a>
              <a className={landingStyles.proofLinkSecondary} href={withBasePath("/services/saas-architecture/")}>Scalable SaaS Architecture</a>
              <a className={landingStyles.proofLinkSecondary} href={withBasePath("/services/ai-audit/")}>AI Architecture Audit</a>
              <a className={landingStyles.proofLinkSecondary} href={withBasePath("/strategy-call/")}>Strategy Call</a>
              <a className={landingStyles.proofLinkSecondary} href={withBasePath("/ai-playbook/")}>Enterprise AI Playbook</a>
              <a className={landingStyles.proofLinkSecondary} href={withBasePath("/library/")}>Problem Library</a>
            </div>
          </div>
        </div>
      </section>
    </FeaturedLanding>
  </>;
}
