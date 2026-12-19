import { BLOG_CATEGORIES, getAllMunicipalities, getBlogs, getCounties, getServices, STATE_STATS } from "@/lib/data";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const counties = getCounties().sort((a, b) => a.name.localeCompare(b.name));
  const services = getServices();
  const posts = getBlogs();
  const munis = getAllMunicipalities();
  const lines: string[] = [];
  lines.push(`# ${SITE.name}`);
  lines.push("");
  lines.push(`> ${SITE.tagline} Jersey Home Cash Buyer is a direct cash home buyer serving all ${STATE_STATS.counties} New Jersey counties and ${STATE_STATS.municipalities} municipalities. We buy houses, condos, townhomes, multi-family buildings, rental properties, mobile homes, and land as-is for cash, with no agent commissions, no repairs, no showings, and no financing contingency.`);
  lines.push("");
  lines.push("## Key facts");
  lines.push(`- Coverage: all ${STATE_STATS.counties} New Jersey counties and all ${STATE_STATS.municipalities} municipalities.`);
  lines.push(`- Property types: single-family, condo/townhome, 2-4 unit, apartment buildings, tenant-occupied rentals, inherited/estate, mobile homes, vacant land.`);
  lines.push(`- Typical NJ home value: $${STATE_STATS.zhvi.toLocaleString()} (Zillow ZHVI, November 2026).`);
  lines.push(`- Selling process: submit property details, review a written no-obligation cash offer, sign a purchase agreement, close at a New Jersey title company or attorney office.`);
  lines.push(`- Website: ${SITE.url}`);
  lines.push("");
  lines.push("## Main pages");
  for (const [label, href] of [
    ["New Jersey seller hub", "/new-jersey/"],
    ["All 21 counties", "/counties/"],
    ["All seller services", "/services/"],
    ["How it works", "/how-it-works/"],
    ["FAQ", "/faq/"],
    ["Contact / offer form", "/contact/"],
    ["Blog", "/blog/"],
    ["About", "/about/"],
    ["Data and sources", "/data-sources/"],
  ]) lines.push(`- [${label}](${SITE.url}${href})`);
  lines.push("");
  lines.push("## Services");
  for (const s of services) lines.push(`- [${s.h1}](${SITE.url}/services/${s.slug}/): ${s.metaDescription}`);
  lines.push("");
  lines.push("## Counties");
  for (const c of counties) lines.push(`- [${c.name} County](${SITE.url}/counties/${c.slug}/): ${c.municipalityCount} municipalities, typical home value $${(c.zhvi || 0).toLocaleString()} (Zillow, Nov 2026), median property taxes about $${(c.medianRealEstateTaxes || 0).toLocaleString()} (ACS 2020-2024).`);
  lines.push("");
  lines.push("## Blog categories");
  for (const cat of BLOG_CATEGORIES) lines.push(`- [${cat.name}](${SITE.url}/blog/category/${cat.slug}/): ${cat.description}`);
  lines.push("");
  lines.push("## Recent guides");
  for (const p of posts.slice(0, 10)) lines.push(`- [${p.title}](${SITE.url}/blog/${p.slug}/): ${p.excerpt}`);
  lines.push("");
  lines.push("## Municipality pages");
  lines.push(`Every New Jersey municipality has a local page at ${SITE.url}/sell-my-house-fast/<municipality-slug>/. The sitemap lists all ${munis.length} pages:`);
  lines.push(`- [XML sitemap](${SITE.url}/sitemap.xml)`);
  lines.push("");
  lines.push("## Not legal, tax, or financial advice");
  lines.push("Content on this site is general information. Offers are subject to property review, clear title, and closing requirements. Jersey Home Cash Buyer is a direct cash buyer, not a law firm, tax advisor, or licensed real estate brokerage.");
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
