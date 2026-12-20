"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { statement, statementSub } from "@/content/site";
import PlaneIcon from "./PlaneIcon";
import styles from "./Statement.module.css";

gsap.registerPlugin(ScrollTrigger);

const VB_W = 1200;
const VB_H = 760;
const TRAIL = "M40 700 C 20 560, 10 380, 70 250 S 250 40, 470 60 S 760 160, 860 120 S 1080 30, 1160 90";

/** The headline, with the plane drawing a dotted trail over it as you scroll. */
export default function Statement() {
  const root = useRef<HTMLElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const reveal = useRef<SVGPathElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = root.current;
    const path = trail.current;
    const mask = reveal.current;
    const p = plane.current;
    if (!section || !path || !mask || !p) return;

    const len = path.getTotalLength();
    mask.style.strokeDasharray = `${len}`;

    const place = (progress: number) => {
      const at = Math.max(0.001, progress) * len;
      mask.style.strokeDashoffset = `${len - at}`;
      const { width, height } = section.getBoundingClientRect();
      const sx = width / VB_W;
      const sy = height / VB_H;
      const a = path.getPointAtLength(at);
      const b = path.getPointAtLength(Math.min(len, at + 2));
      const angle = (Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180) / Math.PI;
      p.style.transform = `translate(${a.x * sx}px, ${a.y * sy}px) translate(-50%, -50%) rotate(${angle + 45}deg)`;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      place(1);
      return;
    }

    place(0);
    const st = ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      end: "bottom 25%",
      scrub: 0.5,
      onUpdate: (self) => place(self.progress),
      onRefresh: (self) => place(self.progress),
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={root} className={styles.statement} aria-label="What I do">
      <svg className={styles.svg} viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none" aria-hidden>
        <defs>
          <mask id="trail-mask" maskUnits="userSpaceOnUse">
            <path ref={reveal} d={TRAIL} fill="none" stroke="#fff" strokeWidth="24" />
          </mask>
        </defs>
        <path
          ref={trail}
          d={TRAIL}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="0 14"
          vectorEffect="non-scaling-stroke"
          mask="url(#trail-mask)"
        />
      </svg>
      <div ref={plane} className={styles.plane} aria-hidden>
        <PlaneIcon size={44} />
      </div>

      <div className="wrap">
        <h2 className={styles.headline}>
          {statement.map((part, i) =>
            part.mark ? (
              <span key={i} className={`mark mark-${part.mark}`}>
                {part.text}
              </span>
            ) : (
              <span key={i}>{part.text}</span>
            ),
          )}
        </h2>
        <hr className={styles.rule} />
        <p className={styles.sub}>{statementSub}</p>
      </div>
    </section>
  );
}
