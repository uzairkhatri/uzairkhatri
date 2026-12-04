import styles from "./CaseSummary.module.css";

interface CaseSummaryProps {
  risk: string;
  built: string;
  protects: string;
  detailHref?: string;
}

/** 30-second summary for executives, with a jump link for engineers. */
export default function CaseSummary({ risk, built, protects, detailHref = "#engineering" }: CaseSummaryProps) {
  return (
    <section className={styles.wrap} aria-label="30-second summary">
      <div className={styles.inner}>
        <p className={styles.kicker}>The 30-second version</p>
        <div className={styles.grid}>
          <div className={`${styles.cell} ${styles.risk}`}>
            <span>The risk</span>
            <p>{risk}</p>
          </div>
          <div className={`${styles.cell} ${styles.built}`}>
            <span>What I built</span>
            <p>{built}</p>
          </div>
          <div className={`${styles.cell} ${styles.protects}`}>
            <span>What it protects</span>
            <p>{protects}</p>
          </div>
        </div>
        <a className={styles.jump} href={detailHref}>
          For engineers: jump to the architecture detail ↓
        </a>
      </div>
    </section>
  );
}
