import { withBasePath } from "./siteLinks";
import styles from "./HomeOverview.module.css";

const services = [
  {title:"Make AI useful.",desc:"Automate workflows and take AI from pilot to production.",href:"/services/ai-systems/",n:"01"},
  {title:"Scale without rebuilding.",desc:"Resolve performance bottlenecks and strengthen existing systems.",href:"/services/saas-architecture/",n:"02"},
  {title:"Know what to fix.",desc:"Independent architecture review before you commit budget. Start with a fixed-price $250 Pre-Mortem.",href:"/audit/",n:"03"},
];
const work = [
  {title:"Savyour",detail:"Indexed read projections avoid dynamic balance aggregation",href:"/work/savyour/"},
  {title:"Enterprise workflows",detail:"Approval work moved into digital workflows.",href:"/work/efu-life/"},
  {title:"AI search platform",detail:"Replaced manual research with LLM search monitoring",href:"/work/wellows/"},
  {title:"ClassFlow",detail:"Scheduling & payout pipeline automated",href:"/work/classflow/"},
  {title:"Production RAG",detail:"Retrieval regressions can block a pull request",href:"/work/production-rag/"},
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
      <div className={styles.workHeader}><h2 id="selected-work-heading">Selected work.</h2><a href={withBasePath("/case-studies/")}>All case studies &rarr;</a></div>
      <div className={styles.workGrid}>{work.map(w=><a key={w.href} href={withBasePath(w.href)} data-source="selected-work"><strong>{w.title}</strong><span>{w.detail}</span><i aria-hidden="true">↗</i></a>)}</div>
    </section>
  </div>;
}
