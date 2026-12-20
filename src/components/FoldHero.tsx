"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { idCard, projects, site } from "@/content/site";
import PaperPlane from "./PaperPlane";
import styles from "./FoldHero.module.css";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
const LINE_1 = ["every", "idea", "starts", "flat."];
const LINE_2 = ["fold", "it", "with", "care", "and", "it", "flies."];

/**
 * The opening desk. As you scroll, the sheet folds its corners in, narrows into a dart,
 * becomes a paper plane and flies off while a short line of text writes itself.
 */
export default function FoldHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });

      // 1. The desk clears and the sheet straightens.
      tl.to(q("[data-desk='left']"), { xPercent: -90, yPercent: 10, rotate: -14, autoAlpha: 0, duration: 0.12 }, 0)
        .to(q("[data-desk='right']"), { xPercent: 90, yPercent: -10, rotate: 10, autoAlpha: 0, duration: 0.12 }, 0)
        .to(q("[data-desk='low']"), { xPercent: 60, yPercent: 50, rotate: 18, autoAlpha: 0, duration: 0.12 }, 0)
        .to(q("[data-hint]"), { autoAlpha: 0, duration: 0.04 }, 0)
        .to(q("[data-sheet-content]"), { autoAlpha: 0, duration: 0.06 }, 0.05)
        .to(q("[data-sheet]"), { rotate: 0, rotateX: 18, scale: 0.9, xPercent: 0, duration: 0.12 }, 0)

        // 2. The two top corners fold to the centre line.
        .to(q("[data-flap='l']"), { "--turn": 180, duration: 0.14, ease: "power1.inOut" }, 0.12)
        .to(q("[data-flap='r']"), { "--turn": 180, duration: 0.14, ease: "power1.inOut" }, 0.2)

        // 3. It folds in half into a dart…
        .to(q("[data-sheet]"), { rotateY: 72, scaleX: 0.55, rotateX: 8, duration: 0.12, ease: "power1.in" }, 0.36)
        .to(q("[data-sheet]"), { autoAlpha: 0, duration: 0.03 }, 0.47)
        .fromTo(
          q("[data-plane]"),
          { autoAlpha: 0, x: 0, y: 0, rotate: -45, scale: 0.6 },
          { autoAlpha: 1, rotate: -30, scale: 0.8, duration: 0.05 },
          0.46,
        )
        .fromTo(q("[data-plane-shadow]"), { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 0.05 }, 0.46)

        // 4. …and flies.
        .to(q("[data-plane]"), { x: "18vw", y: "-8vh", rotate: 4, scale: 1.25, duration: 0.18, ease: "sine.inOut" }, 0.51)
        .to(q("[data-plane-shadow]"), { x: "14vw", y: "8vh", scale: 1.4, autoAlpha: 0.35, duration: 0.18, ease: "sine.inOut" }, 0.51)
        .to(q("[data-plane]"), { x: "70vw", y: "-75vh", rotate: -14, scale: 0.6, duration: 0.2, ease: "power2.in" }, 0.69)
        .to(q("[data-plane-shadow]"), { x: "60vw", y: "-10vh", scale: 0.6, autoAlpha: 0, duration: 0.2, ease: "power2.in" }, 0.69);

      // Words write themselves in while it flies.
      const words = q("[data-word]");
      words.forEach((w, i) => {
        tl.fromTo(w, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.03, ease: "power2.out" }, 0.5 + i * 0.03);
      });
      tl.to(q("[data-kinetic]"), { autoAlpha: 0, y: -30, duration: 0.06 }, 0.92);
      // The desk turns into the page.
      tl.to(q("[data-fade]"), { autoAlpha: 1, duration: 0.1 }, 0.88);
    }, el);

    return () => ctx.revert();
  }, []);

  const count = WORDS[projects.length - 1] ?? String(projects.length);

  return (
    <section ref={root} className={styles.track} aria-label="Introduction">
      <div className={styles.sticky}>
        <div className={styles.desk} aria-hidden />

        {/* Things on the desk */}
        <Link href="#about" className={styles.idWrap} data-desk="left" aria-label="About me">
          <span className={styles.strap} />
          <span className={styles.clip} />
          <span className={styles.card}>
            <span className={styles.cardHead}>{idCard.college}</span>
            <span className={styles.photo}>
              <Image src={site.photo} alt="" fill sizes="96px" priority />
            </span>
            <span className={styles.cardName}>{site.name}</span>
            <span className={styles.cardLine}>{idCard.line1}</span>
            <span className={styles.cardLine}>{idCard.line2}</span>
          </span>
        </Link>

        <Link href="#work" className={styles.stack} data-desk="right" aria-label="See my work">
          <span className={styles.stackCard} />
          <span className={styles.stackCard} />
          <span className={`${styles.stackCard} ${styles.stackTop}`}>
            <span className={styles.stackTitle}>Work</span>
            <span className={styles.stackSub}>{count[0].toUpperCase() + count.slice(1)} things I made</span>
            <span className={`pen ${styles.stackLook}`}>have a look</span>
          </span>
        </Link>

        <Link href="#contact" className={styles.pen} data-desk="right" aria-label="Write me a letter">
          <span className={styles.penCap} />
          <span className={styles.penBody} />
          <span className={styles.penTip} />
        </Link>

        <div className={styles.note} data-desk="low">
          <p className="pen">
            psst!
            <br />
            click the things on my desk to find your way
          </p>
          <svg width="44" height="24" viewBox="0 0 44 24" aria-hidden>
            <path d="M2 4c10 14 24 16 38 10m0 0-7-6m7 6-8 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>

        {/* The sheet */}
        <div className={styles.sheetStage}>
          <div className={styles.sheet} data-sheet>
            <div className={`${styles.base} grid-paper`} />
            <div className={styles.flap} data-flap="l">
              <div className={`${styles.face} grid-paper`} />
              <div className={styles.back} />
            </div>
            <div className={`${styles.flap} ${styles.flapR}`} data-flap="r">
              <div className={`${styles.face} grid-paper`} />
              <div className={styles.back} />
            </div>

            <div className={styles.content} data-sheet-content>
              <span className={styles.meta}>Portfolio, {site.year}</span>
              <p className={`pen ${styles.hi}`}>hi, I&apos;m</p>
              <h1 className={styles.name}>
                <span>K. Chethan</span>
                <span className={styles.underline}>Chowdhary</span>
              </h1>
              <p className={styles.tag}>{site.tagline}</p>
              <svg className={styles.doodle} viewBox="0 0 260 90" aria-hidden>
                <path
                  d="M4 80c30-4 52-26 84-22s46 22 78 8 40-42 60-50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeDasharray="2 6"
                  strokeLinecap="round"
                />
                <path d="m216 22 22-10-8 22-4-8-10-4Z" fill="#fff" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
              <span className={styles.city}>{site.city}, India</span>
              <span className={`pen ${styles.fold}`} data-hint>
                scroll to fold me ↓
              </span>
            </div>
          </div>
        </div>

        <div className={styles.planeShadow} data-plane-shadow aria-hidden />
        <div className={styles.plane} data-plane aria-hidden>
          <PaperPlane />
        </div>

        <p className={styles.kinetic} data-kinetic aria-label={`${LINE_1.join(" ")} ${LINE_2.join(" ")}`}>
          <span className={styles.line} aria-hidden>
            {LINE_1.map((w, i) => (
              <span key={i} data-word className={styles.word}>
                {w}
              </span>
            ))}
          </span>
          <span className={styles.line} aria-hidden>
            {LINE_2.map((w, i) => (
              <span key={i} data-word className={`${styles.word} ${i >= 4 ? styles.strong : ""}`}>
                {w}
              </span>
            ))}
          </span>
        </p>

        <div className={styles.fadeToPage} data-fade aria-hidden />
      </div>
    </section>
  );
}
