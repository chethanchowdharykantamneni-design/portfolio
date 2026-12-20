import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import Illustration from "@/components/Illustration";
import styles from "./project.module.css";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.intro,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.name, description: p.intro, url: `/work/${p.slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main" tabIndex={-1} className={styles.page}>
      <article className="wrap">
        <Link href="/#work" className={styles.back}>
          <span aria-hidden>←</span> Back to all work
        </Link>

        <header className={styles.hero}>
          <div>
            <p className={styles.meta}>
              {p.kind}, {p.year}
              {p.role ? ` · ${p.role}` : ""}
            </p>
            <h1 className={styles.title}>{p.name.replace(/-/g, "\u2011")}</h1>
            <p className={styles.intro}>{p.intro}</p>
            <div className={styles.actions}>
              {p.github && (
                <a href={p.github} className={styles.btn} target="_blank" rel="noopener noreferrer">
                  Read the code on GitHub
                </a>
              )}
              {p.live && (
                <a href={p.live} className={p.github ? styles.btnGhost : styles.btn} target="_blank" rel="noopener noreferrer">
                  See it live ↗
                </a>
              )}
              {p.note && <p className={`pen ${styles.note}`}>{p.note}</p>}
            </div>
          </div>

          <div className={`${styles.sheet} grid-paper`}>
            <span className={styles.tape} style={{ background: p.tape }} />
            <Illustration kind={p.art} />
          </div>
        </header>

        <div className={styles.details}>
          <section>
            <h2 className={styles.h2}>What it does</h2>
            <ul className={styles.does}>
              {p.does.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
          {p.madeWith.length > 0 && (
            <section>
              <h2 className={styles.h2}>Made with</h2>
              <ul className={styles.made}>
                {p.madeWith.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <Link href={`/work/${next.slug}`} className={styles.next}>
          <span className="pen">next sheet</span>
          <span className={styles.nextName}>
            {next.name} <span aria-hidden>→</span>
          </span>
        </Link>
      </article>
    </main>
  );
}
