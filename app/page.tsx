import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Handshake,
  Home,
  KeyRound,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { formatDate, currency } from "@/lib/format";
import { getBlogs, getCountiesByPopulation, getMunicipalitiesBySlugs, STATE_STATS } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Jersey Home Cash Buyer | Sell Your NJ House As-Is for Cash" },
  description:
    "Sell your NJ house as-is for cash. No repairs, no agent fees, no showings. Local buyers covering all 21 counties and 564 towns. Get a no-obligation offer.",
  alternates: { canonical: "/" },
};

const HOME_FAQS = [
  {
    q: "How does selling to Jersey Home Cash Buyer work?",
    a: "You send us basic property details through the form on this site. We review the address, condition, title situation, and local market data, then contact you to confirm details. If the property is a fit, we make a written, no-obligation cash offer. If you accept, we open title and close at a New Jersey title company or attorney office on a date that works for you.",
  },
  {
    q: "Do I have to repair or clean the house before selling?",
    a: "No. We buy as-is, so you do not need to make repairs, paint, stage, or clean out the property before closing. You can take what you want and leave the rest. If you are dealing with an estate, a hoarder situation, or years of deferred maintenance, we handle the property as it stands.",
  },
  {
    q: "What fees does a cash sale with you cost?",
    a: "There are no agent commissions and no listing fees. Normal seller-side closing costs still apply, such as the New Jersey realty transfer fee, title and attorney charges, and any outstanding property taxes, liens, or mortgage payoffs. We will walk you through the estimated numbers before you sign anything.",
  },
  {
    q: "Will I get full market value for my New Jersey home?",
    a: "Usually no. A direct cash offer is typically below full retail value because the buyer absorbs repairs, carrying costs, closing risk, and resale costs. The tradeoff is speed, certainty, and an as-is sale with no showings, no financing contingency, and no repair bills. If your home is in great shape and you have time, a listing may net more.",
  },
  {
    q: "How fast can a cash closing happen in New Jersey?",
    a: "The timeline depends on title, mortgage payoff, municipal paperwork, and whether there are liens or estate issues. Straightforward purchases can close in a few weeks or less. Estates, probate, or title problems can take longer. You choose the closing date that works for you, subject to title and closing requirements.",
  },
  {
    q: "Do you buy condos, multi-family homes, and rental properties with tenants?",
    a: "Yes. We buy single-family houses, condos, townhomes, duplexes, 2-4 unit homes, apartment buildings, mobile homes on owned land, and tenant-occupied rentals across New Jersey. For occupied rentals, we review the lease and security deposit records and can usually work with the existing tenancy.",
  },
];

