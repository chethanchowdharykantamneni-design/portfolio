type Props = { size?: number; className?: string; title?: string };

/** A small line-drawn paper plane, used as the logo and as a cursor-like marker. */
export default function PlaneIcon({ size = 20, className, title }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M2.5 11.2 21.5 3l-6.2 18.2-4-7.2-8.8-2.8Z" fill="#fff" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M21.5 3 11.3 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m11.3 14-.6 5.4 2.6-2" fill="#e4e2dc" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
