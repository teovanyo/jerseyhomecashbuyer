import type { MetadataRoute } from "next";
import { BLOG_CATEGORIES, getAllMunicipalities, getBlogs, getCounties, getServices } from "@/lib/data";
import { SITE } from "@/lib/site";

const UPDATED = new Date("2026-12-19T12:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const staticPaths: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/new-jersey/", priority: 0.95, freq: "weekly" },
    { path: "/counties/", priority: 0.9, freq: "weekly" },
    { path: "/services/", priority: 0.9, freq: "weekly" },
    { path: "/how-it-works/", priority: 0.8, freq: "monthly" },
    { path: "/about/", priority: 0.6, freq: "monthly" },
    { path: "/faq/", priority: 0.7, freq: "monthly" },
    { path: "/contact/", priority: 0.7, freq: "monthly" },
    { path: "/blog/", priority: 0.85, freq: "daily" },
    { path: "/data-sources/", priority: 0.3, freq: "monthly" },
    { path: "/photo-credits/", priority: 0.2, freq: "yearly" },
    { path: "/privacy/", priority: 0.2, freq: "yearly" },
    { path: "/terms/", priority: 0.2, freq: "yearly" },
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((s) => ({
    url: `${base}${s.path}`,
    lastModified: UPDATED,
    changeFrequency: s.freq,
    priority: s.priority,
  }));

  for (const c of getCounties()) {
    entries.push({ url: `${base}/counties/${c.slug}/`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.9 });
  }
  for (const s of getServices()) {
    entries.push({ url: `${base}/services/${s.slug}/`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.85 });
  }
  for (const cat of BLOG_CATEGORIES) {
    entries.push({ url: `${base}/blog/category/${cat.slug}/`, lastModified: UPDATED, changeFrequency: "weekly", priority: 0.6 });
  }
  for (const p of getBlogs()) {
    entries.push({
      url: `${base}/blog/${p.slug}/`,
      lastModified: new Date(`${p.updatedAt}T12:00:00.000Z`),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }
  for (const m of getAllMunicipalities()) {
    entries.push({ url: `${base}/sell-my-house-fast/${m.slug}/`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 });
  }
  return entries;
}