export default function HomePage() {
  const counties = getCountiesByPopulation();
  const featured = getMunicipalitiesBySlugs(["newark-nj", "jersey-city-nj", "lakewood-township-nj", "toms-river-township-nj", "cherry-hill-township-nj", "edison-township-nj"]);
  const beverly = getMunicipalitiesBySlugs(["beverly-nj"])[0];
  const posts = getBlogs().slice(0, 3);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Cash home buying in New Jersey",
    serviceType: "Cash home buyer",
    provider: { "@id": "https://jerseyhomecashbuyer.com/#organization" },
    areaServed: { "@type": "State", name: "New Jersey" },
    description:
      "Direct as-is cash purchases of houses, condos, townhomes, multi-family buildings, and rental properties in all 21 New Jersey counties.",
  };

  const propertyTypes = [
    { icon: Home, title: "Single-family houses", text: "Colonials, ranches, split-levels, capes, shore homes, and fixer-uppers in any condition.", href: "/services/sell-my-house-fast-nj/", label: "Sell your house fast" },
    { icon: Building2, title: "Condos & townhomes", text: "HOA dues, special assessments, non-warrantable buildings, and hard-to-finance units.", href: "/services/sell-condo-nj/", label: "Sell a condo" },
    { icon: Wallet, title: "Multi-family & apartments", text: "Duplexes, triplexes, 2-4 unit homes, and apartment buildings with tenants or vacancies.", href: "/services/sell-apartment-building-nj/", label: "Sell an apartment building" },
    { icon: Users, title: "Tenant-occupied rentals", text: "Tired-landlord exits, problem tenants, inherited rentals, and lease transfers handled properly.", href: "/services/sell-rental-property-nj/", label: "Sell a rental property" },
    { icon: KeyRound, title: "Inherited & estate homes", text: "Probate sales, out-of-state heirs, years of belongings, and homes that need a full cleanout.", href: "/services/sell-inherited-house-nj/", label: "Sell an inherited house" },
    { icon: Sparkles, title: "As-is & damaged homes", text: "Fire, flood, hoarder, vacant, code violations, liens, or deferred maintenance of any size.", href: "/services/sell-house-as-is-nj/", label: "Sell as-is" },
  ];

  return (
    <>
      <JsonLd data={[faqLd, serviceLd]} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/hero-home.webp" alt="" className="h-full w-full object-cover opacity-[0.22]" />
          <div className="absolute inset-0 hero-grain opacity-90" />
          <div className="absolute inset-0 dot-grid-light opacity-35" />
        </div>
        <div className="wrap relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow text-gold-2">
              <MapPin className="h-4 w-4" aria-hidden /> New Jersey cash home buyers
            </p>
            <h1 className="display mt-5 text-[2.85rem] leading-[0.98] text-white sm:text-[4rem] lg:text-[4.35rem]">
              Sell your New Jersey house{" "}
              <span className="relative inline-block text-gold-2">
                on your terms.
                <svg aria-hidden viewBox="0 0 300 18" className="absolute -bottom-2 left-0 h-3 w-full text-gold" preserveAspectRatio="none">
                  <path d="M4 12c50-8 105-9 160-5 45 3 88 2 132-3" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-7 text-paper/78">
              No repairs. No agent commissions. No showings. We buy houses, condos, townhomes, and multi-family properties
              as-is for cash in every New Jersey county, from the Delaware River to the Jersey Shore.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#offer" className="btn btn-gold !px-6 !py-3.5">
                Get My No-Obligation Offer <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <Link href="/how-it-works/" className="btn btn-ghost-light !px-6 !py-3.5">
                See how it works
              </Link>
            </div>
            <ul className="mt-7 grid max-w-xl gap-2.5 text-sm text-paper/82 sm:grid-cols-2">
              {["No agent fees or listing costs", "Sell completely as-is", "No showings or open houses", "No financing contingency"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-2">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-paper/55">
              <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold-2" aria-hidden /> Local NJ buyers</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold-2" aria-hidden /> Close on your timeline</span>
              <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-gold-2" aria-hidden /> No obligation to accept</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 hidden rounded-2xl border border-white/15 bg-ink/70 px-4 py-3 text-xs text-paper/80 backdrop-blur lg:block">
              <p className="font-extrabold text-white">21 counties. 564 municipalities.</p>
              <p className="mt-0.5 text-paper/55">Local data on every location page.</p>
            </div>
            <LeadForm variant="hero" />
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-b border-line bg-card">
        <div className="wrap grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
          {[
            { value: "21", label: "New Jersey counties served", sub: "Every county, no gaps" },
            { value: "564", label: "Cities, townships & boroughs", sub: "Local pages for each one" },
            { value: "$568,950", label: "Typical NJ home value", sub: "Zillow ZHVI, Nov 2026" },
            { value: "0", label: "Agent commissions with us", sub: "No listing fees either" },
          ].map((s, i) => (
            <div key={s.label} className={`px-1 py-6 sm:px-6 lg:py-8 ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i % 2 === 1 ? "border-l border-line pl-5 lg:border-l-0 lg:pl-6" : ""}`}>
              <p className="display text-3xl text-ink sm:text-4xl">{s.value}</p>
              <p className="mt-1.5 text-sm font-bold text-ink">{s.label}</p>
              <p className="mt-0.5 text-xs text-muted">{s.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CASH */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow text-gold">Why sellers call us</p>
            <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">
              A listing is built for the best case. A cash sale is built for real life.
            </h2>
            <p className="mt-5 text-[16.5px] leading-7 text-muted">
              A traditional sale can work well when the house is repaired, staged, and you have six months to wait.
              Most sellers who call us are not in that situation. They have a timeline, a repair list, an estate, a tenant,
              or a move that cannot wait for the perfect buyer.
            </p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-line bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home-suburban.webp" alt="A New Jersey suburban home with a landscaped front yard" className="h-56 w-full object-cover" loading="lazy" />
              <p className="border-t border-line px-4 py-2.5 text-[11px] text-soft">Photo: JERRYE &amp; ROY KLOTZ MD, CC BY-SA 4.0, via Wikimedia Commons</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Banknote, title: "No repairs or cleanout", text: "Leave the roof, the boiler, the basement, and the belongings. We price the property as it sits, and you do not write a single repair check." },
              { icon: Wallet, title: "No commissions or listing fees", text: "You are not paying 5% to 6% in agent commissions, plus staging, photography, and marketing. Normal seller closing costs still apply, and we spell them out early." },
              { icon: Clock, title: "No showings or open houses", text: "No strangers walking through your home, no last-minute cancellations, and no keeping the house spotless for weeks." },
              { icon: FileCheck2, title: "No financing to fall through", text: "We buy with cash, so there is no appraisal contingency, no mortgage underwriting deadline, and no buyer who loses their loan two days before closing." },
            ].map((f) => (
              <div key={f.title} className="card card-lift p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-soft text-gold">
                  <f.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{f.text}</p>
              </div>
            ))}
            <div className="sm:col-span-2 rounded-2xl border border-ink/10 bg-ink p-6 text-paper sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow text-gold-2">The honest tradeoff</p>
                  <p className="mt-2 max-w-xl text-[15.5px] leading-6 text-paper/85">
                    A cash offer is usually below full retail price. You are trading some top-end price for certainty, speed,
                    privacy, and an as-is sale. If listing makes more sense for your situation, we will tell you.
                  </p>
                </div>
                <Link href="/blog/cash-buyer-vs-listing-your-house-in-nj/" className="btn btn-white shrink-0 !px-5 !py-3 !text-sm">
                  Compare both paths
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-line bg-card py-16 sm:py-24">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Simple by design</p>
            <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">Three steps. No pressure at any of them.</h2>
            <p className="mt-4 text-[16.5px] leading-7 text-muted">
              You do not need to sign a listing agreement, order inspections, or commit to anything to see your offer.
            </p>
          </div>
          <div className="mt-11 grid gap-5 lg:grid-cols-3">
            {[
              { n: "01", icon: Home, title: "Tell us about the property", text: "Share the address, condition, occupancy, and your timeline. Photos are helpful but not required to start. It takes about two minutes." },
              { n: "02", icon: Handshake, title: "Review your no-obligation offer", text: "We look at the property, title, local market data, and repair needs, then call you to confirm details and send a written cash offer. You are free to say no." },
              { n: "03", icon: KeyRound, title: "Close at a New Jersey title company", text: "If you accept, we open title, coordinate the payoff and paperwork, and close at a local title company or attorney office. You pick the date." },
            ].map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-line bg-paper p-7">
                <div className="flex items-center justify-between">
                  <span className="step-num border-gold/40 bg-gold-soft text-gold">{s.n}</span>
                  <s.icon className="h-7 w-7 text-ink/30" aria-hidden />
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-ink">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-6 text-muted">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#offer" className="btn btn-gold">Start with your property <ArrowRight className="h-4 w-4" aria-hidden /></a>
            <Link href="/how-it-works/" className="text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
              Full walkthrough of the process
            </Link>
          </div>
        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-gold">What we buy</p>
              <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">Every kind of New Jersey property.</h2>
              <p className="mt-4 text-[16.5px] leading-7 text-muted">
                Single-family, condo, multi-family, rental, inherited, vacant, or damaged. If you own it in New Jersey, we will look at it.
              </p>
            </div>
            <Link href="/services/" className="btn btn-outline shrink-0 !py-3 !text-sm">All 18 seller services</Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {propertyTypes.map((p) => (
              <Link key={p.title} href={p.href} className="card card-lift group flex flex-col p-6">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-gold-2">
                    <p.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <ArrowRight className="h-5 w-5 text-ink/25 transition group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-ink">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{p.text}</p>
                <p className="mt-5 text-sm font-bold text-gold">{p.label} →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL COVERAGE */}
      <section className="relative overflow-hidden bg-ink py-16 text-paper sm:py-24">
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-25" />
        <div className="wrap relative">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="eyebrow text-gold-2">Local coverage</p>
              <h2 className="display mt-3 text-4xl text-white sm:text-5xl">From High Point to Cape May, we know the ground.</h2>
              <p className="mt-4 text-[16.5px] leading-7 text-paper/72">
                New Jersey is not one housing market. A 1940s river borough, a Route 78 commuter suburb, a Pine Barrens
                township, and a barrier-island condo live in different worlds. Every county and municipality page on this
                site carries local housing data, property tax context, and nearby towns so you can see how your town fits.
              </p>
            </div>
            <Link href="/counties/" className="btn btn-white shrink-0 !px-5 !py-3 !text-sm">Browse all 21 counties</Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {counties.map((c) => (
              <Link key={c.slug} href={`/counties/${c.slug}/`} className="group rounded-2xl border border-white/12 bg-white/[0.05] p-4 transition hover:border-gold/50 hover:bg-white/[0.09]">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[15px] font-extrabold text-white group-hover:text-gold-2">{c.name} County</p>
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-paper/30 transition group-hover:translate-x-0.5 group-hover:text-gold-2" aria-hidden />
                </div>
                <p className="mt-1 text-xs text-paper/50">{c.municipalityCount} {c.municipalityCount === 1 ? "municipality" : "municipalities"}</p>
                <p className="mt-3 text-[11px] font-semibold uppercase tracking-wide text-paper/40">Typical home value</p>
                <p className="text-lg font-extrabold text-gold-2">{currency(c.zhvi, { compact: true })}</p>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-paper/65">
            <span className="font-bold text-paper/90">Popular local pages:</span>
            {featured.map((m) => (
              <Link key={m.slug} href={`/sell-my-house-fast/${m.slug}/`} className="rounded-full border border-white/12 px-3 py-1 text-xs font-semibold text-paper/80 transition hover:border-gold/50 hover:text-gold-2">
                {m.displayName}
              </Link>
            ))}
          </div>

          {beverly ? (
            <div className="mt-10 grid overflow-hidden rounded-3xl border border-white/12 bg-white/[0.05] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-6 sm:p-8">
                <p className="eyebrow text-gold-2">See what local looks like</p>
                <h3 className="display mt-2 text-3xl text-white">We buy houses in Beverly, NJ</h3>
                <p className="mt-3 text-sm leading-6 text-paper/72">
                  Every location page includes real Census and Zillow data plus local context. Here is a sample from our{" "}
                  <Link href="/sell-my-house-fast/beverly-nj/" className="font-bold text-gold-2 underline underline-offset-2">Beverly page</Link>.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-paper/85">
                  <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-2" aria-hidden /> Typical home value: {currency(beverly.zhvi)} ({beverly.zhviChange1yPct !== null ? `${beverly.zhviChange1yPct > 0 ? "+" : ""}${beverly.zhviChange1yPct}%` : "N/A"} year over year)</li>
                  <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-2" aria-hidden /> Median property taxes: {currency(beverly.medianRealEstateTaxes)} per year ({beverly.effectiveTaxRatePct}% effective)</li>
                  <li className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-2" aria-hidden /> Typical home built around {beverly.medianYearBuilt}, {beverly.ownerOccupiedPct}% owner-occupied</li>
                </ul>
                <Link href="/sell-my-house-fast/beverly-nj/" className="btn btn-gold mt-6 !py-3 !text-sm">See the Beverly page <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </div>
              <div className="relative min-h-[240px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/home-crosswicks.webp" alt="A historic home on a quiet street in Crosswicks, New Jersey" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-4 right-4 text-[11px] text-white/80">Burlington County, NJ · Photo: Zeete, CC BY-SA 4.0, via Wikimedia Commons</p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* COMPARISON + BLOG */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div>
            <p className="eyebrow text-gold">Straight comparison</p>
            <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">Cash sale vs. traditional listing.</h2>
            <p className="mt-4 text-[16.5px] leading-7 text-muted">
              Neither path is right for every seller. Here is the honest side-by-side. For a deeper breakdown with a worked
              example, read our guide:{" "}
              <Link href="/blog/cash-buyer-vs-listing-your-house-in-nj/" className="font-bold text-ink underline decoration-gold decoration-2 underline-offset-4">
                Cash Buyer vs. Listing Your House in NJ
              </Link>.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line bg-card p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Typical NJ home value</p>
                <p className="display mt-1 text-3xl text-ink">{currency(STATE_STATS.zhvi)}</p>
                <p className="text-xs text-muted">Zillow ZHVI, Nov 2026</p>
              </div>
              <div className="rounded-2xl border border-line bg-card p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Median NJ property taxes</p>
                <p className="display mt-1 text-3xl text-ink">{currency(STATE_STATS.medianTaxes)}</p>
                <p className="text-xs text-muted">ACS 2020-2024, approx.</p>
              </div>
            </div>
          </div>
          <div className="card overflow-hidden">
            <div className="grid grid-cols-[1.15fr_0.9fr_0.9fr] gap-2 bg-ink px-5 py-4 text-[11px] font-extrabold uppercase tracking-wide text-paper sm:px-6">
              <span>What matters</span>
              <span className="text-gold-2">Cash sale with us</span>
              <span className="text-paper/65">Traditional listing</span>
            </div>
            {[
              ["Agent commission", "None", "Typically 5% to 6%"],
              ["Repairs & cleaning", "None, sold as-is", "Usually needed"],
              ["Showings & open houses", "None", "Multiple"],
              ["Financing / appraisal", "No contingency", "Can fall through"],
              ["Closing timeline", "Your choice, subject to title", "Often 60-120+ days"],
              ["Price", "Usually below retail", "Potentially full market"],
              ["Certainty", "High", "Depends on buyer and loan"],
            ].map(([label, cash, list], i) => (
              <div key={label} className={`grid grid-cols-[1.15fr_0.9fr_0.9fr] items-start gap-2 px-5 py-3.5 text-sm sm:px-6 ${i % 2 ? "bg-paper" : "bg-card"}`}>
                <span className="font-bold text-ink">{label}</span>
                <span className="flex items-start gap-1.5 text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden />{cash}</span>
                <span className="flex items-start gap-1.5 text-muted"><X className="mt-0.5 h-4 w-4 shrink-0 text-brick/70" aria-hidden />{list}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-gold">New Jersey seller resources</p>
              <h2 className="display mt-2 text-3xl text-ink sm:text-4xl">Read before you decide.</h2>
            </div>
            <Link href="/blog/" className="btn btn-outline shrink-0 !py-3 !text-sm">All {getBlogs().length} guides</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}/`} className="card card-lift group flex flex-col overflow-hidden">
                <div className="flex h-28 items-end bg-ink p-5">
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-gold-2">
                    {post.categorySlug.replace(/-/g, " ")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-extrabold leading-snug text-ink group-hover:text-gold">{post.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{post.excerpt}</p>
                  <p className="mt-4 text-xs font-semibold text-soft">{formatDate(post.publishedAt)} · {post.readingMinutes} min read</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-card py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">Questions sellers ask</p>
            <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">Straight answers, before you share your address.</h2>
            <p className="mt-4 text-[16px] leading-7 text-muted">
              Still have a question? Ask it in the form and we will answer it directly. No sales script.
            </p>
            <Link href="/faq/" className="mt-5 inline-flex text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
              Read all frequently asked questions
            </Link>
          </div>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
