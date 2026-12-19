import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Check, Clock, List, ShieldAlert, UserRound } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { getBlog, getCategory, getRelatedPosts, getBlogs, BLOG_CATEGORIES } from "@/lib/data";
import { CATEGORY_IMAGES, extractHeadings, renderMarkdown } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { SITE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogs().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}/`;
  const img = CATEGORY_IMAGES[post.categorySlug];
  return {
    title: { absolute: post.seoTitle },
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: `${SITE.url}${path}`,
      title: post.title,
      description: post.metaDescription,
      siteName: SITE.name,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      tags: post.keywords,
      images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.metaDescription, images: [SITE.ogImage] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) notFound();
  const cat = getCategory(post.categorySlug);
  const img = CATEGORY_IMAGES[post.categorySlug];
  const related = getRelatedPosts(post, 3);
  const headHtml = renderMarkdown(post.bodyMarkdown);
  const toc = extractHeadings(post.bodyMarkdown).filter((h) => h.depth === 2);
  const path = `/blog/${post.slug}/`;

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog/" },
    ...(cat ? [{ name: cat.name, href: `/blog/category/${cat.slug}/` }] : []),
    { name: post.title },
  ];
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog/` },
      ...(cat ? [{ "@type": "ListItem", position: 3, name: cat.name, item: `${SITE.url}/blog/category/${cat.slug}/` }] : []),
      { "@type": "ListItem", position: cat ? 4 : 3, name: post.title, item: `${SITE.url}${path}` },
    ],
  };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    wordCount: post.wordCount,
    articleSection: cat?.name,
    keywords: post.keywords.join(", "),
    inLanguage: "en-US",
    author: { "@type": "Organization", name: post.author, url: SITE.url },
    publisher: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}${path}` },
    image: `${SITE.url}${img?.src || SITE.ogImage}`,
  };
  const faqLd = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <>
      <JsonLd data={faqLd ? [breadcrumbLd, articleLd, faqLd] : [breadcrumbLd, articleLd]} />

      <section className="border-b border-line bg-card">
        <div className="wrap py-7 sm:py-10">
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto mt-7 max-w-4xl text-center">
            {cat ? (
              <Link href={`/blog/category/${cat.slug}/`} className="eyebrow text-gold">
                {cat.name}
              </Link>
            ) : null}
            <h1 className="display mt-3 text-[2.35rem] leading-[1.05] text-ink sm:text-[3.25rem]">{post.title}</h1>
            <p className="mx-auto mt-5 max-w-3xl text-[17px] leading-7 text-muted">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted">
              <span className="inline-flex items-center gap-1.5"><UserRound className="h-3.5 w-3.5 text-gold" aria-hidden /> {post.author}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden /> Published {formatDate(post.publishedAt)}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-gold" aria-hidden /> {post.readingMinutes} min read</span>
            </div>
          </div>
          <figure className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-3xl border border-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img?.src || SITE.ogImage} alt={img?.alt || post.title} className="aspect-[16/8] w-full object-cover" />
            <figcaption className="border-t border-line bg-paper px-4 py-2 text-right text-[11px] text-soft">{img?.credit}</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
          <article>
            <div className="prose-j" dangerouslySetInnerHTML={{ __html: headHtml }} />

            {post.faqs?.length ? (
              <div className="mt-14 rounded-2xl border border-line bg-card p-6 sm:p-8">
                <p className="eyebrow text-gold">Quick answers</p>
                <h2 className="display mt-2 text-3xl text-ink">Frequently asked questions</h2>
                <div className="mt-4">
                  <FaqList faqs={post.faqs} />
                </div>
              </div>
            ) : null}

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-gold/30 bg-gold-soft/40 p-5 text-sm leading-6 text-ink">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
              <p>
                <strong>General information, not advice.</strong> This article is for general education and is not legal, tax, or financial advice.
                New Jersey rules and local programs change. Talk with a New Jersey real estate attorney, CPA, lender, or housing counselor before making a decision.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-line bg-card p-6 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-gold-2">
                <UserRound className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="font-extrabold text-ink">{post.author}</p>
                <p className="mt-1 text-sm leading-6 text-muted">
                  The Jersey Home Cash Buyer team writes practical guides for New Jersey homeowners, executors, landlords, and families
                  navigating a sale. We are direct cash buyers, not attorneys or tax advisors.
                </p>
              </div>
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            {toc.length > 2 ? (
              <div className="card p-5">
                <p className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold">
                  <List className="h-4 w-4" aria-hidden /> In this guide
                </p>
                <nav aria-label="Table of contents" className="mt-3 space-y-1.5 border-l border-line pl-3">
                  {toc.map((h) => (
                    <a key={h.id} href={`#${h.id}`} className="block text-[13px] leading-5 text-muted transition hover:text-ink">
                      {h.text}
                    </a>
                  ))}
                </nav>
              </div>
            ) : null}
            <div className="overflow-hidden rounded-2xl bg-ink p-6 text-paper">
              <p className="eyebrow text-gold-2">No repairs. No fees.</p>
              <p className="display mt-2 text-2xl text-white">See what your NJ property is worth as-is.</p>
              <p className="mt-2 text-sm leading-6 text-paper/70">Request a written, no-obligation cash offer. We review the property, condition, title, and local market data.</p>
              <ul className="mt-4 space-y-2 text-[13px] text-paper/85">
                {["No agent commissions", "No repairs or cleanout", "No showings or financing risk"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0 text-gold-2" aria-hidden />{x}</li>
                ))}
              </ul>
              <a href="#offer" className="btn btn-gold mt-5 w-full !py-3 !text-sm">Get My Cash Offer <ArrowRight className="h-4 w-4" aria-hidden /></a>
            </div>
            <div className="card p-5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold">Browse topics</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BLOG_CATEGORIES.map((c) => (
                  <Link key={c.slug} href={`/blog/category/${c.slug}/`} className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${c.slug === post.categorySlug ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink hover:border-gold hover:text-gold"}`}>
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-card py-14 sm:py-16">
        <div className="wrap">
          <p className="eyebrow text-gold">Keep reading</p>
          <h2 className="display mt-2 text-3xl text-ink">More New Jersey seller guides.</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {related.map((p) => {
              const ri = CATEGORY_IMAGES[p.categorySlug];
              return (
                <Link key={p.slug} href={`/blog/${p.slug}/`} className="card card-lift group flex flex-col overflow-hidden">
                  <div className="relative aspect-[16/8] overflow-hidden bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={ri?.src || SITE.ogImage} alt={ri?.alt || p.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-extrabold leading-snug text-ink group-hover:text-gold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted">{p.excerpt}</p>
                    <p className="mt-4 text-xs font-semibold text-soft">{formatDate(p.publishedAt)} · {p.readingMinutes} min read</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        title="Talk to a local New Jersey cash buyer."
        text="No script, no pressure, and no obligation. Tell us about the property and we will tell you what we can do."
        points={["No agent commissions or listing fees", "No repairs, cleaning, or showings", "No financing contingency", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
