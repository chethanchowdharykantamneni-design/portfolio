"use client";

import { usePathname } from "next/navigation";
import { projects, site } from "@/content/site";
import styles from "./Footer.module.css";

function sheetName(pathname: string) {
  if (pathname === "/") return "Home";
  if (pathname === "/flat") return "Home, laid flat";
  const p = projects.find((x) => pathname === `/work/${x.slug}`);
  return p ? p.name : "Lost sheet";
}

/** The footer is drawn like an engineering drawing's title block. */
export default function Footer() {
  const pathname = usePathname();

  const toTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer className={styles.footer}>
      <svg className={styles.torn} viewBox="0 0 1440 24" preserveAspectRatio="none" aria-hidden>
        <path
          d="M0 24V9l24 3 18-5 30 4 22-6 26 7 20-4 34 3 16-6 28 5 24-2 20 5 30-7 22 4 26-3 18 6 30-5 24 2 22-4 28 6 20-5 30 3 16-4 26 5 24-6 20 4 32-2 18 5 26-6 22 3 30-2 20 5 24-7 28 4 18-2 26 5 22-4 30 3 20-5 24 6 28-4 16 2 30-5 22 4 26-2 20 6 28-6 24 3 18-2 30 5 22-4 26 3 24-5 20 6 28-4 22 2 30-5 18 4 26-3 22 5 24-2V24Z"
          fill="currentColor"
        />
      </svg>
      <div className="wrap">
        <div className={styles.block} role="group" aria-label="Title block">
          <div className={`${styles.cell} ${styles.title}`}>
            <span className={styles.label}>Title</span>
            <strong>Portfolio of {site.name}</strong>
          </div>
          <div className={styles.cell}>
            <span className={styles.label}>Drawn by</span>
            {site.name}
          </div>
          <div className={styles.cell}>
            <span className={styles.label}>Sheet</span>
            {sheetName(pathname)}
          </div>

          <div className={`${styles.cell} ${styles.wide}`}>
            <span className={styles.label}>Write to</span>
            <a href={`mailto:${site.email}`} className={styles.a}>
              {site.email}
            </a>
          </div>
          <div className={styles.cell}>
            <span className={styles.label}>Elsewhere</span>
            <span className={styles.row}>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className={styles.a}>
                GitHub
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={styles.a}>
                LinkedIn
              </a>
            </span>
          </div>
          <div className={styles.cell}>
            <span className={styles.label}>Location</span>
            {site.city}, India
          </div>

          <div className={`${styles.cell} ${styles.wide}`}>
            <span className={styles.label}>Built with</span>
            Next.js, GSAP and Lenis
          </div>
          <div className={styles.cell}>
            <span className={styles.label}>Scale</span>
            1 : 1
          </div>
          <div className={styles.cell}>
            <span className={styles.label}>Date</span>
            {site.year}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className="pen">thanks for reading all the way down</p>
          <a href="#main" onClick={toTop} className={styles.a}>
            Back to the top
          </a>
        </div>
      </div>
    </footer>
  );
}
