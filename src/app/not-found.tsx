import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="wrap" style={{ minHeight: "80vh", paddingTop: "calc(var(--header-h) + 100px)" }}>
      <p className="pen" style={{ fontSize: 20 }}>this sheet blew away</p>
      <h1 className="section-title" style={{ margin: "12px 0 24px" }}>
        Page not found.
      </h1>
      <Link href="/" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
        Back to the desk
      </Link>
    </main>
  );
}
