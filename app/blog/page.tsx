import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_CATEGORIES, getBlogs, getCategoryCounts } from "@/lib/data";
import { CATEGORY_IMAGES } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Jersey Home Selling Guides & Market Data",
  description:
    "Practical, New Jersey-specific guides on selling a house fast, as-is, for cash, during probate, foreclosure, divorce, or with tenants. Local market data and plain-English answers.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndexPage() {
  const posts = getBlogs();
  const counts = getCategoryCounts();
  const featured = posts[0];
  const rest = posts.slice(1);
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Jersey Home Cash Buyer Blog",
    url: `${SITE.url}/blog/`,
    description: "New Jersey home selling guides, market data, and seller resources.",
    blogPost: posts.slice(0, 10).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE.url}/blog/${p.slug}/`,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt,
    })),
  };

  return (
    <>
      <JsonLd data={blogLd} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} light />
          <p className="eyebrow mt-8 text-gold-2"><BookOpen className="h-4 w-4" aria-hidden /> New Jersey seller resources</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            Straight answers for New Jersey home sellers.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/75">
            {posts.length} in-depth guides on fast sales, as-is purchases, probate and inherited homes, foreclosure,
            divorce, rentals, property taxes, and local market conditions, written for New Jersey, not anywhere USA.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {BLOG_CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/blog/category/${c.slug}/`} className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold text-paper/85 transition hover:border-gold/50 hover:text-gold-2">
                {c.name} <span className="ml-1 text-paper/40">{counts[c.slug] || 0}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {featured ? (
        <section className="border-b border-line bg-card py-12 sm:py-16">
          <div className="wrap grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <Link href={`/blog/${featured.slug}/`} className="group relative block overflow-hidden rounded-3xl border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={CATEGORY_IMAGES[featured.categorySlug]?.src || "/images/hero-home.webp"} alt={CATEGORY_IMAGES[featured.categorySlug]?.alt || featured.title} className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-gold px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white">Latest guide</span>
              <p className="absolute bottom-4 left-5 right-5 text-[11px] text-white/80">{CATEGORY_IMAGES[featured.categorySlug]?.credit}</p>
            </Link>
            <div>
              <Link href={`/blog/category/${featured.categorySlug}/`} className="eyebrow text-gold">
                {BLOG_CATEGORIES.find((c) => c.slug === featured.categorySlug)?.name}
              </Link>
              <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">
                <Link href={`/blog/${featured.slug}/`} className="hover:text-gold">{featured.title}</Link>
              </h2>
              <p className="mt-4 text-[16.5px] leading-7 text-muted">{featured.excerpt}</p>
              <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-soft">
                <span>{featured.author}</span>
                <span>{formatDate(featured.publishedAt)}</span>
                <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden /> {featured.readingMinutes} min read</span>
              </p>
              <Link href={`/blog/${featured.slug}/`} className="btn btn-gold mt-6 !py-3 !text-sm">
                Read the guide <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper py-14 sm:py-20">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold">All guides</p>
              <h2 className="display mt-2 text-3xl text-ink sm:text-4xl">Browse by topic.</h2>
            </div>
            <span className="hidden text-sm font-semibold text-soft sm:block">{posts.length} articles</span>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => {
              const img = CATEGORY_IMAGES[post.categorySlug];
              const cat = BLOG_CATEGORIES.find((c) => c.slug === post.categorySlug);
              return (
                <Link key={post.slug} href={`/blog/${post.slug}/`} className="card card-lift group flex flex-col overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img?.src || "/images/hero-home.webp"} alt={img?.alt || post.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-gold-2 backdrop-blur">
                      {cat?.name || post.categorySlug}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[18px] font-extrabold leading-snug text-ink group-hover:text-gold">{post.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted">{post.excerpt}</p>
                    <p className="mt-4 flex items-center gap-3 text-xs font-semibold text-soft">
                      <span>{formatDate(post.publishedAt)}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden /> {post.readingMinutes} min</span>
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a New Jersey property to sell?"
        text="Skip the guesswork. Tell us about the property, condition, and timeline, and we will follow up with a no-obligation cash offer."
        points={["No agent commissions or listing fees", "No repairs, cleaning, or showings", "No financing contingency", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
