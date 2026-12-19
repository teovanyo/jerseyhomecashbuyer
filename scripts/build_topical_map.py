#!/usr/bin/env python3
"""Create the keyword/topical map exports from the data collected with treg and our dataset."""
import csv
import json
import os
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
RES = os.path.join(ROOT, "research")
os.makedirs(RES, exist_ok=True)

kw = json.load(open(os.path.join(DATA, "keywords.json")))
rows = kw["rows"]
munis = json.load(open(os.path.join(DATA, "municipalities.json")))
counties = json.load(open(os.path.join(DATA, "counties.json")))
services = json.load(open(os.path.join(DATA, "services.json")))
blogs = json.load(open(os.path.join(DATA, "blogs.json")))

# keywords.csv
with open(os.path.join(RES, "keywords.csv"), "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["keyword", "volume", "difficulty", "cpc_usd", "intents", "cluster", "target_url", "source", "found"])
    for r in rows:
        w.writerow([r["keyword"], r.get("volume") if r.get("volume") is not None else "", r.get("difficulty") if r.get("difficulty") is not None else "", r.get("cpc") if r.get("cpc") is not None else "", "|".join(r.get("intents") or []), r["cluster"], r["targetUrl"], r.get("source", ""), "yes" if r.get("found") else "no"])

# local keyword matrix
with open(os.path.join(RES, "local-keyword-matrix.csv"), "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["municipality", "slug", "county", "type", "population", "typical_home_value", "target_url", "keyword_sell_fast", "keyword_we_buy", "keyword_cash_buyers", "keyword_as_is", "keyword_cash_offer"])
    for m in munis:
        nm = m["plainName"]
        # keep the same primary-name rule used by the keyword pull
        same = [x for x in munis if x["plainName"].lower() == m["plainName"].lower()]
        is_primary = max(same, key=lambda x: x.get("population") or 0)["slug"] == m["slug"]
        if is_primary:
            base = nm.lower()
            names = [base] + ([base + " township"] if m["type"] == "Township" else [])
        else:
            base = f"{nm.lower()} {m['county'].lower()} county"
            names = [base] + ([f"{nm.lower()} township {m['county'].lower()} county"] if m["type"] == "Township" else [])
        b = names[0]
        w.writerow([m["displayName"], m["slug"], m["county"], m["type"], m.get("population") or "", m.get("zhvi") or "", f"/sell-my-house-fast/{m['slug']}/", f"sell my house fast {b} nj", f"we buy houses {b} nj", f"cash home buyers {b} nj", f"sell my house as is {b} nj", f"sell house for cash {b} nj"])

# local market data csv
with open(os.path.join(RES, "local-market-data.csv"), "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["municipality", "slug", "county", "type", "incorporated", "population_acs", "housing_units", "owner_occupied_pct", "renter_occupied_pct", "median_home_value_acs", "typical_home_value_zillow", "zhvi_1y_pct", "zhvi_source", "median_household_income", "median_real_estate_taxes", "effective_tax_rate_pct", "median_year_built", "detached_share_pct", "multifamily_share_pct", "median_gross_rent", "zip_codes"])
    for m in munis:
        w.writerow([m["displayName"], m["slug"], m["county"], m["type"], m.get("incorporatedYear") or "", m.get("population") or "", m.get("housingUnits") or "", m.get("ownerOccupiedPct") or "", m.get("renterOccupiedPct") or "", m.get("medianHomeValueAcs") or "", m.get("zhvi") or "", m.get("zhviChange1yPct") if m.get("zhviChange1yPct") is not None else "", m.get("zhviSource"), m.get("medianHouseholdIncome") or "", m.get("medianRealEstateTaxes") or "", m.get("effectiveTaxRatePct") or "", m.get("medianYearBuilt") or "", m.get("detachedSharePct") or "", m.get("multifamilySharePct") or "", m.get("medianGrossRent") or "", "|".join(m.get("zipCodes") or [])])

# posts plan
with open(os.path.join(RES, "content-calendar.csv"), "w", newline="") as f:
    w = csv.writer(f)
    w.writerow(["published", "title", "slug", "category", "primary_keyword", "words", "reading_minutes"])
    for b in sorted(blogs, key=lambda x: x["publishedAt"]):
        w.writerow([b["publishedAt"], b["title"], b["slug"], b["categorySlug"], b["primaryKeyword"], b["wordCount"], b["readingMinutes"]])

# cluster summary
clusters = defaultdict(list)
for r in rows:
    clusters[r["cluster"]].append(r)

def top(cluster, n=12):
    rs = [r for r in clusters.get(cluster, []) if r.get("volume") and r.get("source") != "serpstat_ideas"]
    return sorted(rs, key=lambda r: -r["volume"])[:n]

cluster_meta = [
    ("Core: sell fast", "sell-fast", "/services/sell-my-house-fast-nj/", "Statewide fast-sale intent; the service page is the money page and links to every county."),
    ("Core: we buy houses", "we-buy-houses", "/services/we-buy-houses-nj/", "Direct-buyer intent; high CPC, moderate difficulty."),
    ("Core: cash home buyers", "cash-buyers", "/services/cash-home-buyers-nj/", "Cash-buyer comparison intent; support with legitimacy and pricing guides."),
    ("Core: cash offer", "cash-offer", "/services/sell-house-for-cash-nj/", "Offer/valuation intent; the how-much-do-cash-buyers-pay guide supports it."),
    ("Core: as-is", "as-is", "/services/sell-house-as-is-nj/", "As-is and no-repair modifier; strong match for our offer."),
    ("Core: no realtor", "no-realtor", "/services/sell-house-without-realtor-nj/", "Agent-alternative and FSBO intent."),
    ("Situation: inherited", "inherited", "/services/sell-inherited-house-nj/", "Estate and probate cluster; supports the four inherited/estate guides."),
    ("Situation: foreclosure", "foreclosure", "/services/stop-foreclosure-nj/", "Foreclosure, tax lien, short sale; careful legal content with NJ Courts citations."),
    ("Situation: divorce", "divorce", "/services/sell-house-during-divorce-nj/", "Divorce sale intent."),
    ("Property: condo", "condo", "/services/sell-condo-nj/", "Condo and townhome owners."),
    ("Property: apartment", "apartment", "/services/sell-apartment-building-nj/", "Multi-family and apartment building owners."),
    ("Property: rental", "rental", "/services/sell-rental-property-nj/", "Tenant-occupied and tired-landlord intent."),
    ("Property: hoarder", "hoarder", "/services/sell-hoarder-house-nj/", "Cluttered/hoarder estate situations."),
    ("Property: fire", "fire", "/services/sell-fire-damaged-house-nj/", "Fire damage."),
    ("Property: disaster", "disaster", "/services/sell-flood-damaged-house-nj/", "Flood, water, mold, foundation."),
    ("Property: vacant", "vacant", "/services/sell-vacant-house-nj/", "Vacant homes and out-of-state owners."),
    ("Property: land", "land", "/services/sell-vacant-land-nj/", "Vacant land."),
    ("Property: mobile home", "mobile-home", "/services/sell-mobile-home-nj/", "Manufactured homes."),
    ("Local: sell fast", "local-sell-fast", "/sell-my-house-fast/<municipality>/", "One page per municipality; primary local keyword."),
    ("Local: we buy houses", "local-we-buy", "/sell-my-house-fast/<municipality>/", "Same page, supporting keyword."),
    ("Local: cash buyers", "local-cash-buyers", "/sell-my-house-fast/<municipality>/", "Same page, supporting keyword."),
    ("Local: as-is", "local-as-is", "/sell-my-house-fast/<municipality>/", "Same page, supporting keyword."),
    ("Local: cash offer", "local-cash-offer", "/sell-my-house-fast/<municipality>/", "Same page, supporting keyword."),
    ("County", "county", "/counties/<county>/", "21 county hubs targeting county-level sell-fast, we-buy, cash-buyer, and as-is terms."),
    ("Broad/national ideas", "ideas", "/blog/", "Broad national keyword ideas from Serpstat; used for blog topics and context, not as primary local targets."),
]

lines = []
lines.append("# Jersey Home Cash Buyer — Topical Map & SEO Plan")
lines.append("")
lines.append("Built December 19, 2026. Keyword data was pulled through **treg** (Serpstat Google keyword volume and related-keyword ideas, US database) and combined with U.S. Census ACS, Zillow ZHVI, Wikipedia local history, and live Google SERP checks.")
lines.append("")
lines.append("## 1. Site architecture")
lines.append("")
lines.append("| Layer | Pages | URL pattern | Primary job |")
lines.append("|---|---:|---|---|")
lines.append("| Home | 1 | `/` | Statewide conversion and navigation |")
lines.append("| State hub | 1 | `/new-jersey/` | Statewide market context and county links |")
lines.append("| Service pages | 18 | `/services/<slug>/` | Capture statewide commercial-intent keywords |")
lines.append("| County hubs | 21 | `/counties/<county>-county-nj/` | County terms and links to every town page |")
lines.append("| Municipality pages | 564 | `/sell-my-house-fast/<town>-nj/` | Every county/city/township/borough in NJ |")
lines.append("| Blog | 30 posts / 6 categories | `/blog/<slug>/` | Informational demand, trust, internal links |")
lines.append("| Trust / utility | 8 | `/about/`, `/how-it-works/`, `/faq/`, `/contact/`, `/data-sources/`, `/photo-credits/`, `/privacy/`, `/terms/` | Conversion support and transparency |")
lines.append("")
lines.append("**Total indexable pages:** about 650, all statically generated with canonical tags, sitemap entries, breadcrumb schema, FAQ schema, and internal links.")
lines.append("")
lines.append("## 2. Why one page per municipality instead of 4-5 doorway pages")
lines.append("")
lines.append("Each town gets **one strong page** targeting multiple related queries (`sell my house fast [town] NJ`, `we buy houses [town] NJ`, `cash home buyers [town] NJ`, `sell my house as is [town] NJ`, `sell house for cash [town] NJ`). Search engines can treat near-duplicate keyword permutations as doorway pages. A single comprehensive page with unique local data, local history, property-tax context, housing mix, nearby towns, and a tailored FAQ is stronger and safer.")
lines.append("")
lines.append("## 3. Keyword clusters and target pages")
lines.append("")
lines.append("| Cluster | Keywords tracked | Keywords with reported volume | Reported monthly volume (sum) | Target page | Notes |")
lines.append("|---|---:|---:|---:|---|---|")
for label, cslug, url, note in cluster_meta:
    rs = clusters.get(cslug, [])
    found = [r for r in rs if r.get("volume")]
    vol = sum(r.get("volume") or 0 for r in rs if r.get("source") != "serpstat_ideas")
    lines.append(f"| {label} | {len(rs)} | {len(found)} | {vol:,} | `{url}` | {note} |")
lines.append("")
lines.append("`Reported monthly volume` excludes broad national idea rows. Many municipality keywords return no reported volume in Serpstat; they are still built as low-volume, high-intent local targets.")
lines.append("")
lines.append("## 4. Head terms with reported volume (excluding broad national ideas)")
lines.append("")
lines.append("| Keyword | Volume | KD | CPC | Cluster | Target |")
lines.append("|---|---:|---:|---:|---|---|")
all_core = [r for r in rows if r.get("volume") and r.get("source") in ("core", "core_hint", "local", "county") and not r["cluster"].startswith("local")]
for r in sorted(all_core, key=lambda r: -r["volume"])[:45]:
    lines.append(f"| {r['keyword']} | {r['volume']:,} | {r.get('difficulty') if r.get('difficulty') is not None else 'n/a'} | ${r.get('cpc') or 0:.2f} | {r['cluster']} | `{r['targetUrl']}` |")
lines.append("")
lines.append("## 5. Local keyword coverage")
lines.append("")
local_rows = [r for r in rows if r["cluster"].startswith("local")]
found_local = [r for r in local_rows if r.get("found")]
lines.append(f"- **Municipalities:** {len(munis)}")
lines.append(f"- **Counties:** {len(counties)}")
lines.append(f"- **Local keyword patterns tracked:** {len(local_rows):,} (5 patterns per name, with an extra township-name variant for primary townships)")
lines.append(f"- **Local keywords with a positive reported volume:** {len(found_local)}")
lines.append("- **Highest reported local keywords:**")
for r in sorted(found_local, key=lambda r: -(r.get("volume") or 0))[:20]:
    lines.append(f"  - `{r['keyword']}` — {r.get('volume')} searches/mo, KD {r.get('difficulty')}, target `{r['targetUrl']}`")
lines.append("")
lines.append("The local keyword matrix is in `research/local-keyword-matrix.csv`. The full keyword export is `research/keywords.csv`.")
lines.append("")
lines.append("## 6. Live SERP observations (treg Google SERP, December 19, 2026)")
lines.append("")
lines.append("**Query: `sell my house fast nj` (United States / English):** top organic results were reddit.com (r/RealEstateAdvice), listwithclever.com, sellmyhousefastasisnj.com, opendoor.com, heliosbuysnj.com, homecashoffernj.com, houzeo.com, and iwillbuyyourhouseforcash.com. Google also returned a local pack and People Also Ask questions such as “Is selling your house for cash in NJ worth it?” and “How do I sell my house in 2 weeks?”")
lines.append("")
lines.append("**Query: `we buy houses beverly nj` (New Jersey):** top results were Zillow, Realtor.com, Trulia, a Burlington County cash buyer, Redfin, a local realty group, gardenstatecashhomes.com (Beverly-specific page), and Zillow's Beverly home-value page. This confirms that local pages with real town data can compete because the SERP is mostly generic portals and a few thin local pages.")
lines.append("")
lines.append("Implications:")
lines.append("1. Build genuinely local pages with town-specific housing data and history, not just “We buy houses in [Town]” templated copy.")
lines.append("2. Publish comparison and cost content to win the informational queries that appear in People Also Ask.")
lines.append("3. Add strong internal links from county hubs, nearby-town modules, service pages, and blog posts.")
lines.append("4. Earn local links and citations later; the on-site topical map is built first.")
lines.append("")
lines.append("## 7. Editorial / trust standards")
lines.append("")
lines.append("- Every location page cites U.S. Census ACS 2020-2024 and Zillow ZHVI (November 2026), with a plain-language limitations note.")
lines.append("- Local history and geographic context comes from each municipality's Wikipedia introduction, rewritten into original short paragraphs.")
lines.append("- Legal and tax content is general information with links to NJ Courts and NJ Division of Taxation; it is not legal or tax advice.")
lines.append("- Cash offers are described honestly as typically below full retail value; no fake reviews, awards, or company statistics are used.")
lines.append("")
lines.append("## 8. Content inventory")
lines.append("")
lines.append(f"- **Service pages:** {len(services)}")
lines.append(f"- **County hubs:** {len(counties)}")
lines.append(f"- **Municipality pages:** {len(munis)}")
lines.append(f"- **Blog posts:** {len(blogs)} across {len(set(b['categorySlug'] for b in blogs))} categories")
lines.append("- **Blog categories:** Selling Basics (10), Inherited & Estate (4), Foreclosure & Distress (6), Life Events (3), Rentals & Multi-Family (3), NJ Market Guides (4)")
lines.append("")
lines.append("## 9. Files")
lines.append("")
lines.append("- `data/keywords.json` — full keyword pull (volumes, KD, CPC, intents, SERP features, target URL)")
lines.append("- `data/keyword_ideas.json` — related keyword ideas by seed")
lines.append("- `data/municipalities.json` — Census/Zillow/geographic dataset for 564 municipalities")
lines.append("- `data/counties.json` — 21 county aggregates")
lines.append("- `data/local_copy.json` — original local copy for every municipality")
lines.append("- `data/blogs.json` — 30 OpenAI-written guides")
lines.append("- `data/services.json` — 18 service pages")
lines.append("- `research/keywords.csv`, `research/local-keyword-matrix.csv`, `research/local-market-data.csv`, `research/content-calendar.csv`")
lines.append("")
open(os.path.join(RES, "topical-map.md"), "w").write("\n".join(lines) + "\n")

json.dump({
    "generatedAt": "2026-12-19",
    "architecture": {"services": len(services), "counties": len(counties), "municipalities": len(munis), "blogPosts": len(blogs), "blogCategories": 6},
    "clusters": [
        {"label": label, "slug": cslug, "targetUrl": url, "note": note,
         "keywordsTracked": len(clusters.get(cslug, [])),
         "keywordsWithVolume": len([r for r in clusters.get(cslug, []) if r.get("volume")]),
         "topKeywords": [{"keyword": r["keyword"], "volume": r.get("volume"), "kd": r.get("difficulty"), "cpc": r.get("cpc")} for r in top(cslug, 15)]}
        for label, cslug, url, note in cluster_meta
    ],
}, open(os.path.join(RES, "topical-map.json"), "w"), indent=1)

print("wrote research exports")
for f in ["topical-map.md", "topical-map.json", "keywords.csv", "local-keyword-matrix.csv", "local-market-data.csv", "content-calendar.csv"]:
    p = os.path.join(RES, f)
    print(f, os.path.getsize(p), "bytes")