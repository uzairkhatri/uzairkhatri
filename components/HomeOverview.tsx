import { withBasePath } from "./siteLinks";
import styles from "./HomeOverview.module.css";

const services = [
  {title:"Know what will break.",desc:"A fixed $250 Pre-Mortem on your biggest risk, delivered within 48 hours of agreeing scope. Or a full 2-week AI architecture & cost audit.",href:"/audit/",n:"01"},
  {title:"Make AI useful.",desc:"Agents, RAG and automation that work on your real data, taken from pilot to production.",href:"/services/ai-systems/",n:"02"},
  {title:"Scale without rebuilding.",desc:"Fix the bottlenecks, race conditions and cost leaks in the systems you already run.",href:"/services/saas-architecture/",n:"03"},
];
const work = [
  {title:"Savyour · Fintech",detail:"Cashback ledger built so duplicate webhooks can’t double-credit a wallet",href:"/work/savyour/"},
  {title:"AI search platform",detail:"Three isolated agents, so one failure doesn’t stop the platform",href:"/work/wellows/"},
  {title:"Enterprise insurer",detail:"Paper policy files moved to digital case routing",href:"/work/efu-life/"},
  {title:"ClassFlow · Marketplace",detail:"Manual tutor dispatch and spreadsheet payouts, automated",href:"/work/classflow/"},
  {title:"Production RAG",detail:"Open-source RAG reference with evaluation gates in CI",href:"/work/production-rag/"},
  {title:"Production AI Readiness",detail:"Open-source CLI that checks AI repos for evals, cost leaks & guardrails",href:"https://github.com/uzairkhatri/production-ai-readiness"},
];

export default function HomeOverview(){
  return <div className={styles.wrap}>
    <section id="services" className={styles.services} aria-labelledby="services-heading">
      <span id="capabilities" aria-hidden="true"/><span id="start" aria-hidden="true"/>
      <h2 id="services-heading">What I can help you solve.</h2>
      <div className={styles.servicesGrid}>
        {services.map(s=><a key={s.href} className={styles.service} href={withBasePath(s.href)}>
          <span className={styles.index}>{s.n}</span>
          <h3>{s.title}</h3><p>{s.desc}</p><span className={styles.arrow} aria-hidden="true">↗</span>
        </a>)}
      </div>
    </section>
    <section id="work" className={styles.work} aria-labelledby="selected-work-heading">
      <span id="experience" aria-hidden="true"/>
      <div className={styles.workHeader}><h2 id="selected-work-heading">Systems I’ve built.</h2><a href={withBasePath("/case-studies/")}>All case studies &rarr;</a></div>
      <div className={styles.workGrid}>{work.map(w=><a key={w.href} href={w.href.startsWith("http")?w.href:withBasePath(w.href)} data-source="selected-work"><strong>{w.title}</strong><span>{w.detail}</span><i aria-hidden="true">↗</i></a>)}</div>
    </section>
  </div>;
}
