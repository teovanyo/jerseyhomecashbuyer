import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { getBlogs, getCountiesByPopulation, getTopMunicipalities, STATE_STATS } from "@/lib/data";
import { currency, number, pct, signedPct } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell Your House Fast in New Jersey | We Buy Houses As-Is",
  description:
    "Sell your New Jersey house fast, as-is, for cash in any of the state's 21 counties and 564 municipalities. No repairs, no agent fees, no showings. Compare local market data and request an offer.",
  alternates: { canonical: "/new-jersey/" },
};

const FAQS = [
  {
    q: "Where in New Jersey do you buy houses?",
    a: "Everywhere. We buy in all 21 New Jersey counties and all 564 municipalities, from Newark, Jersey City, and Paterson to small boroughs like Beverly, fields of multi-family rentals, and shore condos in Cape May County.",
  },
  {
    q: "What is the New Jersey housing market doing in 2026?",
    a: "It depends heavily on where you are. Zillow's statewide Home Value Index was about $568,950 in November 2026. County typical values ranged from roughly $269,000 in Cumberland County to about $818,000 in Cape May County. Year-over-year county changes ranged from slightly negative in Mercer to about 9% in Cape May, so a local look matters more than a statewide headline.",
  },
  {
    q: "How much are property taxes in New Jersey?",
    a: "New Jersey has some of the highest property taxes in the country. Across the 564 municipalities in the Census ACS 2020-2024 data, the median real estate tax bill was roughly $8,600, with wide variation by town. Taxes are prorated at closing, and any open municipal liens are handled through title.",
  },
  {
    q: "Can I sell a house in New Jersey without making repairs?",
    a: "Yes. You can sell as-is to a direct cash buyer, and you can also list as-is, though listed buyers often ask for repairs or credits after inspections. Selling directly to us means no repairs, no cleanout, and no inspection negotiation.",
  },
  {
    q: "Do I need a real estate attorney in New Jersey to sell my house?",
    a: "New Jersey does not require every seller to use an attorney, but most residential transactions involve attorney review and a title company. We close at a New Jersey title company or attorney office, and you are free to have your own attorney review the purchase agreement.",
  },
  {
    q: "How fast can I close on a New Jersey house?",
    a: "It depends on title, mortgage payoff, municipal paperwork, and any lien or estate issues. A straightforward cash purchase can often close within a few weeks, and sometimes sooner. You choose the closing date that works for you, subject to title and closing requirements.",
  },
];

