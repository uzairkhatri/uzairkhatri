import { withBasePath } from "./siteLinks";
import styles from "./HomeOverview.module.css";

const services = [
  {title:"Make AI useful.",desc:"Automate workflows and take AI from pilot to production.",href:"/services/ai-systems/",n:"01"},
  {title:"Scale without rebuilding.",desc:"Resolve performance bottlenecks and strengthen existing systems.",href:"/services/saas-architecture/",n:"02"},
  {title:"Know what to fix.",desc:"Independent architecture reviews before committing budget.",href:"/audit/",n:"03"},
];
const work = [
  {title:"Production RAG",detail:"Public engineering reference",href:"/work/production-rag/"},
  {title:"AI search platform",detail:"Multi-agent architecture",href:"/work/wellows/"},
  {title:"Savyour",detail:"Fintech & distributed systems",href:"/work/savyour/"},
  {title:"ClassFlow",detail:"Scheduling & concurrency",href:"/work/classflow/"},
  {title:"Enterprise workflows",detail:"Regulated systems",href:"/work/efu-life/"},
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
