import { withBasePath } from "./siteLinks";
import styles from "./AuthorBox.module.css";

/** Shown at the end of Problem Library articles, before the call to action. */
export default function AuthorBox() {
  return (
    <aside className={styles.box} aria-label="About the author">
      <img
        className={styles.photo}
        src={withBasePath("/img/profile/hero-portrait-320.webp")}
        alt="Uzair Khatri"
        width={72}
        height={90}
        loading="lazy"
      />
      <div className={styles.body}>
        <p className={styles.kicker}>Written by</p>
        <p className={styles.name}>Uzair Khatri</p>
        <p className={styles.role}>AI Solutions Architect · 14+ years building production systems in fintech, insurance and SaaS</p>
        <p className={styles.line}>
          I find what will break in AI and software systems before they are built, then help build the version that
          lasts. <a href={withBasePath("/#about")}>More about me</a>
        </p>
      </div>
    </aside>
  );
}
