import { site, statement } from "@/content/site";
import styles from "./FlatHero.module.css";

/** The opening for the flat page: no desk, no folding, just the words. */
export default function FlatHero() {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className="wrap">
        <p className={`pen ${styles.kicker}`}>{site.title}</p>
        <h1 className={styles.name}>{site.name}</h1>
        <p className={styles.tag}>{site.tagline}</p>
        <p className={styles.statement}>
          {statement.map((part, i) =>
            part.mark ? (
              <span key={i} className={`mark mark-${part.mark}`}>
                {part.text}
              </span>
            ) : (
              <span key={i}>{part.text}</span>
            ),
          )}
        </p>
      </div>
    </section>
  );
}
