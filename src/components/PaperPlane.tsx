/** A folded paper plane in graph paper, pointing up and to the right. */
export default function PaperPlane({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 320" fill="none" aria-hidden>
      <defs>
        <pattern id="pp-grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" stroke="rgba(42,69,216,0.16)" strokeWidth="0.8" />
        </pattern>
        <linearGradient id="pp-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#c9c2b2" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {/* far wing */}
      <path d="M300 20 150 170 186 196Z" fill="#e4dfd3" stroke="#b7b0a1" strokeWidth="1.2" strokeLinejoin="round" />
      {/* keel */}
      <path d="M300 20 150 170 128 240 170 210Z" fill="#d8d2c4" stroke="#a9a293" strokeWidth="1.2" strokeLinejoin="round" />
      {/* near wing */}
      <path d="M300 20 20 160 150 170Z" fill="#fbfaf6" />
      <path d="M300 20 20 160 150 170Z" fill="url(#pp-grid)" />
      <path d="M300 20 20 160 150 170Z" fill="url(#pp-shade)" stroke="#a9a293" strokeWidth="1.2" strokeLinejoin="round" />
      {/* fold line */}
      <path d="M300 20 150 170" stroke="#8d8676" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M262 52 70 158" stroke="rgba(42,69,216,0.35)" strokeWidth="1" strokeDasharray="3 5" />
    </svg>
  );
}
