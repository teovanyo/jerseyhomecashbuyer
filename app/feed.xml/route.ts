import { getBlogs } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function GET() {
  const posts = getBlogs();
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE.url}/blog/${p.slug}/</link>
      <guid isPermaLink="true">${SITE.url}/blog/${p.slug}/</guid>
      <pubDate>${new Date(p.publishedAt + "T12:00:00Z").toUTCString()}</pubDate>
      <dc:creator>${esc(p.author)}</dc:creator>
      <category>${esc(p.categorySlug)}</category>
      <description>${esc(p.excerpt)}</description>
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Jersey Home Cash Buyer Blog</title>
    <link>${SITE.url}/blog/</link>
    <description>New Jersey home selling guides, market data, and seller resources.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date("2026-12-19T12:00:00Z").toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
