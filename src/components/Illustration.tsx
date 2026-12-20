import type { Illustration as Kind } from "@/content/site";

const INK = "#2a45d8";
const pen = { fontFamily: "var(--font-pen)", fill: INK } as const;
const line = { fill: "none", stroke: INK, strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const soft = "rgba(42,69,216,0.12)";

/** Hand-drawn style line art, one per project, drawn in blue pen. */
export default function Illustration({ kind, className }: { kind: Kind; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 260" role="img" aria-label={LABELS[kind]}>
      {ART[kind]}
    </svg>
  );
}

const LABELS: Record<Kind, string> = {
  vaaniform: "Sketch of a phone form being filled by voice",
  cyberlink: "Sketch of case files linked by lines",
  scamkavach: "Sketch of a shield blocking a scam message",
  discovery: "Sketch of handmade products on cards",
};

const ART: Record<Kind, React.ReactNode> = {
  vaaniform: (
    <g>
      {/* phone */}
      <rect x="120" y="22" width="130" height="220" rx="18" {...line} />
      <path d="M168 36h34" {...line} />
      <text x="138" y="72" fontSize="17" {...pen}>
        Name
      </text>
      <rect x="138" y="80" width="94" height="22" rx="5" fill={soft} stroke={INK} strokeWidth="1.6" />
      <text x="145" y="96" fontSize="14" {...pen}>
        Lakshmi
      </text>
      <text x="138" y="126" fontSize="17" {...pen}>
        Village
      </text>
      <rect x="138" y="134" width="94" height="22" rx="5" fill="none" stroke={INK} strokeWidth="1.6" />
      <path d="M146 145h28" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 4" />
      {/* mic button */}
      <circle cx="185" cy="200" r="20" fill={INK} />
      <rect x="180" y="188" width="10" height="16" rx="5" fill="#fff" />
      <path d="M176 199a9 9 0 0 0 18 0M185 208v5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* sound waves */}
      <path d="M270 96c10 10 10 30 0 40M286 86c16 16 16 44 0 60M302 76c22 22 22 58 0 80" {...line} />
      <text x="282" y="214" fontSize="20" {...pen}>
        just say it
      </text>
      <path d="M300 190c-10-14-28-16-44-8" {...line} strokeWidth="1.6" />
      <path d="m262 176-7 6 9 3" {...line} strokeWidth="1.6" />
      {/* speech bubble */}
      <path d="M20 70h78a10 10 0 0 1 10 10v30a10 10 0 0 1-10 10H52l-14 14v-14H20a10 10 0 0 1-10-10V80a10 10 0 0 1 10-10Z" {...line} fill={soft} />
      <text x="24" y="102" fontSize="16" {...pen}>
        Lakshmi
      </text>
    </g>
  ),
  cyberlink: (
    <g>
      {[
        [30, 30, "Case 14"],
        [270, 24, "Case 27"],
        [40, 170, "Case 09"],
        [270, 172, "Case 31"],
      ].map(([x, y, label]) => (
        <g key={label as string}>
          <rect x={x as number} y={y as number} width="100" height="62" rx="4" fill="#fff" stroke={INK} strokeWidth="2" />
          <path d={`M${(x as number) + 10} ${(y as number) - 8}h30l6 8`} {...line} strokeWidth="1.8" />
          <text x={(x as number) + 12} y={(y as number) + 26} fontSize="17" {...pen}>
            {label}
          </text>
          <path d={`M${(x as number) + 12} ${(y as number) + 40}h60M${(x as number) + 12} ${(y as number) + 50}h40`} stroke={INK} strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
        </g>
      ))}
      {/* links */}
      <path d="M130 62 C 170 80, 180 110, 196 124M270 56 C 240 80, 220 104, 206 124M140 200 C 170 180, 182 150, 196 140M270 202 C 240 180, 222 154, 208 140" stroke="#e0533a" strokeWidth="2" fill="none" strokeDasharray="5 5" strokeLinecap="round" />
      <circle cx="201" cy="132" r="15" fill="#fff" stroke="#e0533a" strokeWidth="2.4" />
      <circle cx="201" cy="132" r="5" fill="#e0533a" />
      <text x="166" y="246" fontSize="19" {...pen}>
        what links them?
      </text>
    </g>
  ),
  scamkavach: (
    <g>
      {/* message */}
      <path d="M24 40h170a12 12 0 0 1 12 12v58a12 12 0 0 1-12 12H70l-18 18v-18H24a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12Z" {...line} fill="#fff" />
      <text x="28" y="72" fontSize="17" {...pen}>
        You won ₹10,00,000!
      </text>
      <text x="28" y="98" fontSize="16" {...pen} opacity="0.7">
        click: bit.ly/claim-now
      </text>
      <path d="M30 104 190 64" stroke="#e0533a" strokeWidth="2.4" strokeLinecap="round" />
      {/* shield */}
      <path d="M290 40c26 12 48 14 72 10v66c0 50-34 78-72 96-38-18-72-46-72-96V50c24 4 46 2 72-10Z" {...line} fill={soft} />
      <path d="m262 130 20 20 40-44" {...line} strokeWidth="4" />
      <text x="40" y="200" fontSize="20" {...pen}>
        stop. check. then click.
      </text>
      <path d="M40 212c50 8 110 6 168-2" {...line} strokeWidth="1.6" />
    </g>
  ),
  discovery: (
    <g>
      {/* three product cards */}
      <g transform="rotate(-6 90 130)">
        <rect x="30" y="60" width="110" height="140" rx="6" {...line} fill="#fff" />
        <path d="M58 140c0-26 54-26 54 0v26H58Z" {...line} fill={soft} />
        <path d="M70 140c0-12 30-12 30 0" {...line} />
        <text x="46" y="188" fontSize="16" {...pen}>
          clay pot
        </text>
      </g>
      <g>
        <rect x="150" y="40" width="110" height="140" rx="6" {...line} fill="#fff" />
        <path d="M172 70h66v60h-66zM172 90h66M190 70v60" {...line} />
        <text x="168" y="166" fontSize="16" {...pen}>
          hand-bound
        </text>
      </g>
      <g transform="rotate(7 320 130)">
        <rect x="270" y="64" width="110" height="140" rx="6" {...line} fill="#fff" />
        <circle cx="325" cy="118" r="26" {...line} fill={soft} />
        <path d="M312 118c4 8 22 8 26 0" {...line} />
        <text x="292" y="190" fontSize="16" {...pen}>
          local maker
        </text>
      </g>
      {/* heart + tag */}
      <path d="M205 214c-14-10-22-18-22-28a10 10 0 0 1 22-4 10 10 0 0 1 22 4c0 10-8 18-22 28Z" fill="#e0533a" stroke="#e0533a" strokeWidth="1.6" strokeLinejoin="round" />
      <text x="96" y="250" fontSize="18" {...pen}>
        hard to find, easy to love
      </text>
    </g>
  ),
};
