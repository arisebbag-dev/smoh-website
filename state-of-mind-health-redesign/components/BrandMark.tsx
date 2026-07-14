import Link from "next/link";

export function BrandSymbol({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      aria-hidden="true"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="1.5" opacity=".35" />
      <path
        d="M14.5 31.2c4.3-12.6 13.2-18.3 27-17.2-1.1 13.3-7.6 22.1-19.6 26.3"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M16.2 37.9c8.7-1.4 15.8-5.8 21.2-13.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity=".78"
      />
      <circle cx="18.4" cy="38.1" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function BrandMark({
  inverse = false,
  compact = false,
  className = "",
}: {
  inverse?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="State of Mind Health — home"
      className={`group inline-flex items-center gap-3 ${inverse ? "text-ivory" : "text-evergreen-deep"} ${className}`}
    >
      <BrandSymbol className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:rotate-6" />
      {!compact && (
        <span className="leading-none">
          <span className="block font-serif text-[1.35rem] tracking-[-0.035em] sm:text-[1.48rem]">
            State of Mind
          </span>
          <span
            className={`mt-1 block font-sans text-[0.61rem] font-semibold uppercase tracking-[0.24em] ${
              inverse ? "text-ivory/60" : "text-bronze"
            }`}
          >
            Health Psychiatry
          </span>
        </span>
      )}
    </Link>
  );
}
