import styles from "./CaseSectionNav.module.css";

export type CaseSection = { id: string; label: string };

export default function CaseSectionNav({ sections }: { sections: CaseSection[] }) {
  return (
    <nav className={styles.chips} aria-label="Sections in this case study">
      <div className={styles.track}>
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={styles.chip}>
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
