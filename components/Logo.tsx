import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
      <rect width="44" height="44" rx="12" fill="#0a1d37" />
      <path d="M9.5 23.4 22 12l12.5 11.4" fill="none" stroke="#e4b95a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.2 21.6V31c0 .8.6 1.4 1.4 1.4h14.8c.8 0 1.4-.6 1.4-1.4v-9.4" fill="none" stroke="#fffdf8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.2 26.3h7.6M18.2 29.3h4.7" stroke="#e4b95a" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link href="/" aria-label="Jersey Home Cash Buyer home" className="flex items-center gap-2.5">
      <LogoMark className={compact ? "h-8 w-8" : "h-10 w-10"} />
      <span className="leading-none">
        <span className={`block text-[15px] font-extrabold tracking-tight sm:text-base ${light ? "text-white" : "text-ink"}`}>
          Jersey Home
        </span>
        <span className={`mt-0.5 block text-[10.5px] font-bold uppercase tracking-[0.2em] ${light ? "text-gold-2" : "text-gold"}`}>
          Cash Buyer
        </span>
      </span>
    </Link>
  );
}
