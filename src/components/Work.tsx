"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { projects } from "@/content/site";
import Illustration from "./Illustration";
import PlaneIcon from "./PlaneIcon";
import styles from "./Work.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Desktop: the list stays pinned while you scroll; each step brings the next sheet to the top.
 * Phones: a plain list of cards.
 */
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const n = projects.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 821px)", () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n))),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, [n]);

  return (
    <section id="work" ref={root} className={styles.work} style={{ "--n": n } as React.CSSProperties} aria-labelledby="work-title">
      <div className={styles.sticky}>
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.left}>
            <h2 id="work-title" className="section-title">
              Work
            </h2>
            <div className={styles.listWrap}>
            <ol className={styles.list}>
              {projects.map((p, i) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className={styles.row}
                    data-active={i === active}
                    style={{ "--mark": p.mark } as React.CSSProperties}
                    onFocus={() => setActive(i)}
                  >
                    <span className={styles.rowName}>
                      <span className={styles.swipe} aria-hidden />
                      <span className={styles.rowText}>{p.name}</span>
                    </span>
                    <span className={styles.rowKind}>{p.kind}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className={styles.rail} style={{ "--p": (active + 1) / n } as React.CSSProperties} aria-hidden>
              <span className={styles.railPlane} style={{ transform: `translateY(${active * 100}%)` }}>
                <PlaneIcon size={26} />
              </span>
            </div>
            </div>
          </div>

          <div className={styles.right}>
            <p className={`pen ${styles.counter}`} aria-live="polite">
              sheet {active + 1} of {n}
            </p>
            <div className={styles.pile}>
              {projects.map((p, i) => (
                <Link
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  className={`${styles.sheet} grid-paper`}
                  data-state={i < active ? "gone" : i === active ? "on" : "under"}
                  style={{ "--depth": i - active, zIndex: n - i } as React.CSSProperties}
                  tabIndex={i === active ? 0 : -1}
                  aria-hidden={i !== active}
                  aria-label={`${p.name}: ${p.summary} Open the project.`}
                >
                  <span className={styles.tape} style={{ background: p.tape }} />
                  <span className={styles.meta}>
                    {p.kind}, {p.year}
                  </span>
                  <span className={styles.art}>
                    <Illustration kind={p.art} />
                  </span>
                  <span className={styles.sheetName}>{p.name}</span>
                  <span className={styles.sheetSummary}>{p.summary}</span>
                  <span className={`pen ${styles.open}`}>click the sheet to open it</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Phones */}
      <div className={`wrap ${styles.mobile}`}>
        <h2 className="section-title">Work</h2>
        {projects.map((p) => (
          <Link key={p.slug} href={`/work/${p.slug}`} className={styles.mCard}>
            <span className={styles.mHead}>
              <span className={`mark ${styles.mName}`} style={{ backgroundImage: `linear-gradient(${p.mark}, ${p.mark})` }}>
                {p.name}
              </span>
              <span className={styles.rowKind}>{p.kind}</span>
            </span>
            <span className={`${styles.mSheet} grid-paper`}>
              <span className={styles.tape} style={{ background: p.tape }} />
              <Illustration kind={p.art} />
              <span className={styles.sheetSummary}>{p.summary}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
