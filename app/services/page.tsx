import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon, SERVICE_META } from "@/components/ServiceIcon";
import { getServices } from "@/lib/data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Jersey Seller Services | We Buy Houses As-Is",
  description:
    "Every way Jersey Home Cash Buyer helps New Jersey homeowners sell: fast cash sales, as-is purchases, inherited homes, foreclosure options, condos, rentals, and apartment buildings.",
  alternates: { canonical: "/services/" },
};

const GROUPS = ["Sell fast", "Life situations", "Property types"];

export default function ServicesPage() {
  const services = getServices();
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Jersey Home Cash Buyer services",
    itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.h1, url: `${SITE.url}/services/${s.slug}/` })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services" }]} light />
          <p className="eyebrow mt-8 text-gold-2">Seller services</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            Whatever the situation, there is a clean way to sell.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/75">
            We buy houses, condos, townhomes, multi-family buildings, rental properties, mobile homes, and land across
            New Jersey. Every service below is an as-is cash purchase with no agent commissions, no repairs, and no showings.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#offer" className="btn btn-gold">Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
            <Link href="/how-it-works/" className="btn btn-ghost-light">How it works</Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap space-y-14">
          {GROUPS.map((group) => {
            const list = services.filter((s) => SERVICE_META[s.slug]?.group === group);
            return (
              <div key={group}>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow text-gold">{group}</p>
                    <h2 className="display mt-2 text-3xl text-ink sm:text-4xl">
                      {group === "Sell fast" ? "Sell quickly and as-is" : group === "Life situations" ? "When life makes the decision for you" : "Every property type"}
                    </h2>
                  </div>
                  <span className="hidden text-sm font-semibold text-soft sm:block">{list.length} services</span>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}/`} className="card card-lift group flex flex-col p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-gold-2">
                          <ServiceIcon slug={s.slug} />
                        </div>
                        <ArrowRight className="h-5 w-5 text-ink/25 transition group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden />
                      </div>
                      <h3 className="mt-5 text-xl font-extrabold leading-snug text-ink group-hover:text-gold">{s.h1}</h3>
                      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{SERVICE_META[s.slug]?.short || s.metaDescription}</p>
                      <p className="mt-5 text-sm font-bold text-gold">Learn more →</p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line bg-card py-14">
        <div className="wrap grid gap-8 lg:grid-cols-3">
          {[
            ["Every county", "We buy in all 21 New Jersey counties and all 564 municipalities. Start with your county page.", "/counties/"],
            ["Every situation", "Inherited, divorce, foreclosure, tenants, hoarder, fire, flood, or simply tired of the house.", "/blog/"],
            ["Every question", "Read straight answers about offers, fees, timelines, title, and closings in New Jersey.", "/faq/"],
          ].map(([title, text, href]) => (
            <Link key={title} href={href} className="group">
              <h2 className="display text-2xl text-ink group-hover:text-gold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-gold">Explore <ArrowRight className="h-4 w-4" aria-hidden /></p>
            </Link>
          ))}
        </div>
      </section>

      <CTASection
        title="Not sure which option fits your property?"
        text="Describe the property and the situation. We will tell you what we can do, what it would look like, and whether a cash sale even makes sense for you."
        points={["No obligation and no pressure", "No agent commissions or listing fees", "No repairs, cleaning, or showings", "Local New Jersey buyers"]}
      />
    </>
  );
}
