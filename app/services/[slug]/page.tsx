import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Banknote, Check, Clock, FileCheck2, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { ServiceIcon, SERVICE_META } from "@/components/ServiceIcon";
import { getCounty, getService, getServiceBlogLinks, getServices } from "@/lib/data";
import { SITE } from "@/lib/site";
import { formatDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const path = `/services/${s.slug}/`;
  return {
    title: { absolute: s.seoTitle },
    description: s.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: `${SITE.url}${path}`,
      title: s.seoTitle,
      description: s.metaDescription,
      siteName: SITE.name,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: s.h1 }],
    },
    twitter: { card: "summary_large_image", title: s.seoTitle, description: s.metaDescription, images: [SITE.ogImage] },
  };
}

const QUICK_COUNTIES = ["bergen-county-nj", "burlington-county-nj", "camden-county-nj", "essex-county-nj", "mercer-county-nj", "middlesex-county-nj", "monmouth-county-nj", "morris-county-nj", "ocean-county-nj", "union-county-nj"];

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const path = `/services/${s.slug}/`;
  const group = SERVICE_META[s.slug]?.group || "Sell fast";
  const relatedServices = getServices().filter((x) => x.slug !== s.slug && SERVICE_META[x.slug]?.group === group).slice(0, 3);
  const fallbackRelated = getServices().filter((x) => x.slug !== s.slug && !relatedServices.find((r) => r.slug === x.slug)).slice(0, 3);
  const related = [...relatedServices, ...fallbackRelated].slice(0, 3);
  const posts = getServiceBlogLinks(s.slug, 3);
  const counties = QUICK_COUNTIES.map((slug) => getCounty(slug)).filter(Boolean);

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services/" },
    { name: s.h1 },
  ];
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/services/` },
      { "@type": "ListItem", position: 3, name: s.h1, item: `${SITE.url}${path}` },
    ],
  };
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.h1,
    serviceType: "Cash home buyer",
    description: s.metaDescription,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "State", name: "New Jersey" },
    url: `${SITE.url}${path}`,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={[breadcrumbLd, serviceLd, faqLd]} />

      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div aria-hidden className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />
        <div className="wrap relative py-8 sm:py-10 lg:py-14">
          <Breadcrumbs items={crumbs} light />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14">
            <div>
              <p className="eyebrow text-gold-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold/15">
                  <ServiceIcon slug={s.slug} className="h-4 w-4" />
                </span>
                {s.eyebrow || group}
              </p>
              <h1 className="display mt-4 text-[2.6rem] leading-[1] text-white sm:text-[3.4rem]">{s.h1}</h1>
              {s.introParagraphs.slice(0, 1).map((p, i) => (
                <p key={i} className="mt-5 max-w-xl text-[17px] leading-7 text-paper/78">{p}</p>
              ))}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#offer" className="btn btn-gold !px-6 !py-3.5">Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
                <Link href="/how-it-works/" className="btn btn-ghost-light !px-6 !py-3.5">How it works</Link>
              </div>
              <ul className="mt-7 grid max-w-xl gap-2.5 text-sm text-paper/82 sm:grid-cols-2">
                {["As-is, no repairs", "No agent commissions", "No showings", "No financing contingency"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-2">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <LeadForm variant="hero" title="Tell us about your situation" />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-card">
        <div className="wrap grid grid-cols-2 gap-y-6 py-7 sm:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {[
            { icon: Banknote, label: "Agent commissions", value: "None" },
            { icon: ShieldCheck, label: "Repairs or cleanout", value: "None, as-is" },
            { icon: FileCheck2, label: "Financing risk", value: "No contingency" },
            { icon: Clock, label: "Closing date", value: "Your choice*" },
          ].map((x, i) => (
            <div key={x.label} className={`${i % 2 === 1 ? "border-l border-line pl-4" : "pr-3"} lg:border-l-0 lg:px-5 lg:first:pl-0`}>
              <x.icon className="h-5 w-5 text-gold" aria-hidden />
              <p className="mt-2 text-[11px] font-extrabold uppercase tracking-wide text-muted">{x.label}</p>
              <p className="mt-1 text-xl font-extrabold text-ink">{x.value}</p>
            </div>
          ))}
        </div>
        <div className="wrap pb-3 text-[11px] text-soft">*Subject to title, payoff, and closing requirements. Normal seller closing costs still apply.</div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <article>
            {s.introParagraphs.slice(1).map((p, i) => (
              <p key={i} className="mb-5 text-[17px] leading-7 text-muted">{p}</p>
            ))}
            {s.sections.map((sec, i) => (
              <div key={sec.heading} className={`${i === 0 ? "mt-8" : "mt-10"} border-t border-line pt-8`}>
                <h2 className="display text-3xl text-ink sm:text-4xl">{sec.heading}</h2>
                <p className="mt-4 text-[16.5px] leading-7 text-muted">{sec.body}</p>
                {sec.bullets?.length ? (
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-[15px] leading-6 text-ink">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold">
                          <Check className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            <div className="mt-12 rounded-2xl border border-line bg-card p-6 sm:p-7">
              <h2 className="display text-2xl text-ink">How every sale works</h2>
              <ol className="mt-5 space-y-4">
                {[
                  ["Share the property details", "Address, condition, occupancy, and timeline. Photos are optional to start."],
                  ["Review your written cash offer", "We confirm the details, review title and local market data, and send a no-obligation offer."],
                  ["Close at a New Jersey title company", "We coordinate payoff, liens, and paperwork. You pick the closing date that works."],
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
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-2xl bg-ink p-6 text-paper">
              <p className="eyebrow text-gold-2">No repairs. No fees.</p>
              <p className="display mt-2 text-2xl text-white">See what your New Jersey property is worth as-is.</p>
              <p className="mt-2 text-sm leading-6 text-paper/70">Request a written, no-obligation cash offer. We review the property, condition, title, and local market data.</p>
              <a href="#offer" className="btn btn-gold mt-5 w-full !py-3 !text-sm">Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
              <p className="mt-3 text-center text-[11px] text-paper/45">No cost. No obligation to accept.</p>
            </div>
            <div className="card p-5">
              <p className="eyebrow text-gold">Popular counties</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {counties.map((c) => c ? (
                  <Link key={c.slug} href={`/counties/${c.slug}/`} className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-gold hover:text-gold">
                    {c.name}
                  </Link>
                ) : null)}
              </div>
              <Link href="/counties/" className="mt-4 inline-flex text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
                All 21 counties
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">Service FAQ</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Questions about this situation.</h2>
            <p className="mt-4 text-[15.5px] leading-7 text-muted">Every property is different. Tell us the details and we will give you a direct answer.</p>
            <a href="#offer" className="btn btn-gold mt-5 !py-3 !text-sm">Ask about your property</a>
          </div>
          <FaqList faqs={s.faqs} />
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-gold">Related services</p>
              <h2 className="display mt-2 text-3xl text-ink">Other ways we can help.</h2>
              <div className="mt-6 grid gap-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/services/${r.slug}/`} className="card card-lift group flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-gold-2">
                      <ServiceIcon slug={r.slug} className="h-4.5 w-4.5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[15px] font-extrabold text-ink group-hover:text-gold">{r.h1}</p>
                      <p className="mt-0.5 text-xs text-muted">{SERVICE_META[r.slug]?.short}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-ink/25 transition group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow text-gold">Keep reading</p>
              <h2 className="display mt-2 text-3xl text-ink">Guides for New Jersey sellers.</h2>
              <div className="mt-6 grid gap-3">
                {posts.map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}/`} className="card card-lift group p-4">
                    <p className="text-[11px] font-extrabold uppercase tracking-wide text-gold">{p.categorySlug.replace(/-/g, " ")}</p>
                    <p className="mt-1.5 text-[15px] font-extrabold leading-snug text-ink group-hover:text-gold">{p.title}</p>
                    <p className="mt-1 text-xs text-soft">{formatDate(p.publishedAt)} · {p.readingMinutes} min read</p>
                  </Link>
                ))}
              </div>
              <Link href="/blog/" className="mt-5 inline-flex text-sm font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:text-gold">
                Browse all seller guides
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to see what your property is worth as-is?"
        text="No repairs, no cleanout, no showings. Tell us about the property and we will follow up with a no-obligation cash offer."
        points={["No agent commissions or listing fees", "No repairs or cleaning required", "No financing contingency", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
