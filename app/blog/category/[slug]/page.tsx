import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_CATEGORIES, getCategory, getPostsByCategory } from "@/lib/data";
import { CATEGORY_IMAGES } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  const path = `/blog/category/${c.slug}/`;
  return {
    title: `${c.name} Guides for New Jersey Sellers`,
    description: c.description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: `${SITE.url}${path}`, title: `${c.name} | Jersey Home Cash Buyer`, description: c.description },
  };
}

export default async function BlogCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  const posts = getPostsByCategory(c.slug);
  const img = CATEGORY_IMAGES[c.slug];
  const otherCats = BLOG_CATEGORIES.filter((x) => x.slug !== c.slug);
  const path = `/blog/category/${c.slug}/`;
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${c.name} | Jersey Home Cash Buyer`,
    url: `${SITE.url}${path}`,
    description: c.description,
    hasPart: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE.url}/blog/${p.slug}/`, datePublished: p.publishedAt })),
  };

  return (
    <>
      <JsonLd data={collectionLd} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img?.src || SITE.ogImage} alt="" className="h-full w-full object-cover opacity-25" />
          <div aria-hidden className="hero-grain absolute inset-0 opacity-90" />
          <div aria-hidden className="dot-grid-light absolute inset-0 opacity-25" />
        </div>
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog/" }, { name: c.name }]} light />
          <p className="eyebrow mt-8 text-gold-2">Blog category · {posts.length} guides</p>
          <h1 className="display mt-3 max-w-3xl text-4xl text-white sm:text-5xl lg:text-6xl">{c.name}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/78">{c.description}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            {otherCats.map((x) => (
              <Link key={x.slug} href={`/blog/category/${x.slug}/`} className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold text-paper/85 transition hover:border-gold/50 hover:text-gold-2">
                {x.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}/`} className="card card-lift group flex flex-col overflow-hidden">
                <div className="relative aspect-[16/9] overflow-hidden bg-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img?.src || SITE.ogImage} alt={img?.alt || post.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-gold-2 backdrop-blur">{c.name}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-[19px] font-extrabold leading-snug text-ink group-hover:text-gold">{post.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{post.excerpt}</p>
                  <p className="mt-4 flex items-center gap-3 text-xs font-semibold text-soft">
                    <span>{formatDate(post.publishedAt)}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" aria-hidden /> {post.readingMinutes} min</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-2xl border border-line bg-card p-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold">All blog categories</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((x) => (
                <Link key={x.slug} href={`/blog/category/${x.slug}/`} className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${x.slug === c.slug ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink hover:border-gold hover:text-gold"}`}>
                  {x.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Have a New Jersey property to sell?"
        text="Tell us about the property, condition, and timeline. We will follow up with a no-obligation cash offer and a straight answer about whether it makes sense."
        points={["No agent commissions or listing fees", "No repairs, cleaning, or showings", "No financing contingency", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
