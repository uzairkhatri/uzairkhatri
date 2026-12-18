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
      title={<>Decisions behind <em>the systems I built.</em></>}
      intro="What happens when two students book the same tutor, a partner sends a payment event twice, or an AI assistant gives a number its sources can’t support?"
      proof="In 14+ years of building software, I’ve worked on these questions as an engineer, team lead and Solutions Architect."
      primaryLabel="View the Production RAG case study"
      primaryHref={withBasePath("/work/production-rag/")}
      secondaryLabel="Book a free 30-minute call"
      secondaryHref={BOOKING_URL}
      stats={[{value:"Recall@5 + MRR",label:"Retrieval quality made measurable in the public RAG reference"},{value:"CI gate",label:"Evaluation thresholds can block retrieval regressions"},{value:"Enterprise",label:"Core-system experience in regulated insurance"}]}
      phoneSectionLabel="Jump to selected work"
      sectionEyebrow="Selected engagements"
      sectionTitle="What I built and what changed"
      sectionIntro="Four project stories and one public engineering reference. The reference includes the test results and the cases that still fail."
      cards={[
        {eyebrow:"Engineering reference / Production RAG",title:"When should an AI assistant decline to answer?",text:"I tested an evidence check on six synthetic questions. It raised correct rejections from one to five. The public reference documents the remaining failure.",href:withBasePath("/work/production-rag/"),linkLabel:"Read engineering case study"},
        {eyebrow:"Wellows / AI search visibility & GEO",title:"How do you track which brands AI recommends?",text:"I designed three agents to monitor citations, audit pages and draft changes from the same evidence. Continuous monitoring replaced weekly spreadsheet research.",href:withBasePath("/work/wellows/"),linkLabel:"Read full case study"},
        {eyebrow:"EdTech SaaS / ClassFlow",title:"Two students want the last tutoring slot",text:"I designed a short reservation hold for checkout and automated instructor payouts through Stripe Connect, replacing weekly spreadsheet calculations.",href:withBasePath("/work/classflow/"),linkLabel:"Read full case study"},
        {eyebrow:"Fintech & Ledgers / Savyour",title:"What if a partner sends the same reward twice?",text:"I joined as the second engineer and became Solutions Architect. I designed how Savyour recorded partner events, credited rewards and queued payouts.",href:withBasePath("/work/savyour/"),linkLabel:"Read case study"},
        {eyebrow:"Regulated InsurTech / Core systems",title:"Getting an insurance file to the right approver",text:"I connected document capture, access rules and approval queues. Reviewers could follow a case from intake through each decision with an audit history.",href:withBasePath("/work/efu-life/"),linkLabel:"Read full case study"},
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
