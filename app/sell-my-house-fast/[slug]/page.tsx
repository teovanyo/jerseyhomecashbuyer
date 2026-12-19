import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Check,
  Clock,
  FileCheck2,
  Home,
  KeyRound,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import {
  getMunicipality,
  getAllMunicipalities,
  getNearbyMunicipalities,
  type Municipality,
} from "@/lib/data";
import { SITE } from "@/lib/site";
import { clip, currency, homeValueNote, number, pct, signedPct, year } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllMunicipalities().map((m) => ({ slug: m.slug }));
}

function localTitle(m: Municipality) {
  const full = `Sell Your House Fast in ${m.displayName}, NJ | Cash Offer`;
  return full.length <= 65 ? full : `Sell Your House Fast in ${m.displayName}, NJ`;
}

function localDescription(m: Municipality) {
  return clip(
    `We buy houses in ${m.displayName}, NJ as-is for cash. No repairs, no agent fees, no showings. See local ${m.county} County home values and request a no-obligation offer.`,
    158,
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = getMunicipality(slug);
  if (!m) return {};
  const path = `/sell-my-house-fast/${m.slug}/`;
  const title = localTitle(m);
  const description = localDescription(m);
  return {
    title: { absolute: title },
    description,
    keywords: [
      `sell my house fast ${m.plainName} NJ`,
      `we buy houses ${m.plainName} NJ`,
      `cash home buyers ${m.plainName} NJ`,
      `sell my house as is ${m.plainName} NJ`,
      `sell house for cash ${m.plainName} NJ`,
      `cash home buyers ${m.county} County`,
      `${m.plainName} NJ real estate`,
    ],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: `${SITE.url}${path}`,
      title,
      description,
      siteName: SITE.name,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `New Jersey home in ${m.displayName}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [SITE.ogImage] },
  };
}

function localFaqs(m: Municipality) {
  const countyName = m.county;
  const value = m.zhvi ? currency(m.zhvi) : m.medianHomeValueAcs ? currency(m.medianHomeValueAcs) : "the local median";
  const valueNote = m.zhvi ? "Zillow's typical home value, November 2026" : "the Census median home value estimate";
  const taxLine =
    m.medianRealEstateTaxes && m.medianHomeValueAcs
      ? `Census estimates put the median real estate tax bill in ${m.displayName} at about ${currency(m.medianRealEstateTaxes)} per year, against a median home value of about ${currency(m.medianHomeValueAcs)} (an effective rate of roughly ${pct(m.effectiveTaxRatePct, 2)}).`
      : `Property taxes in ${m.displayName} depend on your assessment and the municipal budget.`;
  return [
    {
      q: `Do you buy houses in ${m.displayName}, NJ?`,
      a: `Yes. Jersey Home Cash Buyer buys single-family homes, condos, townhomes, multi-family properties, and rental properties in ${m.displayName} and every other municipality in ${countyName} County. We purchase as-is for cash, so you do not need to repair, clean, or stage the property before closing.`,
    },
    {
      q: `How much can I get for my ${m.displayName} house?`,
      a: `It depends on the property's size, condition, location, title, and current demand. ${valueNote} for ${m.displayName} is about ${value}, but that is not an offer. We review your specific property, explain how we got to our number, and you decide whether it makes sense. A direct cash offer is typically below full retail value.`,
    },
    {
      q: `What are property taxes like in ${m.displayName}?`,
      a: `${taxLine} Your actual bill depends on your assessment and the municipal budget. At closing, property taxes are prorated between buyer and seller, and any open municipal liens or outstanding balances are handled through title.`,
    },
    {
      q: `Can I sell an inherited or estate house in ${m.displayName}?`,
      a: `Yes. We work with executors, administrators, and heirs selling ${m.displayName} properties. If probate is open, the estate's appointed representative can generally sign the purchase contract with attorney guidance. We can coordinate around the county Surrogate's Court timeline and leave unwanted belongings behind.`,
    },
    {
      q: `Do you buy condos and multi-family properties in ${m.displayName}?`,
      a: `Yes. We buy condos, townhomes, duplexes, 2-4 unit homes, and apartment buildings in ${m.displayName}, whether owner-occupied, vacant, or tenant-occupied. For rented units we review the lease, rent roll, and security deposit records so the transfer is handled correctly.`,
    },
    {
      q: `How fast can I close on my ${m.displayName} house?`,
      a: `If title is clear and there is no complex probate, a cash closing can often be scheduled within a few weeks, and sometimes sooner. The real timeline depends on title, mortgage payoff, municipal lien searches, and any estate or lien issues. You choose the closing date that works for you, subject to title and closing requirements.`,
    },
    {
      q: `Do I need to clean out the house before selling in ${m.displayName}?`,
      a: `No. Take what matters to you and leave the rest. We buy as-is and handle the cleanout as part of our project. That is especially helpful for estates, hoarder situations, and out-of-state owners who cannot manage a New Jersey cleanout from a distance.`,
    },
  ];
}

