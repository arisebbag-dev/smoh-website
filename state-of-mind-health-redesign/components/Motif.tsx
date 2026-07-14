/**
 * "The Complete Picture" signature motif: fine converging strands representing
 * the inputs of a complete evaluation (history, health, labs, life context)
 * meeting in a single point. Decorative only — hidden from assistive tech.
 */
export function Motif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 200"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <path d="M0 20 C 180 20, 300 96, 468 100" stroke="#7E9483" strokeWidth="1" opacity="0.55" />
      <path d="M0 70 C 190 66, 310 98, 468 100" stroke="#2C6353" strokeWidth="1" opacity="0.5" />
      <path d="M0 130 C 190 134, 310 102, 468 100" stroke="#C4A96B" strokeWidth="1" opacity="0.6" />
      <path d="M0 180 C 180 180, 300 104, 468 100" stroke="#1E4D40" strokeWidth="1" opacity="0.45" />
      <circle cx="468" cy="100" r="3.5" fill="#1E4D40" opacity="0.8" />
      <circle cx="468" cy="100" r="8" stroke="#96762F" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

/** Compact vertical variant for page headers. */
export function MotifMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
      <path d="M6 10 C 24 12, 36 24, 46 28" stroke="#7E9483" strokeWidth="1.2" opacity="0.7" />
      <path d="M4 28 C 20 28, 34 28, 46 28" stroke="#2C6353" strokeWidth="1.2" opacity="0.7" />
      <path d="M6 46 C 24 44, 36 32, 46 28" stroke="#C4A96B" strokeWidth="1.2" opacity="0.8" />
      <circle cx="46" cy="28" r="2.5" fill="#1E4D40" />
    </svg>
  );
}
