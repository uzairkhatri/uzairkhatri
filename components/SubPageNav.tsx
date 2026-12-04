import styles from "./SubPageNav.module.css";
import { BOOKING_URL, CV_URL, withBasePath } from "./siteLinks";

interface SubPageNavProps {
  backHref?: string;
  backLabel?: string;
  extraLinks?: { label: string; href: string; external?: boolean }[];
}
export default function SubPageNav({backHref=withBasePath("/"),backLabel="Uzair Khatri",extraLinks=[]}:SubPageNavProps){
  const links=[
    {label:"Services",href:withBasePath("/#services"),external:false},
    {label:"Case Studies",href:withBasePath("/case-studies/"),external:false},
    {label:"Problem Library",href:withBasePath("/library/"),external:false},
    {label:"$250 Pre-Mortem",href:withBasePath("/audit/"),external:false},
    {label:"About",href:withBasePath("/#about"),external:false},
    ...extraLinks,
  ];
  const renderLinks=()=>links.map(link=><a key={link.href+"-"+link.label} href={link.href} {...(link.external?{target:"_blank",rel:"noreferrer"}:{})}>{link.label}</a>);
  return <nav className={styles.topNav} aria-label="Section navigation">
    <div className={styles.inner}>
      <a href={backHref} className={styles.back}><span aria-hidden="true">&larr;</span>{backLabel}</a>
      <div className={styles.topNavRight}>{renderLinks()}<a href={CV_URL} data-source="subpage_nav">CV</a><a href={BOOKING_URL} target="_blank" rel="noreferrer" className={styles.topNavCta} data-source="subpage_nav">Book a call &rarr;</a></div>
      <details className={styles.mobileMenu}>
        <summary aria-label="Navigation menu">Menu <span aria-hidden="true">+</span></summary>
        <div className={styles.menuPanel}>{renderLinks()}<a href={CV_URL} data-source="subpage_nav">CV</a><a href={BOOKING_URL} target="_blank" rel="noreferrer" data-source="subpage_nav">Book a call &rarr;</a></div>
      </details>
    </div>
  </nav>
}
