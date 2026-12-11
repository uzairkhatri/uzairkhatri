import styles from "./Footer.module.css";
import { BOOKING_URL, EMAIL_URL, withBasePath } from "./siteLinks";


const navLinks = [
  { label: "Services", href: withBasePath("/#services") },
  { label: "Case Studies", href: withBasePath("/case-studies/") },
  { label: "Problem Library", href: withBasePath("/library/") },
  { label: "$250 Pre-Mortem", href: withBasePath("/audit/") },
  { label: "Strategy Call", href: withBasePath("/strategy-call/") },
  { label: "Playbook", href: withBasePath("/ai-playbook/") },
  { label: "About", href: withBasePath("/#about") },
];

const connectLinks = [
  { label: "Book a free 30-minute call", href: BOOKING_URL, external: true, isPrimary: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/uzair-khatri", external: true },
  { label: "GitHub", href: "https://github.com/uzairkhatri", external: true },
  { label: "Email", href: EMAIL_URL, external: false },
];

export default function Footer() {
  return <footer className={styles.footer}>
    <div className={styles.inner}>
      <div className={styles.mainRow}>
        <span className={styles.brand}>Uzair Khatri</span>
        <nav className={styles.nav} aria-label="Footer navigation">
          {navLinks.map(item=><a key={item.label} href={item.href}>{item.label}</a>)}
          <a href={withBasePath("/library/")}>Problem Library</a>
        </nav>
      </div>
      <div className={styles.bottomBar}>
        <span>© 2026 Uzair Khatri</span>
        <div className={styles.connect}>{connectLinks.map(item=><a key={item.label} href={item.href} data-source="footer" {...(item.external?{target:"_blank",rel:"noreferrer"}:{})}>{item.label}</a>)}</div>
      </div>
    </div>
  </footer>
}
