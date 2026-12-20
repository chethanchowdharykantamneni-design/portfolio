"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import PlaneIcon from "./PlaneIcon";
import styles from "./Header.module.css";

const SECTIONS = ["work", "about", "contact"] as const;

function useClock() {
  const [now, setNow] = useState<{ time: string; day: boolean } | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: site.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => {
      const time = fmt.format(new Date());
      const hour = Number(time.slice(0, 2));
      setNow({ time, day: hour >= 6 && hour < 18 });
    };
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const clock = useClock();
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const isFlat = pathname === "/flat";
  const base = isFlat ? "/flat" : "/";
  const onWorkPage = pathname.startsWith("/work/");

  // Underline the section in view.
  useEffect(() => {
    if (onWorkPage) {
      setActive("work");
      return;
    }
    setActive(null);
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        let best: string | null = null;
        let bestRatio = 0;
        visible.forEach((r, id) => {
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        });
        setActive(best);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname, onWorkPage]);

  // "F" folds or flattens the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "f" && e.key !== "F") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable='true']")) return;
      router.push(isFlat ? "/" : "/flat");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFlat, router]);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [menuOpen]);

  const links = SECTIONS.map((id) => (
    <Link
      key={id}
      href={`${base}#${id}`}
      className={styles.link}
      aria-current={active === id ? "true" : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {id[0].toUpperCase() + id.slice(1)}
    </Link>
  ));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href={base} className={styles.brand} aria-label={`${site.name}, home`}>
          <PlaneIcon size={20} />
          <span>{site.name}</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {links}
        </nav>

        <div className={styles.right}>
          <span
            className={styles.clock}
            aria-label={clock ? `${clock.day ? "Daytime" : "Night"} in ${site.city}, ${clock.time}` : undefined}
          >
            <span className={clock?.day === false ? styles.moon : styles.sun} aria-hidden />
            <span className={styles.city}>{site.city}</span>
            <span className={styles.time}>{clock?.time ?? "--:--"}</span>
          </span>
          <Link href={isFlat ? "/" : "/flat"} className={styles.flat} title={isFlat ? "Fold it back (F)" : "Lay it flat (F)"}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
              {isFlat ? (
                <path d="M2 13 8 3l6 10H2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              ) : (
                <>
                  <rect x="2" y="2.5" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M6 2.5v11M2 6.5h4" stroke="currentColor" strokeWidth="1.4" />
                </>
              )}
            </svg>
            <span className={styles.flatLabel}>{isFlat ? "Fold it back" : "Lay it flat"}</span>
            <kbd className={styles.kbd}>F</kbd>
          </Link>
          <button
            type="button"
            className={styles.burger}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={styles.menu} data-open={menuOpen} hidden={!menuOpen}>
        <nav aria-label="Mobile">{links}</nav>
        <p className="pen">{site.tagline}</p>
      </div>
    </header>
  );
}
