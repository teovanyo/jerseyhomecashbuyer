import type { Metadata } from "next";
import Link from "next/link";
import { Check, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { getCountiesByPopulation } from "@/lib/data";
import { SITE } from "@/lib/site";
import { currency } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact | Get a Cash Offer for Your New Jersey Property",
  description:
    "Contact Jersey Home Cash Buyer for a no-obligation cash offer on your New Jersey house, condo, or multi-family property. No repairs, no agent fees, no showings.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const counties = getCountiesByPopulation();
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Jersey Home Cash Buyer",
    url: `${SITE.url}/contact/`,
    mainEntity: { "@id": `${SITE.url}/#organization` },
  };
  return (
    <>
      <JsonLd data={contactLd} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} light />
          <p className="eyebrow mt-8 text-gold-2"><Mail className="h-4 w-4" aria-hidden /> Contact</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            Tell us about your New Jersey property.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/75">
            Use the form below or the offer form on any page. We will review the property details and follow up with a
            no-obligation cash offer or a direct answer to your question.
          </p>
        </div>
      </section>

      <section id="offer" className="scroll-mt-24 bg-paper py-14 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="eyebrow text-gold">What happens next</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">No script. No pressure. No fee.</h2>
            <p className="mt-4 text-[16px] leading-7 text-muted">
              We use the details you share to understand the property, review local market data and title, and contact you
              with questions or an offer. We do not sell your information or add you to a marketing list.
            </p>
            <ol className="mt-7 space-y-5">
              {[
                ["We review your submission", "We look at the town, property type, condition, occupancy, and timeline, then pull the local data."],
                ["We reach out with questions", "A quick call or text to confirm details like mortgage balance, access, tenants, or probate status."],
                ["You get a written offer", "If the property fits, we send a no-obligation cash offer and explain the numbers and closing costs."],
                ["You decide", "Accept, negotiate, or walk away. If a listing is a better fit, we will tell you."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="step-num shrink-0 border-gold/40 bg-gold-soft text-gold">{`0${i + 1}`}</span>
                  <div>
                    <p className="font-extrabold text-ink">{t}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-2xl border border-line bg-card p-5">
              <p className="flex items-center gap-2 text-sm font-extrabold text-ink"><ShieldCheck className="h-4 w-4 text-gold" aria-hidden /> Prefer to skip the form?</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                {SITE.phone ? (
                  <>Call or text <a href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`} className="font-bold text-ink underline decoration-gold decoration-2 underline-offset-4">{SITE.phone}</a>.</>
                ) : (
                  <>Use the form on this page. It is the fastest way to get the right details to us, and you can add your phone number for a call or text back.</>
                )}
              </p>
              {SITE.email ? (
                <p className="mt-2 text-sm text-muted">Email: <a href={`mailto:${SITE.email}`} className="font-bold text-ink underline decoration-gold decoration-2 underline-offset-4">{SITE.email}</a></p>
              ) : null}
            </div>
            <div className="mt-6 flex items-start gap-3 text-sm leading-6 text-muted">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
              <p>
                <strong className="text-ink">Service area:</strong> all 21 New Jersey counties and all 564 municipalities, from {counties[counties.length - 1]?.name} County to {counties[0]?.name} County. Typical county home values range from {currency(counties[counties.length - 1]?.zhvi)} to {currency(counties[0]?.zhvi)}.
              </p>
            </div>
          </div>
          <div>
            <LeadForm variant="full" title="Request your no-obligation offer" subtitle="The more you tell us, the more useful our first response will be. Required fields are marked with an asterisk." />
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-muted">
              {["No agent fees", "No repairs", "No showings", "No obligation"].map((x) => (
                <span key={x} className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-gold" aria-hidden />{x}</span>
              ))}
              <Link href="/privacy/" className="underline underline-offset-2 hover:text-ink">Privacy policy</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