export default function NewJerseyPage() {
  const counties = getCountiesByPopulation();
  const topTowns = getTopMunicipalities(20);
  const posts = getBlogs().filter((b) => b.categorySlug === "nj-market-guides").slice(0, 3);
  const cheapest = [...counties].sort((a, b) => (a.zhvi || 0) - (b.zhvi || 0))[0];
  const priciest = [...counties].sort((a, b) => (b.zhvi || 0) - (a.zhvi || 0))[0];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Cash home buying across New Jersey",
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "State", name: "New Jersey" },
    description: "Direct as-is cash purchases of residential and multi-family property in all 21 New Jersey counties.",
  };

  return (
    <>
      <JsonLd data={[faqLd, serviceLd]} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14 lg:py-16">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "New Jersey" }]} light />
          <p className="eyebrow mt-8 text-gold-2"><MapPin className="h-4 w-4" aria-hidden /> Statewide coverage</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            Sell your house fast in New Jersey, in any of its 564 towns.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/78">
            Jersey Home Cash Buyer purchases houses, condos, townhomes, and multi-family properties as-is for cash in all
            21 counties. No repairs, no agent commissions, no showings, and no financing contingency.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#offer" className="btn btn-gold">Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
            <Link href="/counties/" className="btn btn-ghost-light">Browse all 21 counties</Link>
          </div>
          <div className="mt-10 grid max-w-4xl grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:grid-cols-4">
            {[
              ["21", "Counties"],
              ["564", "Municipalities"],
              [number(STATE_STATS.population), "Residents"],
              [currency(STATE_STATS.zhvi), "Typical NJ home value"],
            ].map(([v, l]) => (
              <div key={l}>
                <p className="display text-3xl text-gold-2 sm:text-4xl">{v}</p>
                <p className="mt-1 text-xs font-semibold text-paper/60">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-card py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">New Jersey is not one market</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">A statewide headline hides very different local markets.</h2>
            <div className="prose-j mt-5 !text-[16.5px]">
              <p>
                New Jersey is the most densely populated state and also one of the most locally varied. A river borough in
                Burlington County, a Route 78 commuter township in Somerset County, a barrier-island condo in Cape May, and a
                1920s multi-family building in Hudson County do not share a buyer pool, a tax bill, or a repair profile.
              </p>
              <p>
                Zillow&apos;s Home Value Index for New Jersey was about <strong>{currency(STATE_STATS.zhvi)}</strong> in November 2026,
                but county typical values ranged from roughly <strong>{currency(cheapest?.zhvi)}</strong> in {cheapest?.name} County to about{" "}
                <strong>{currency(priciest?.zhvi)}</strong> in {priciest?.name} County. Statewide, about <strong>{pct(STATE_STATS.ownerOccupiedPct, 0)}</strong> of
                occupied homes are owner-occupied, the median home was built around <strong>{STATE_STATS.medianYearBuilt}</strong>, and the
                median real estate tax bill is roughly <strong>{currency(STATE_STATS.medianTaxes)}</strong> per year, based on Census ACS
                2020-2024 estimates.
              </p>
              <p>
                That is why every county and municipality page on this site carries its own housing snapshot: typical value,
                one-year trend, owner and renter mix, property taxes, typical year built, and the local context that only
                matters to someone selling there.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { k: "Highest county ZHVI", v: currency(priciest?.zhvi), s: `${priciest?.name} County · ${signedPct(priciest?.zhviChange1yPct)} YoY` },
              { k: "Lowest county ZHVI", v: currency(cheapest?.zhvi), s: `${cheapest?.name} County · ${signedPct(cheapest?.zhviChange1yPct)} YoY` },
              { k: "Median year built", v: String(STATE_STATS.medianYearBuilt), s: "Census ACS 2020-2024" },
              { k: "Typical owner share", v: pct(STATE_STATS.ownerOccupiedPct, 0), s: "of occupied homes statewide" },
            ].map((x) => (
              <div key={x.k} className="card p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-gold">{x.k}</p>
                <p className="display mt-2 text-3xl text-ink">{x.v}</p>
                <p className="mt-1 text-xs text-muted">{x.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">County coverage</p>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Every New Jersey county, from Sussex to Cape May.</h2>
              <p className="mt-3 text-[15.5px] leading-7 text-muted">Click a county for its local market snapshot and the full list of towns we buy in.</p>
            </div>
            <Link href="/counties/" className="btn btn-outline shrink-0 !py-3 !text-sm">County index</Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {counties.map((c) => (
              <Link key={c.slug} href={`/counties/${c.slug}/`} className="card card-lift group flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-[16px] font-extrabold text-ink group-hover:text-gold">{c.name} County</p>
                  <p className="mt-1 text-xs text-muted">{c.municipalityCount} municipalities · {number(c.population)} residents</p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-soft">Typical</p>
                  <p className="text-base font-extrabold text-ink">{currency(c.zhvi, { compact: true })}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap">
          <p className="eyebrow text-gold">Largest cities and townships</p>
          <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Local pages for New Jersey&apos;s biggest municipalities.</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {topTowns.map((m) => (
              <Link key={m.slug} href={`/sell-my-house-fast/${m.slug}/`} className="card card-lift group p-4">
                <p className="text-[15px] font-extrabold text-ink group-hover:text-gold">{m.displayName}, NJ</p>
                <p className="mt-1 text-xs text-muted">{m.county} County · {number(m.population)} residents</p>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-soft">Typical value</span>
                  <span className="text-sm font-extrabold text-ink">{currency(m.zhvi, { compact: true })}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">Statewide FAQ</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Selling a house in New Jersey, answered.</h2>
            <p className="mt-4 text-[15.5px] leading-7 text-muted">For town-specific answers, open your local page. For a direct answer about your property, use the form below.</p>
          </div>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      <section className="border-t border-line bg-card py-14">
        <div className="wrap">
          <p className="eyebrow text-gold">New Jersey market guides</p>
          <h2 className="display mt-2 text-3xl text-ink">Understand the market before you sell.</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="card card-lift group p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-gold">NJ Market Guide</p>
                <h3 className="mt-2 text-lg font-extrabold leading-snug text-ink group-hover:text-gold">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Sell your New Jersey property as-is."
        text="We buy in every county and every municipality. Tell us where the property is and what is going on, and we will follow up with a no-obligation cash offer."
        points={["All 21 counties and 564 municipalities", "No repairs, cleaning, or showings", "No agent commissions or listing fees", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
