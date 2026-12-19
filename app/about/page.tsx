import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { STATE_STATS } from "@/lib/data";
import { SITE } from "@/lib/site";
import { number } from "@/lib/format";

export const metadata: Metadata = {
  title: { absolute: "About Jersey Home Cash Buyer | Local NJ Cash Buyers" },
  description:
    "Jersey Home Cash Buyer is a direct New Jersey cash home buyer serving all 21 counties and 564 municipalities. Learn how we operate, what we buy, and the standards we hold ourselves to.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Jersey Home Cash Buyer",
    url: `${SITE.url}/about/`,
    mainEntity: { "@id": `${SITE.url}/#organization` },
  };
  return (
    <>
      <JsonLd data={orgLd} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About" }]} light />
          <p className="eyebrow mt-8 text-gold-2"><ShieldCheck className="h-4 w-4" aria-hidden /> About us</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            A local cash buyer for the whole state, not just one exit off the turnpike.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/75">
            Jersey Home Cash Buyer buys residential and multi-family property as-is for cash in all 21 New Jersey counties
            and all 564 municipalities. We are direct buyers, not a listing site and not an agent referral service.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#offer" className="btn btn-gold">Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
            <Link href="/how-it-works/" className="btn btn-ghost-light">How it works</Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">Why we exist</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Most home sales are built for houses that are ready. Many New Jersey houses are not.</h2>
            <div className="prose-j mt-5 !text-[16.5px]">
              <p>
                New Jersey&apos;s housing stock is older than most of the country. Across the state&apos;s 564 municipalities, Census
                estimates put the median home at roughly {STATE_STATS.medianYearBuilt}, and the median property tax bill at about
                ${number(STATE_STATS.medianTaxes)} a year. A large share of homes are owned by long-time owners, estates, or
                small landlords who are dealing with roofs, boilers, tenants, belongings, or a timeline that a traditional
                listing cannot accommodate.
              </p>
              <p>
                A listing asks you to fix the house, empty it, stage it, keep it show-ready, and wait for a buyer whose
                mortgage, appraisal, and inspection all have to hold together. That works for many sellers, and we tell people
                so. But when the house is full, tired, rented, inherited, or the calendar is tight, a direct as-is purchase
                can be the more rational choice.
              </p>
              <p>
                We built Jersey Home Cash Buyer to be the local option for those situations in every part of the state, with
                real information about each town instead of one generic page with the town name swapped in.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="card p-6">
              <p className="eyebrow text-gold">Coverage</p>
              <p className="display mt-2 text-4xl text-ink">21 counties. 564 municipalities.</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                From Newark, Jersey City, and Paterson to Beverly, Walpack, Cape May Point, and every borough, township, town,
                city, and village in between.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Single-family", "Condos & townhomes", "2-4 unit homes", "Apartment buildings", "Rental properties", "Mobile homes", "Land"].map((x) => (
                  <span key={x} className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink">{x}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-ink p-6 text-paper">
              <p className="eyebrow text-gold-2">Direct buyer, not a wholesaler</p>
              <p className="mt-2 text-[15.5px] leading-7 text-paper/85">
                We do not ask you to sign a contract so we can shop it to another investor. We evaluate the property, make our
                own offer, and close through title. If an offer includes an assignment or a partner, we will tell you up front.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">How we operate</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">The standards behind every offer.</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "Numbers in writing", d: "We explain how we arrived at an offer and what costs will be paid at closing. You see the net before you commit." },
              { t: "No fees to get an offer", d: "We do not charge application fees, valuation fees, or listing fees. There is no contract until both sides sign." },
              { t: "As-is means as-is", d: "You do not need to repair, paint, clean, stage, or empty the property. Take what you want and leave the rest." },
              { t: "Local closing partners", d: "Closings happen at New Jersey title companies or attorney offices. You can have your own attorney review the contract." },
              { t: "Straight about the tradeoff", d: "A cash offer is usually below retail price. If listing your home is likely to net you more and you have time, we will say so." },
              { t: "Privacy first", d: "Your information is used to evaluate the property and respond. We do not sell leads or publish your address." },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl border border-line bg-paper p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-soft text-gold">
                  <Check className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-ink">{x.t}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow text-gold">What we are not</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">We will not pretend to be something we are not.</h2>
            <div className="prose-j mt-5 !text-[16px]">
              <p>
                We are not a law firm, a tax advisor, a credit counselor, or a licensed real estate brokerage. We do not give
                legal, tax, or financial advice. For probate, foreclosure, divorce, tax, or title questions, you should talk
                with a New Jersey attorney, CPA, lender, or housing counselor.
              </p>
              <p>
                We are also not the right fit for every seller. If your home is in good condition, you have six months, and
                you want top retail dollar, a traditional listing may be the better path. Our job is to be a clear, honest
                option when speed, certainty, privacy, and as-is condition matter more than the last dollar.
              </p>
            </div>
            <Link href="/data-sources/" className="mt-5 inline-flex text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
              How we source our local data
            </Link>
          </div>
          <div className="card p-7">
            <p className="eyebrow text-gold">Have a property in mind?</p>
            <h2 className="display mt-2 text-3xl text-ink">Tell us what you are working with.</h2>
            <p className="mt-3 text-[15.5px] leading-7 text-muted">
              Whether it is a clean colonial, a rented duplex, a hoarder house, or an estate that has been sitting for two
              years, we will look at it and give you a straight answer.
            </p>
            <a href="#offer" className="btn btn-gold mt-6">Get My No-Obligation Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
          </div>
        </div>
      </section>

      <CTASection
        title="Sell your New Jersey property as-is."
        text="No repairs, no cleaning, no showings, no agent commissions. Tell us about the property and we will follow up with a written cash offer."
        points={["Direct New Jersey cash buyer", "All 21 counties and 564 municipalities", "No obligation to accept", "Close at a NJ title company or attorney office"]}
      />
    </>
  );
}
