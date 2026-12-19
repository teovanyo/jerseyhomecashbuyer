import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, Banknote, Building2, Check, Clock, Home, KeyRound, MapPin, ShieldCheck, Sparkles, TrendingDown, TrendingUp, Users, Wallet } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { getCounties, getCounty, getMunisByCounty, type County } from "@/lib/data";
import { SITE } from "@/lib/site";
import { clip, currency, miles, number, pct, signedPct, year } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCounties().map((c) => ({ slug: c.slug }));
}

function countySeoTitle(c: County) {
  return `Sell Your House Fast in ${c.name} County, NJ | Cash Buyer`;
}

function countyDescription(c: County) {
  return clip(
    `We buy houses as-is for cash in every ${c.name} County, NJ municipality. No repairs, no agent fees, no showings. See local home values, taxes, and town pages.`,
    158,
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCounty(slug);
  if (!c) return {};
  const path = `/counties/${c.slug}/`;
  const title = countySeoTitle(c);
  const description = countyDescription(c);
  return {
    title: { absolute: title },
    description,
    keywords: [
      `sell my house fast ${c.name} County NJ`,
      `we buy houses ${c.name} County NJ`,
      `cash home buyers ${c.name} County`,
      `sell house as is ${c.name} County`,
      `sell house for cash ${c.name} County NJ`,
    ],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: `${SITE.url}${path}`,
      title,
      description,
      siteName: SITE.name,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `${c.name} County, New Jersey` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [SITE.ogImage] },
  };
}

function countyFaqs(c: County) {
  const top = c.municipalities.slice(0, 4);
  return [
    {
      q: `Do you buy houses in every part of ${c.name} County?`,
      a: `Yes. Jersey Home Cash Buyer buys houses, condos, townhomes, and multi-family properties in all ${c.municipalityCount} ${c.name} County municipalities, not just the biggest towns. That includes ${top.join(", ")}, and every smaller borough and township in the county.`,
    },
    {
      q: `What is the ${c.name} County housing market like?`,
      a: `Zillow's Home Value Index for ${c.name} County was about ${currency(c.zhvi)} in November 2026, ${signedPct(c.zhviChange1yPct)} over the prior year and ${signedPct(c.zhviChange5yPct)} over five years. The typical home was built around ${year(c.medianYearBuilt)}, about ${pct(c.ownerOccupiedPct)} of occupied homes are owner-occupied, and roughly ${pct(c.multifamilySharePct)} of housing units are in multi-family buildings.`,
    },
    {
      q: `What are property taxes like in ${c.name} County?`,
      a: `Census estimates put the median real estate tax bill in ${c.name} County at roughly ${currency(c.medianRealEstateTaxes)} per year, against a county median home value near ${currency(c.medianHomeValueAcs)}. Actual bills vary by municipality and assessment. At closing, property taxes are prorated, and open municipal liens or balances are handled through title.`,
    },
    {
      q: `How fast can I sell my ${c.name} County house for cash?`,
      a: `If title is clear and there is no complex probate, a cash closing can often be scheduled within a few weeks, and sometimes sooner. The real timeline depends on title, mortgage payoff, municipal lien searches, and any estate or lien issues. You choose the closing date that works for you, subject to title and closing requirements.`,
    },
    {
      q: `Do you buy inherited homes and multi-family properties in ${c.name} County?`,
      a: `Yes. We work with executors, administrators, and heirs selling estate property, and we buy duplexes, 2-4 unit homes, and apartment buildings. For tenant-occupied properties, we review leases, rent rolls, and security deposit records so the transfer is handled correctly.`,
    },
    {
      q: `How do you decide what to offer on a ${c.name} County property?`,
      a: `We look at the property's size, condition, location within ${c.name} County, recent comparable sales, repair needs, title, occupancy, and current demand. A direct cash offer is typically below full retail value because we absorb the repairs and resale risk. You are never obligated to accept.`,
    },
  ];
}

