import { SITE } from "@/lib/site";
import { SITE_UPDATED, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";

const CHILDREN = [
  ["/sitemaps/pages.xml", 13],
  ["/sitemaps/counties.xml", 21],
  ["/sitemaps/cities.xml", 564],
  ["/sitemaps/services.xml", 18],
  ["/sitemaps/blog.xml", 36],
] as const;

export async function GET() {
  const lastmod = SITE_UPDATED.toISOString();
  const rows = CHILDREN.map(
    ([path]) => `  <sitemap>\n    <loc>${SITE.url}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`,
  ).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</sitemapindex>\n`;
  return xmlResponse(xml);
}
