import Image from "next/image";
import Link from "next/link";
import { about, idCard, site } from "@/content/site";
import Draggable from "./Draggable";
import PlaneIcon from "./PlaneIcon";
import Timeline from "./Timeline";
import styles from "./About.module.css";

/** The green cutting mat: notes, a photo and a ticket you can move around, then the timeline. */
export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={`wrap ${styles.head}`}>
        <h2 id="about-title" className={`section-title ${styles.title}`}>
          About me
        </h2>
        <p className={`pen ${styles.hint}`}>this is my desk. pick things up and move them around</p>
      </div>

      <div className={`wrap ${styles.desk}`}>
        <Draggable className={`${styles.item} ${styles.notebook}`} rotate={-1.2} label="Note: hello">
          <p className={`pen ${styles.hello}`}>hello!</p>
          {about.paragraphs.map((para, i) => (
            <p key={i} className={styles.para}>
              {para.map((part, j) =>
                part.mark ? (
                  <span key={j} className="mark mark-yellow">
                    {part.text}
                  </span>
                ) : (
                  <span key={j}>{part.text}</span>
                ),
              )}
            </p>
          ))}
          <p className={`pen ${styles.sign}`}>{site.shortName}</p>
        </Draggable>

        <Draggable className={`${styles.item} ${styles.polaroid}`} rotate={3} label="Photo of Chethan">
          <span className={styles.tapePink} aria-hidden />
          <span className={styles.photo}>
            <Image src={site.photo} alt={`${site.name}, portrait`} fill sizes="(max-width: 820px) 70vw, 220px" draggable={false} />
          </span>
          <span className={`pen ${styles.caption}`}>college, {site.year}</span>
        </Draggable>

        <Draggable className={`${styles.item} ${styles.sticky} ${styles.pink}`} rotate={-3} label="Note: what I study">
          Studying <b>CS (AI)</b> at <b>{idCard.college}</b>
        </Draggable>

        <Draggable className={`${styles.item} ${styles.sticky} ${styles.yellow}`} rotate={4} label="Note: where I'm from">
          From <b>{about.from}</b>, living in <b>{about.living}</b>
        </Draggable>

        <Draggable className={`${styles.item} ${styles.sticky} ${styles.mint}`} rotate={-2} label="Note: communities">
          Part of the
          <ul className={styles.communities}>
            {about.communities.map((c) => (
              <li key={c}>
                <b>{c}</b>
              </li>
            ))}
          </ul>
          communities
        </Draggable>

        <Draggable className={`${styles.item} ${styles.legal}`} rotate={-2.5} label="List: learning now">
          <p className={styles.legalTitle}>Learning now</p>
          <ul>
            {about.learning.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Draggable>

        <Draggable className={`${styles.item} ${styles.ticket}`} rotate={-4} label="Ticket: next stop">
          <span className={styles.ticketMain}>
            <span className={styles.ticketSmall}>{about.ticket.small}</span>
            <span className={styles.ticketTitle}>{about.ticket.title}</span>
            <span className={styles.ticketSmall}>{about.ticket.sub}</span>
          </span>
          <span className={`pen ${styles.ticketStub}`}>
            next
            <br />
            stop
          </span>
        </Draggable>

        <Draggable className={`${styles.item} ${styles.sticker}`} rotate={8} label="Sticker: VaaniForm">
          <Link href={about.sticker.href} className={styles.stickerLink} draggable={false}>
            <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden>
              <circle cx="32" cy="32" r="26" fill="#2a45d8" />
              <rect x="26" y="16" width="12" height="22" rx="6" fill="#fff" />
              <path d="M20 32a12 12 0 0 0 24 0M32 44v6M25 50h14" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
            <span className="pen">{about.sticker.label}!</span>
          </Link>
        </Draggable>

        <span className={styles.trail} aria-hidden>
          <PlaneIcon size={34} />
        </span>
      </div>

      <Timeline />
    </section>
  );
}
