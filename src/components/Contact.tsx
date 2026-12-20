"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import PlaneIcon from "./PlaneIcon";
import styles from "./Contact.module.css";

/** "Write me a letter": a letter you fill in, which folds into an airmail envelope and opens your mail app. */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [date, setDate] = useState("");
  const message = useRef<HTMLTextAreaElement>(null);
  const from = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const d = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: site.timeZone })
      .format(new Date())
      .toUpperCase();
    setDate(d);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      const t = document.createElement("textarea");
      t.value = site.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = message.current?.value.trim() ?? "";
    const name = from.current?.value.trim() ?? "";
    if (!text) {
      setError("Write a few words first.");
      message.current?.focus();
      return;
    }
    setError("");
    setSent(true);
    const subject = name ? `A letter from ${name}` : "A letter from your portfolio";
    const body = `Dear ${site.shortName},\n\n${text}\n\nfrom,\n${name || "a visitor"}`;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => {
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      },
      reduce ? 0 : 1100,
    );
    window.setTimeout(() => setSent(false), 4500);
  };

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.left}>
          <p className={`pen ${styles.kicker}`}>last stop</p>
          <h2 id="contact-title" className={styles.title}>
            Write me
            <br />a letter.
          </h2>
          <p className={styles.lede}>Every project starts as a flat idea. Let&apos;s fold the next one together.</p>
          <hr className={styles.rule} />
          <p className={styles.small}>Or write to me directly</p>
          <div className={styles.emailRow}>
            <a href={`mailto:${site.email}`} className={styles.email}>
              {site.email}
            </a>
            <button type="button" className={styles.copy} onClick={copy}>
              {copied ? "Copied!" : "Copy address"}
            </button>
            <span className="visually-hidden" aria-live="polite">
              {copied ? "Email address copied" : ""}
            </span>
          </div>
          <div className={styles.socials}>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden>↗</span>
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden>↗</span>
            </a>
          </div>
        </div>

        <form className={styles.post} onSubmit={send} data-sent={sent} noValidate>
          <div className={styles.letter}>
            <p className={`pen ${styles.dear}`}>Dear {site.shortName},</p>
            <label className="visually-hidden" htmlFor="letter-message">
              Your message
            </label>
            <textarea
              id="letter-message"
              ref={message}
              className={`pen ${styles.message}`}
              placeholder="I saw your work and wanted to say…"
              rows={4}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "letter-error" : undefined}
            />
            <p className={`pen ${styles.from}`}>
              <label htmlFor="letter-from">from,</label>
              <input id="letter-from" ref={from} className="pen" placeholder="your name" autoComplete="name" />
            </p>
          </div>

          <div className={styles.envelope}>
            <span className={styles.flap} aria-hidden />
            <span className={styles.airmail} aria-hidden>
              PAR AVION
              <br />
              BY AIR MAIL
            </span>
            <span className={styles.stamp} aria-hidden>
              <PlaneIcon size={26} />
              <span>₹5</span>
            </span>
            <span className={styles.postmark} aria-hidden>
              <span>{site.city.toUpperCase()}</span>
              <span>{date}</span>
            </span>
            <p className={`pen ${styles.address}`}>
              {site.name}
              <br />
              {site.city}, India
            </p>
            <div className={styles.sendRow}>
              <button type="submit" className={styles.send}>
                <PlaneIcon size={16} /> Fold and send
              </button>
              <span className={styles.sendNote}>
                {error ? (
                  <span id="letter-error" role="alert" className={styles.error}>
                    {error}
                  </span>
                ) : sent ? (
                  <span role="status">Opening your mail app…</span>
                ) : (
                  "Opens your mail app with this letter inside."
                )}
              </span>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
