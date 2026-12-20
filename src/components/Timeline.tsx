"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { timeline } from "@/content/site";
import styles from "./Timeline.module.css";

const TILTS = [-3, 2.5, -1.5, 3, -2.5, 2];

/** "The flight so far": index cards pinned along a flight path. Click the mat for a gust of wind. */
export default function Timeline() {
  const board = useRef<HTMLDivElement>(null);
  const n = timeline.length;

  const spots = timeline.map((_, i) => ({
    left: n === 1 ? 0 : (i / (n - 1)) * 80,
    top: i % 2 === 0 ? 30 + (i % 4 === 0 ? 0 : 30) : 230,
  }));

  const wind = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-card]")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = board.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const fromX = e.clientX - rect.left;
    el.querySelectorAll<HTMLElement>("[data-card]").forEach((card, i) => {
      const c = card.getBoundingClientRect();
      const dir = c.left + c.width / 2 - rect.left > fromX ? 1 : -1;
      gsap.fromTo(
        card,
        { x: 0, y: 0, rotate: 0 },
        {
          keyframes: [
            { x: dir * gsap.utils.random(20, 46), y: gsap.utils.random(-26, 6), rotate: dir * gsap.utils.random(5, 14), duration: 0.28, ease: "power2.out" },
            { x: 0, y: 0, rotate: 0, duration: 1.3, ease: "elastic.out(1, 0.35)" },
          ],
          delay: i * 0.03,
          overwrite: true,
        },
      );
    });
  };

  return (
    <div className={`wrap ${styles.timeline}`}>
      <div className={styles.head}>
        <h3 className={`section-title ${styles.title}`}>The flight so far</h3>
        <p className={`pen ${styles.hint}`}>click the mat to make some wind</p>
      </div>

      <div ref={board} className={styles.board} onClick={wind}>
        <svg className={styles.path} viewBox="0 0 100 560" preserveAspectRatio="none" aria-hidden>
          <polyline
            points={spots.map((s) => `${s.left + 9},${s.top + 90}`).join(" ")}
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="3"
            strokeDasharray="0 10"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className={styles.list}>
          {timeline.map((m, i) => (
            <li
              key={m.title}
              className={styles.slot}
              style={{ "--left": `${spots[i].left}%`, "--top": `${spots[i].top}px`, "--tilt": `${TILTS[i % TILTS.length]}deg` } as React.CSSProperties}
            >
              <article className={styles.card} data-card>
                <span className={styles.tab} style={{ background: m.color }} aria-hidden />
                <p className={styles.top}>
                  <span className="pen">{m.date}</span>
                  <span className={m.status === "DONE" ? styles.done : styles.next}>{m.status}</span>
                </p>
                <h4 className={styles.cardTitle}>{m.title}</h4>
                <p className={styles.text}>{m.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
