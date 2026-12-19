import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { getCountiesByPopulation } from "@/lib/data";
import { currency, number, signedPct } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Jersey Counties | We Buy Houses in All 21 Counties",
  description:
    "Sell your house as-is for cash in any of New Jersey's 21 counties. Local home values, property tax context, and links to every municipality we serve.",
  alternates: { canonical: "/counties/" },
};

export default function CountiesPage() {
  const counties = getCountiesByPopulation();
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "New Jersey counties served by Jersey Home Cash Buyer",
    numberOfItems: counties.length,
    itemListElement: counties.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.name} County`, url: `${SITE.url}/counties/${c.slug}/` })),
  };

  return (
    <>
      <JsonLd data={listLd} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Counties" }]} light />
          <p className="eyebrow mt-8 text-gold-2"><MapPin className="h-4 w-4" aria-hidden /> Statewide coverage</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            All 21 New Jersey counties. All 564 municipalities.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/75">
            No matter where your property sits in New Jersey, there is a local page for it. Start with the county below,
            then choose your town for home values, property taxes, housing stock, and nearby towns.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#offer" className="btn btn-gold">Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
            <Link href="/new-jersey/" className="btn btn-ghost-light">New Jersey overview</Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {counties.map((c) => (
              <Link key={c.slug} href={`/counties/${c.slug}/`} className="card card-lift group flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="display text-2xl text-ink group-hover:text-gold">{c.name} County</h2>
                    <p className="mt-1 text-xs text-muted">{c.municipalityCount} municipalities · {number(c.population)} residents</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-gold-2 transition group-hover:bg-gold group-hover:text-white">
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-soft">Typical value</p>
                    <p className="mt-0.5 text-base font-extrabold text-ink">{currency(c.zhvi, { compact: true })}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-soft">1-year</p>
                    <p className="mt-0.5 text-base font-extrabold text-ink">{signedPct(c.zhviChange1yPct)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wide text-soft">Median taxes</p>
                    <p className="mt-0.5 text-base font-extrabold text-ink">{currency(c.medianRealEstateTaxes, { compact: true })}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure where to start?"
        text="Skip the browsing. Tell us the property address and we will pull up the right local context, review the title and condition, and follow up with a no-obligation cash offer."
        points={["All 21 counties and 564 municipalities", "No repairs, cleaning, or showings", "No agent commissions or listing fees", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