export default async function MunicipalityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMunicipality(slug);
  if (!m) notFound();
  const nearby = getNearbyMunicipalities(m, 8);
  const faqs = localFaqs(m);
  const path = `/sell-my-house-fast/${m.slug}/`;
  const valueUp = (m.zhviChange1yPct ?? 0) >= 0;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "New Jersey", href: "/new-jersey/" },
    { name: `${m.county} County`, href: `/counties/${m.countySlug}/` },
    { name: m.displayName },
  ];

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "New Jersey", item: `${SITE.url}/new-jersey/` },
      { "@type": "ListItem", position: 3, name: `${m.county} County`, item: `${SITE.url}/counties/${m.countySlug}/` },
      { "@type": "ListItem", position: 4, name: m.displayName, item: `${SITE.url}${path}` },
    ],
  };
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Cash home buying in ${m.displayName}, New Jersey`,
    serviceType: "Cash home buyer",
    description: localDescription(m),
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: {
      "@type": "City",
      name: m.displayName,
      containedInPlace: { "@type": "AdministrativeArea", name: `${m.county} County, New Jersey` },
    },
    url: `${SITE.url}${path}`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const snapshot: [string, string][] = [
    ["County", `${m.county} County`],
    ["Municipality type", m.type],
    ...(m.incorporatedYear ? ([["Incorporated", String(m.incorporatedYear)]] as [string, string][]) : []),
    ["Population (ACS 2020-2024)", number(m.population)],
    ["Housing units", number(m.housingUnits)],
    ["Owner-occupied", pct(m.ownerOccupiedPct)],
    ["Renter-occupied", pct(m.renterOccupiedPct)],
    ["Median household income", currency(m.medianHouseholdIncome)],
    ["Median gross rent", currency(m.medianGrossRent)],
    ["Median home value (ACS)", currency(m.medianHomeValueAcs)],
    ["Median real estate taxes", currency(m.medianRealEstateTaxes)],
    ["Effective property tax rate", m.effectiveTaxRatePct ? `${m.effectiveTaxRatePct}%` : "N/A"],
    ["Median year built", year(m.medianYearBuilt)],
    ["ZIP codes", m.zipCodes.length ? m.zipCodes.join(", ") : "N/A"],
  ];

  const propertyCards = [
    { icon: Home, title: "Single-family homes", text: `Colonials, ranches, splits, capes, and fixer-uppers in ${m.displayName}.`, href: "/services/sell-my-house-fast-nj/" },
    { icon: Building2, title: "Condos & townhomes", text: "HOA paperwork, assessments, and hard-to-finance buildings.", href: "/services/sell-condo-nj/" },
    { icon: Wallet, title: "Multi-family & apartments", text: "Duplexes, 2-4 unit homes, and apartment buildings, occupied or vacant.", href: "/services/sell-apartment-building-nj/" },
    { icon: Users, title: "Rental properties", text: "Tenant-occupied houses and small rentals with leases in place.", href: "/services/sell-rental-property-nj/" },
    { icon: KeyRound, title: "Inherited & estate homes", text: "Probate, out-of-state heirs, and homes full of belongings.", href: "/services/sell-inherited-house-nj/" },
    { icon: Sparkles, title: "As-is & damaged homes", text: "Fire, flood, hoarder, vacant, code, or deferred maintenance issues.", href: "/services/sell-house-as-is-nj/" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbLd, serviceLd, faqLd]} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div aria-hidden className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="wrap relative py-8 sm:py-10 lg:py-14">
          <Breadcrumbs items={crumbs} light />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow text-gold-2">
                <MapPin className="h-4 w-4" aria-hidden /> {m.county} County, New Jersey
              </p>
              <h1 className="display mt-4 text-[2.6rem] leading-[1] text-white sm:text-[3.5rem]">
                We buy houses in {m.displayName}, NJ
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-7 text-paper/78">
                Sell your {m.displayName} home fast, as-is, for cash. Skip repairs, agent commissions, showings, and the
                uncertainty of a financed buyer. We buy houses, condos, and multi-family properties throughout {m.county} County.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#offer" className="btn btn-gold !px-6 !py-3.5">
                  Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <Link href={`/counties/${m.countySlug}/`} className="btn btn-ghost-light !px-6 !py-3.5">
                  More in {m.county} County
                </Link>
              </div>
              <ul className="mt-7 grid max-w-xl gap-2.5 text-sm text-paper/82 sm:grid-cols-2">
                {["Sell as-is, no repairs", "No agent fees or commissions", "No showings or open houses", "No financing contingency"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-2">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-paper/55">
                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-2" aria-hidden /> Local NJ buyers</span>
                <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold-2" aria-hidden /> Close on your timeline</span>
                <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-gold-2" aria-hidden /> No obligation</span>
              </div>
            </div>
            <LeadForm variant="hero" defaultCity={m.displayName} defaultCounty={m.county} title={`Get a cash offer in ${m.displayName}`} />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-line bg-card">
        <div className="wrap grid grid-cols-2 gap-y-6 py-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-line">
          <div className="pr-3 lg:px-5 lg:first:pl-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Typical home value</p>
            <p className="display mt-1.5 text-3xl text-ink">{currency(m.zhvi)}</p>
            <p className="mt-1 text-[11px] text-soft">{homeValueNote(m.zhviSource)}</p>
          </div>
          <div className="border-l border-line pl-4 lg:border-l-0 lg:px-5">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">1-year change</p>
            <p className="display mt-1.5 flex items-center gap-1.5 text-3xl text-ink">
              {valueUp ? <TrendingUp className="h-5 w-5 text-sage" aria-hidden /> : <TrendingDown className="h-5 w-5 text-brick" aria-hidden />}
              {signedPct(m.zhviChange1yPct)}
            </p>
            <p className="mt-1 text-[11px] text-soft">Zillow ZHVI, Nov 2026</p>
          </div>
          <div className="pr-3 lg:px-5">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Owner-occupied</p>
            <p className="display mt-1.5 text-3xl text-ink">{pct(m.ownerOccupiedPct)}</p>
            <p className="mt-1 text-[11px] text-soft">of occupied homes, ACS</p>
          </div>
          <div className="border-l border-line pl-4 lg:border-l-0 lg:px-5">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Median property taxes</p>
            <p className="display mt-1.5 text-3xl text-ink">{currency(m.medianRealEstateTaxes)}</p>
            <p className="mt-1 text-[11px] text-soft">{m.effectiveTaxRatePct ? `${m.effectiveTaxRatePct}% effective rate` : "ACS estimate"}</p>
          </div>
          <div className="col-span-2 border-t border-line pt-5 sm:col-span-1 lg:border-t-0 lg:px-5">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Typical year built</p>
            <p className="display mt-1.5 text-3xl text-ink">{year(m.medianYearBuilt)}</p>
            <p className="mt-1 text-[11px] text-soft">Median, ACS 2020-2024</p>
          </div>
        </div>
      </section>

      {/* LOCAL CONTEXT */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div>
            <p className="eyebrow text-gold">Local knowledge</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
              What makes {m.displayName} different.
            </h2>
            <div className="prose-j mt-5 !text-[16.5px]">
              <p>{m.local.localIntro}</p>
              <p>{m.local.housingNote}</p>
              <p>{m.local.sellerAngle}</p>
            </div>
            {m.local.highlights.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {m.local.highlights.map((h) => (
                  <span key={h} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink">
                    <Check className="h-3.5 w-3.5 text-gold" aria-hidden /> {h}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-card p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-gold">Compared with {m.county} County</p>
                <p className="mt-2 text-sm leading-6 text-ink">
                  {m.displayName} homes typically run about <strong>{currency(m.zhvi)}</strong>, versus{" "}
                  <strong>{currency(m.countyZhvi)}</strong> for {m.county} County overall (Zillow ZHVI, Nov 2026). The county
                  index moved <strong>{signedPct(m.countyZhviChange1yPct)}</strong> over the past year.
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-card p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-gold">Housing mix</p>
                <p className="mt-2 text-sm leading-6 text-ink">
                  About <strong>{pct(m.detachedSharePct)}</strong> of homes are single-family detached and{" "}
                  <strong>{pct(m.multifamilySharePct)}</strong> sit in multi-family buildings. The typical home was built
                  around <strong>{year(m.medianYearBuilt)}</strong>, and <strong>{pct(m.renterOccupiedPct)}</strong> of occupied
                  homes are rented.
                </p>
              </div>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28">
            <div className="card overflow-hidden">
              <div className="bg-ink px-6 py-5 text-paper">
                <p className="eyebrow text-gold-2">Data snapshot</p>
                <h2 className="display mt-1.5 text-2xl text-white">{m.displayName} at a glance</h2>
                <p className="mt-1 text-xs text-paper/55">Census ACS 2020-2024 · Zillow ZHVI, Nov 2026</p>
              </div>
              <dl className="divide-y divide-line px-6">
                {snapshot.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 py-2.5 text-sm">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-bold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-line bg-paper px-6 py-4 text-[11px] leading-5 text-soft">
                Figures are estimates for context, not an appraisal or an offer. Sources: U.S. Census Bureau, Zillow Research,
                and local historical notes. See our <Link href="/data-sources/" className="font-bold text-ink underline underline-offset-2">data sources</Link>.
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* WHY */}
      <section className="border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Why sell to us in {m.displayName}</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">A simpler sale, built around your timeline.</h2>
            <p className="mt-4 text-[16px] leading-7 text-muted">
              You do not have to fix up a {m.displayName} house to sell it. We buy as-is, handle the details, and close when
              the title work is ready.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Banknote, title: "As-is purchase", text: `No repairs, paint, staging, or cleanout. We buy the ${m.displayName} property in its current condition.` },
              { icon: Wallet, title: "No agent fees", text: "No 5% to 6% listing commission. Normal seller closing costs and any liens or payoffs still apply." },
              { icon: FileCheck2, title: "No financing risk", text: "No appraisal contingency and no buyer loan to fall through before closing." },
              { icon: Clock, title: "Your closing date", text: "Need time to move or want to close quickly? We work around your schedule, subject to title." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-line bg-paper p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-gold-2">
                  <f.icon className="h-4.5 w-4.5" aria-hidden />
                </div>
                <h3 className="mt-4 text-base font-extrabold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">What we buy in {m.displayName}</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Houses, condos, rentals, and everything in between.</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {propertyCards.map((p) => (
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
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">How it works</p>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">From first call to closing in three steps.</h2>
            </div>
            <Link href="/how-it-works/" className="text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
              Full process walkthrough
            </Link>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {[
              { n: "01", title: "Share the property details", text: `Tell us the ${m.displayName} address, condition, occupancy, and your ideal timeline. Photos help but are not required.` },
              { n: "02", title: "Review your cash offer", text: "We confirm the details, review title and local market data, and send a written no-obligation offer. Ask us anything." },
              { n: "03", title: "Close on your date", text: "If you accept, we open title and close at a New Jersey title company or attorney office. Proceeds are paid at closing." },
            ].map((s) => (
              <div key={s.n} className="flex gap-5 rounded-2xl border border-line bg-paper p-6">
                <span className="step-num border-gold/40 bg-gold-soft text-gold">{s.n}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEARBY */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">Nearby towns</p>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">We also buy houses near {m.displayName}.</h2>
              <p className="mt-3 text-[15.5px] leading-7 text-muted">
                We are active across {m.county} County and the surrounding region. If you are helping a family member or
                own a property nearby, start with the local page for that town.
              </p>
            </div>
            <Link href={`/counties/${m.countySlug}/`} className="btn btn-outline shrink-0 !py-3 !text-sm">
              All {m.county} County towns
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {nearby.map(({ municipality: n, distance }) => (
              <Link key={n.slug} href={`/sell-my-house-fast/${n.slug}/`} className="card card-lift group p-4">
                <p className="text-[15px] font-extrabold text-ink group-hover:text-gold">{n.displayName}, NJ</p>
                <p className="mt-1 text-xs text-muted">
                  {n.county} County{distance ? ` · about ${distance} mi away` : ""}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-soft">Typical value</span>
                  <span className="text-sm font-extrabold text-ink">{currency(n.zhvi, { compact: true })}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-card py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">{m.displayName} FAQ</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Questions from {m.displayName} homeowners.</h2>
            <p className="mt-4 text-[15.5px] leading-7 text-muted">
              Have a question that is not here? Put it in the offer form and we will answer it directly.
            </p>
            <a href="#offer" className="btn btn-gold mt-5 !py-3 !text-sm">Ask us about your property</a>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CTASection
        title={`Get a no-obligation cash offer for your ${m.displayName} property.`}
        text={`Tell us about the ${m.displayName} property and your timeline. We will review the address, condition, title, and local ${m.county} County market data, then follow up with a written offer.`}
        city={m.displayName}
        county={m.county}
        points={[
          `Sell as-is in ${m.displayName}, no repairs or cleanout`,
          "No agent commissions, listing fees, or showings",
          "No financing contingency or appraisal risk",
          "Close on a date that works for your move",
        ]}
      />
    </>
  );
}