export default async function CountyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCounty(slug);
  if (!c) notFound();
  const towns = getMunisByCounty(c.name);
  const faqs = countyFaqs(c);
  const path = `/counties/${c.slug}/`;
  const up = (c.zhviChange1yPct ?? 0) >= 0;

  // Closest counties by average municipality centroid.
  const centroid = (cs: County) => {
    const ms = getMunisByCounty(cs.name).filter((m) => m.lat && m.lon);
    if (!ms.length) return null;
    return { lat: ms.reduce((a, m) => a + (m.lat || 0), 0) / ms.length, lon: ms.reduce((a, m) => a + (m.lon || 0), 0) / ms.length };
  };
  const cCenter = centroid(c);
  const nearbyCounties = getCounties()
    .filter((x) => x.slug !== c.slug)
    .map((x) => ({ c: x, d: cCenter && centroid(x) ? (miles(cCenter, centroid(x) as { lat: number; lon: number }) ?? 9999) : 9999 }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 6);

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "New Jersey", href: "/new-jersey/" },
    { name: "Counties", href: "/counties/" },
    { name: `${c.name} County` },
  ];
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "New Jersey", item: `${SITE.url}/new-jersey/` },
      { "@type": "ListItem", position: 3, name: "Counties", item: `${SITE.url}/counties/` },
      { "@type": "ListItem", position: 4, name: `${c.name} County`, item: `${SITE.url}${path}` },
    ],
  };
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Cash home buying in ${c.name} County, New Jersey`,
    serviceType: "Cash home buyer",
    description: countyDescription(c),
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "AdministrativeArea", name: `${c.name} County, New Jersey` },
    url: `${SITE.url}${path}`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Municipalities in ${c.name} County, New Jersey`,
    numberOfItems: towns.length,
    itemListElement: towns.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.displayName,
      url: `${SITE.url}/sell-my-house-fast/${t.slug}/`,
    })),
  };

  const stats = [
    { label: "Typical home value", value: currency(c.zhvi), note: "Zillow ZHVI, Nov 2026" },
    { label: "1-year change", value: signedPct(c.zhviChange1yPct), note: "Zillow county ZHVI" },
    { label: "Owner-occupied", value: pct(c.ownerOccupiedPct), note: "ACS 2020-2024" },
    { label: "Median property taxes", value: currency(c.medianRealEstateTaxes), note: `vs. ${currency(c.medianHomeValueAcs)} median value` },
    { label: "Municipalities", value: String(c.municipalityCount), note: "Every town covered" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbLd, serviceLd, faqLd, listLd]} />

      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div aria-hidden className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="wrap relative py-8 sm:py-10 lg:py-14">
          <Breadcrumbs items={crumbs} light />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow text-gold-2">
                <MapPin className="h-4 w-4" aria-hidden /> {c.municipalityCount} municipalities · {c.copy.countySeat ? `County seat: ${c.copy.countySeat}` : "New Jersey"}
              </p>
              <h1 className="display mt-4 text-[2.6rem] leading-[1] text-white sm:text-[3.5rem]">
                Sell your house fast in {c.name} County, NJ
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-7 text-paper/78">
                We buy houses, condos, townhomes, and multi-family properties as-is for cash in every {c.name} County
                municipality. No repairs, no agent commissions, no showings, and no financing contingency.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#offer" className="btn btn-gold !px-6 !py-3.5">
                  Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a href="#towns" className="btn btn-ghost-light !px-6 !py-3.5">
                  Browse {c.municipalityCount} towns
                </a>
              </div>
              <ul className="mt-7 grid max-w-xl gap-2.5 text-sm text-paper/82 sm:grid-cols-2">
                {["As-is, no repairs", "No agent fees", "No showings", "Close on your timeline"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-2">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <LeadForm variant="hero" defaultCounty={c.name} defaultCity="" title={`Get a cash offer in ${c.name} County`} />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-card">
        <div className="wrap grid grid-cols-2 gap-y-6 py-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-line">
          {stats.map((s, i) => (
            <div key={s.label} className={`${i % 2 === 1 ? "border-l border-line pl-4" : "pr-3"} lg:border-l-0 lg:px-5 lg:first:pl-0`}>
              <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">{s.label}</p>
              <p className="display mt-1.5 flex items-center gap-1.5 text-2xl text-ink sm:text-3xl">
                {s.label === "1-year change" ? (up ? <TrendingUp className="h-5 w-5 text-sage" aria-hidden /> : <TrendingDown className="h-5 w-5 text-brick" aria-hidden />) : null}
                {s.value}
              </p>
              <p className="mt-1 text-[11px] text-soft">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <p className="eyebrow text-gold">County overview</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Selling a home in {c.name} County.</h2>
            <div className="prose-j mt-5 !text-[16.5px]">
              {c.copy.intro.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p>{c.copy.marketNote}</p>
              <p>{c.copy.sellerNote}</p>
            </div>
            {c.copy.highlights.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {c.copy.highlights.map((h) => (
                  <span key={h} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink">
                    <Check className="h-3.5 w-3.5 text-gold" aria-hidden /> {h}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <aside className="lg:sticky lg:top-28">
            <div className="card overflow-hidden">
              <div className="bg-ink px-6 py-5 text-paper">
                <p className="eyebrow text-gold-2">County snapshot</p>
                <h2 className="display mt-1.5 text-2xl text-white">{c.name} County at a glance</h2>
                <p className="mt-1 text-xs text-paper/55">Census ACS 2020-2024 · Zillow ZHVI, Nov 2026</p>
              </div>
              <dl className="divide-y divide-line px-6">
                {[
                  ["Population (ACS 2020-2024)", number(c.population)],
                  ["Housing units", number(c.housingUnits)],
                  ["Municipalities", String(c.municipalityCount)],
                  ["County seat", c.copy.countySeat || "See county seat link"],
                  ["Owner-occupied", pct(c.ownerOccupiedPct)],
                  ["Median household income", currency(c.medianHouseholdIncome)],
                  ["Median home value (ACS)", currency(c.medianHomeValueAcs)],
                  ["Typical home value (Zillow)", currency(c.zhvi)],
                  ["5-year ZHVI change", signedPct(c.zhviChange5yPct)],
                  ["Median real estate taxes", currency(c.medianRealEstateTaxes)],
                  ["Median year built", year(c.medianYearBuilt)],
                  ["Detached single-family", pct(c.detachedSharePct)],
                  ["Multi-family share", pct(c.multifamilySharePct)],
                  ["Bachelor's degree or higher", pct(c.bachelorsPlusPct)],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 py-2.5 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-bold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-line bg-paper px-6 py-4 text-[11px] leading-5 text-soft">
                Figures are estimates for context, not an appraisal or an offer. See our{" "}
                <Link href="/data-sources/" className="font-bold text-ink underline underline-offset-2">data sources</Link>.
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* TOWNS */}
      <section id="towns" className="scroll-mt-24 border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">Every {c.name} County municipality</p>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">We buy houses in all {c.municipalityCount} {c.name} County towns.</h2>
              <p className="mt-3 text-[15.5px] leading-7 text-muted">
                Choose your municipality for local home values, property tax context, housing stock, and nearby towns.
              </p>
            </div>
            <Link href="/new-jersey/" className="btn btn-outline shrink-0 !py-3 !text-sm">All New Jersey coverage</Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {towns.map((t) => (
              <Link key={t.slug} href={`/sell-my-house-fast/${t.slug}/`} className="card card-lift group flex flex-col p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[15px] font-extrabold leading-snug text-ink group-hover:text-gold">{t.displayName}, NJ</p>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-ink/25 transition group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden />
                </div>
                <p className="mt-1 text-xs text-muted">
                  {t.type} · {number(t.population)} residents
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-soft">Typical value</span>
                  <span className="text-sm font-extrabold text-ink">{currency(t.zhvi, { compact: true })}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE BUY */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">What we buy in {c.name} County</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Any condition. Any property type. Any town.</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Home, title: "Single-family houses", text: "Colonials, ranches, splits, capes, shore homes, and fixer-uppers.", href: "/services/sell-my-house-fast-nj/" },
              { icon: Building2, title: "Condos & townhomes", text: "HOA documents, assessments, and hard-to-finance condo buildings.", href: "/services/sell-condo-nj/" },
              { icon: Wallet, title: "Multi-family & apartment buildings", text: "Duplexes, 2-4 unit homes, and apartment buildings, occupied or vacant.", href: "/services/sell-apartment-building-nj/" },
              { icon: Users, title: "Tenant-occupied rentals", text: "Leases, rent rolls, and security deposits handled correctly.", href: "/services/sell-rental-property-nj/" },
              { icon: KeyRound, title: "Inherited & estate homes", text: "Probate, out-of-state heirs, and homes full of belongings.", href: "/services/sell-inherited-house-nj/" },
              { icon: Sparkles, title: "As-is & damaged homes", text: "Fire, flood, hoarder, vacant, code, or deferred maintenance issues.", href: "/services/sell-house-as-is-nj/" },
            ].map((p) => (
              <Link key={p.title} href={p.href} className="card card-lift group flex items-start gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-gold">
                  <p.icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-ink group-hover:text-gold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{p.text}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Banknote, title: "As-is purchase", text: "No repairs, staging, or cleanout before closing." },
              { icon: ShieldCheck, title: "No agent commissions", text: "No listing fees or 5% to 6% commissions." },
              { icon: Clock, title: "Flexible closing", text: "Pick a date that fits your move, subject to title." },
              { icon: BadgeCheck, title: "No obligation", text: "Review the offer with zero pressure to accept." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-line bg-card p-5">
                <f.icon className="h-5 w-5 text-gold" aria-hidden />
                <h3 className="mt-3 text-base font-extrabold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEARBY COUNTIES */}
      <section className="border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">Surrounding counties</p>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">We also buy houses in nearby counties.</h2>
            </div>
            <Link href="/counties/" className="btn btn-outline shrink-0 !py-3 !text-sm">All 21 counties</Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {nearbyCounties.map(({ c: n, d }) => (
              <Link key={n.slug} href={`/counties/${n.slug}/`} className="card card-lift group flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-[15px] font-extrabold text-ink group-hover:text-gold">{n.name} County</p>
                  <p className="mt-1 text-xs text-muted">
                    {n.municipalityCount} municipalities{d < 9000 ? ` · county centers about ${Math.round(d)} mi apart` : ""}
                  </p>
                </div>
                <span className="text-sm font-extrabold text-gold">{currency(n.zhvi, { compact: true })}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">{c.name} County FAQ</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Questions from {c.name} County sellers.</h2>
            <p className="mt-4 text-[15.5px] leading-7 text-muted">
              We buy in every {c.name} County town, from {towns[0]?.displayName} to {towns[towns.length - 1]?.displayName}. Tell us about the property and we will give you a straight answer.
            </p>
            <a href="#offer" className="btn btn-gold mt-5 !py-3 !text-sm">Ask about your property</a>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CTASection
        title={`Get a no-obligation cash offer in ${c.name} County.`}
        text={`Tell us the town, property type, condition, and your timeline. We will review the property and local ${c.name} County market data, then follow up with a written cash offer.`}
        county={c.name}
        points={[
          `Sell as-is anywhere in ${c.name} County`,
          "No agent commissions, listing fees, or showings",
          "No financing contingency or appraisal risk",
          "Close on a date that works for your move",
        ]}
      />
    </>
  );
}
