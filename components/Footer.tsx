import Link from "next/link";
import { Logo } from "@/components/Logo";
import { FOOTER_COUNTIES, FOOTER_RESOURCES, FOOTER_SERVICES, SITE } from "@/lib/site";

export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.15fr_0.9fr_0.9fr_0.8fr] lg:gap-10">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-6 text-paper/70">
            We buy houses, condos, townhomes, and multi-family properties as-is for cash in every New Jersey county.
            No repairs, no agent commissions, no showings, and no financing contingency.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["21 counties", "564 municipalities", "All property types", "As-is"].map((t) => (
              <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold text-paper/80">
                {t}
              </span>
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-paper/45">
            Jersey Home Cash Buyer is a direct cash buyer, not a law firm, tax advisor, or licensed real estate brokerage.
            Offers are subject to property review, clear title, and closing requirements.
          </p>
        </div>
        <div>
          <h2 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold-2">Sell your house</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FOOTER_SERVICES.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-paper/72 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services/" className="font-bold text-gold-2 hover:text-white">
                All services →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold-2">Counties</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FOOTER_COUNTIES.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-paper/72 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/counties/" className="font-bold text-gold-2 hover:text-white">
                All 21 counties →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold-2">Resources</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {FOOTER_RESOURCES.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="text-paper/72 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-white/12 bg-white/5 p-4">
            <p className="display text-xl text-white">Ready to see your number?</p>
            <p className="mt-1 text-xs leading-5 text-paper/65">No obligation. No pressure. No fees.</p>
            <a href="#offer" className="btn btn-gold mt-3 w-full !py-2.5 !text-sm">
              Get My Cash Offer
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-5 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy/" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms/" className="hover:text-white">Terms of Use</Link>
            <Link href="/data-sources/" className="hover:text-white">Data & Sources</Link>
            <Link href="/photo-credits/" className="hover:text-white">Photo Credits</Link>
            <Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
