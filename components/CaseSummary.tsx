import styles from "./CaseSummary.module.css";
import { withBasePath } from "./siteLinks";

interface CaseSummaryProps {
  risk: string;
  built: string;
  protects: string;
  showOutcome?: boolean;
  detailHref?: string;
  inquiryCue?: string;
  evidence?: { text: string; href?: string };
}

/** 30-second summary for executives, with a jump link for engineers. */
export default function CaseSummary({ risk, built, protects, showOutcome = false, detailHref = "#engineering", inquiryCue, evidence }: CaseSummaryProps) {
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
            <span>{showOutcome ? "What changed" : "What it protects"}</span>
            <p>{protects}</p>
          </div>
        </div>
        {inquiryCue && (
          <a className={styles.inquiry} href={withBasePath("/audit/#request-audit")}>
            <span className={styles.inquiryCue}>{inquiryCue}</span>
            <span className={styles.inquiryAction}>Request a $250 Pre-Mortem <span aria-hidden="true">→</span></span>
          </a>
        )}
        {/* After the approved inquiry CTA: the CTA must directly follow the summary grid. */}
        {evidence && (
          <p className={styles.evidence}>
            <strong>Evidence and limits:</strong> {evidence.text}{" "}
            {/* After the approved inquiry CTA: the CTA must directly follow the summary grid. */}
        {evidence.href && <a href={evidence.href}>See verification and limitations</a>}
          </p>
        )}
        <a className={styles.jump} href={detailHref}>
          For engineers: jump to the architecture detail ↓
        </a>
      </div>
    </section>
  );
}
