import type { MetadataRoute } from "next";
import { BLOG_CATEGORIES, getAllMunicipalities, getBlogs, getCounties, getServices } from "@/lib/data";
import { SITE } from "@/lib/site";

export const SITE_UPDATED = new Date("2026-12-19T12:00:00.000Z");

type Entry = MetadataRoute.Sitemap[number];

function entry(path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "weekly", lastModified: Date = SITE_UPDATED): Entry {
  return { url: `${SITE.url}${path}`, lastModified, changeFrequency, priority };
}

export function pageEntries(): Entry[] {
  const entries: Entry[] = [
    entry("/", 1, "weekly"),
    entry("/new-jersey/", 0.95, "weekly"),
    entry("/counties/", 0.9, "weekly"),
    entry("/services/", 0.9, "weekly"),
    entry("/how-it-works/", 0.8, "monthly"),
    entry("/about/", 0.6, "monthly"),
    entry("/faq/", 0.7, "monthly"),
    entry("/contact/", 0.7, "monthly"),
    entry("/blog/", 0.85, "daily"),
    entry("/data-sources/", 0.3, "monthly"),
    entry("/photo-credits/", 0.2, "yearly"),
    entry("/privacy/", 0.2, "yearly"),
    entry("/terms/", 0.2, "yearly"),
  ];
  for (const cat of BLOG_CATEGORIES) entries.push(entry(`/blog/category/${cat.slug}/`, 0.6, "weekly"));
  return entries;
}

export function countyEntries(): Entry[] {
  return getCounties().map((c) => entry(`/counties/${c.slug}/`, 0.9, "weekly"));
}

export function cityEntries(): Entry[] {
  return getAllMunicipalities().map((m) => entry(`/sell-my-house-fast/${m.slug}/`, 0.8, "monthly"));
}

export function serviceEntries(): Entry[] {
  return getServices().map((s) => entry(`/services/${s.slug}/`, 0.85, "weekly"));
}

export function blogEntries(): Entry[] {
  return getBlogs().map((p) => entry(`/blog/${p.slug}/`, 0.75, "monthly", new Date(`${p.updatedAt}T12:00:00.000Z`)));
}

export function allEntries(): Entry[] {
  return [...pageEntries(), ...countyEntries(), ...serviceEntries(), ...blogEntries(), ...cityEntries()];
}

function xmlEscape(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function renderUrlset(entries: Entry[]) {
  const rows = entries
    .map((e) => {
      const lastmod = e.lastModified ? new Date(e.lastModified).toISOString() : SITE_UPDATED.toISOString();
      return `  <url>\n    <loc>${xmlEscape(e.url)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${e.changeFrequency || "weekly"}</changefreq>\n    <priority>${e.priority ?? 0.5}</priority>\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

export function xmlResponse(xml: string) {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
