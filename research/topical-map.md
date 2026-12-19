# Jersey Home Cash Buyer — Topical Map & SEO Plan

Built December 19, 2026. Keyword data was pulled through **treg** (Serpstat Google keyword volume and related-keyword ideas, US database) and combined with U.S. Census ACS, Zillow ZHVI, Wikipedia local history, and live Google SERP checks.

## 1. Site architecture

| Layer | Pages | URL pattern | Primary job |
|---|---:|---|---|
| Home | 1 | `/` | Statewide conversion and navigation |
| State hub | 1 | `/new-jersey/` | Statewide market context and county links |
| Service pages | 18 | `/services/<slug>/` | Capture statewide commercial-intent keywords |
| County hubs | 21 | `/counties/<county>-county-nj/` | County terms and links to every town page |
| Municipality pages | 564 | `/sell-my-house-fast/<town>-nj/` | Every county/city/township/borough in NJ |
| Blog | 30 posts / 6 categories | `/blog/<slug>/` | Informational demand, trust, internal links |
| Trust / utility | 8 | `/about/`, `/how-it-works/`, `/faq/`, `/contact/`, `/data-sources/`, `/photo-credits/`, `/privacy/`, `/terms/` | Conversion support and transparency |

**Total indexable pages:** about 650, all statically generated with canonical tags, sitemap entries, breadcrumb schema, FAQ schema, and internal links.

## 2. Why one page per municipality instead of 4-5 doorway pages

Each town gets **one strong page** targeting multiple related queries (`sell my house fast [town] NJ`, `we buy houses [town] NJ`, `cash home buyers [town] NJ`, `sell my house as is [town] NJ`, `sell house for cash [town] NJ`). Search engines can treat near-duplicate keyword permutations as doorway pages. A single comprehensive page with unique local data, local history, property-tax context, housing mix, nearby towns, and a tailored FAQ is stronger and safer.

## 3. Keyword clusters and target pages

| Cluster | Keywords tracked | Keywords with reported volume | Reported monthly volume (sum) | Target page | Notes |
|---|---:|---:|---:|---|---|
| Core: sell fast | 21 | 12 | 15,171 | `/services/sell-my-house-fast-nj/` | Statewide fast-sale intent; the service page is the money page and links to every county. |
| Core: we buy houses | 10 | 7 | 3,080 | `/services/we-buy-houses-nj/` | Direct-buyer intent; high CPC, moderate difficulty. |
| Core: cash home buyers | 9 | 7 | 3,360 | `/services/cash-home-buyers-nj/` | Cash-buyer comparison intent; support with legitimacy and pricing guides. |
| Core: cash offer | 13 | 7 | 4,481 | `/services/sell-house-for-cash-nj/` | Offer/valuation intent; the how-much-do-cash-buyers-pay guide supports it. |
| Core: as-is | 9 | 1 | 1,300 | `/services/sell-house-as-is-nj/` | As-is and no-repair modifier; strong match for our offer. |
| Core: no realtor | 14 | 8 | 3,950 | `/services/sell-house-without-realtor-nj/` | Agent-alternative and FSBO intent. |
| Situation: inherited | 13 | 3 | 1,880 | `/services/sell-inherited-house-nj/` | Estate and probate cluster; supports the four inherited/estate guides. |
| Situation: foreclosure | 17 | 13 | 10,271 | `/services/stop-foreclosure-nj/` | Foreclosure, tax lien, short sale; careful legal content with NJ Courts citations. |
| Situation: divorce | 5 | 1 | 1 | `/services/sell-house-during-divorce-nj/` | Divorce sale intent. |
| Property: condo | 4 | 1 | 70 | `/services/sell-condo-nj/` | Condo and townhome owners. |
| Property: apartment | 8 | 1 | 20 | `/services/sell-apartment-building-nj/` | Multi-family and apartment building owners. |
| Property: rental | 9 | 4 | 312 | `/services/sell-rental-property-nj/` | Tenant-occupied and tired-landlord intent. |
| Property: hoarder | 4 | 1 | 140 | `/services/sell-hoarder-house-nj/` | Cluttered/hoarder estate situations. |
| Property: fire | 3 | 1 | 210 | `/services/sell-fire-damaged-house-nj/` | Fire damage. |
| Property: disaster | 4 | 0 | 0 | `/services/sell-flood-damaged-house-nj/` | Flood, water, mold, foundation. |
| Property: vacant | 3 | 1 | 30 | `/services/sell-vacant-house-nj/` | Vacant homes and out-of-state owners. |
| Property: land | 1 | 0 | 0 | `/services/sell-vacant-land-nj/` | Vacant land. |
| Property: mobile home | 2 | 0 | 0 | `/services/sell-mobile-home-nj/` | Manufactured homes. |
| Local: sell fast | 808 | 23 | 186 | `/sell-my-house-fast/<municipality>/` | One page per municipality; primary local keyword. |
| Local: we buy houses | 808 | 13 | 99 | `/sell-my-house-fast/<municipality>/` | Same page, supporting keyword. |
| Local: cash buyers | 808 | 0 | 0 | `/sell-my-house-fast/<municipality>/` | Same page, supporting keyword. |
| Local: as-is | 808 | 0 | 0 | `/sell-my-house-fast/<municipality>/` | Same page, supporting keyword. |
| Local: cash offer | 808 | 0 | 0 | `/sell-my-house-fast/<municipality>/` | Same page, supporting keyword. |
| County | 84 | 11 | 47 | `/counties/<county>/` | 21 county hubs targeting county-level sell-fast, we-buy, cash-buyer, and as-is terms. |
| Broad/national ideas | 878 | 878 | 0 | `/blog/` | Broad national keyword ideas from Serpstat; used for blog topics and context, not as primary local targets. |

`Reported monthly volume` excludes broad national idea rows. Many municipality keywords return no reported volume in Serpstat; they are still built as low-volume, high-intent local targets.

## 4. Head terms with reported volume (excluding broad national ideas)

| Keyword | Volume | KD | CPC | Cluster | Target |
|---|---:|---:|---:|---|---|
| sell my house fast | 9,900 | 30 | $18.00 | sell-fast | `/services/sell-my-house-fast-nj/` |
| property tax relief nj | 8,100 | 16 | $1.36 | foreclosure | `/services/stop-foreclosure-nj/` |
| sell my house fast near me | 4,400 | 48 | $22.55 | sell-fast | `/services/sell-my-house-fast-nj/` |
| sell my house for cash | 3,600 | 36 | $30.61 | cash-offer | `/services/sell-house-for-cash-nj/` |
| cash home buyers near me | 2,900 | 40 | $30.87 | cash-buyers | `/services/cash-home-buyers-nj/` |
| we buy houses near me | 1,900 | 5 | $1203.33 | we-buy-houses | `/services/we-buy-houses-nj/` |
| foreclosure nj | 1,600 | 8 | $0.19 | foreclosure | `/services/stop-foreclosure-nj/` |
| probate attorney nj | 1,300 | 12 | $4.25 | inherited | `/services/sell-inherited-house-nj/` |
| sell house no realtor | 1,300 | 27 | $4.38 | no-realtor | `/services/sell-house-without-realtor-nj/` |
| sell house without realtor | 1,300 | 35 | $4.51 | no-realtor | `/services/sell-house-without-realtor-nj/` |
| sell my house as is | 1,300 | 4 | $22.70 | as-is | `/services/sell-house-as-is-nj/` |
| for sale by owner nj | 1,000 | 30 | $0.13 | no-realtor | `/services/sell-house-without-realtor-nj/` |
| cash offer on my house | 720 | 54 | $2516.61 | cash-offer | `/services/sell-house-for-cash-nj/` |
| sell my house fast new jersey | 390 | 13 | $12.19 | sell-fast | `/services/sell-my-house-fast-nj/` |
| sell my house fast nj | 390 | 26 | $6.82 | sell-fast | `/services/sell-my-house-fast-nj/` |
| sell inherited house | 320 | 2 | $153.46 | inherited | `/services/sell-inherited-house-nj/` |
| probate nj | 260 | 6 | $0.15 | inherited | `/services/sell-inherited-house-nj/` |
| we buy houses for cash nj | 260 | 7 | $7.00 | we-buy-houses | `/services/we-buy-houses-nj/` |
| we buy houses in nj | 260 | 7 | $527.06 | we-buy-houses | `/services/we-buy-houses-nj/` |
| we buy houses new jersey | 260 | 7 | $10.28 | we-buy-houses | `/services/we-buy-houses-nj/` |
| cash home buyers nj | 210 | 6 | $9.08 | cash-buyers | `/services/cash-home-buyers-nj/` |
| fsbo nj | 210 | 28 | $4.27 | no-realtor | `/services/sell-house-without-realtor-nj/` |
| sell fire damaged house | 210 | 5 | $21.38 | fire | `/services/sell-fire-damaged-house-nj/` |
| we buy houses nj | 210 | 8 | $12.44 | we-buy-houses | `/services/we-buy-houses-nj/` |
| eviction nj | 170 | 12 | $0.91 | rental | `/services/sell-rental-property-nj/` |
| lis pendens nj | 170 | 5 | $0.00 | foreclosure | `/services/stop-foreclosure-nj/` |
| sell hoarder house | 140 | 1 | $9.82 | hoarder | `/services/sell-hoarder-house-nj/` |
| sell rental property with tenants | 140 | 21 | $7.15 | rental | `/services/sell-rental-property-nj/` |
| short sale nj | 140 | 7 | $3.97 | foreclosure | `/services/stop-foreclosure-nj/` |
| we buy houses | 140 | 45 | $28.43 | we-buy-houses | `/services/we-buy-houses-nj/` |
| cash buyers nj | 110 | 6 | $534.96 | cash-buyers | `/services/cash-home-buyers-nj/` |
| cash for houses nj | 70 | 6 | $17.22 | cash-offer | `/services/sell-house-for-cash-nj/` |
| sell condo fast | 70 | 8 | $30.10 | condo | `/services/sell-condo-nj/` |
| are cash home buyers legit | 50 | 14 | $5.93 | cash-buyers | `/services/cash-home-buyers-nj/` |
| cash home buyers new jersey | 50 | 7 | $1344.88 | cash-buyers | `/services/cash-home-buyers-nj/` |
| flat fee mls nj | 50 | 9 | $2.58 | no-realtor | `/services/sell-house-without-realtor-nj/` |
| foreclosure timeline nj | 50 | 5 | $0.00 | foreclosure | `/services/stop-foreclosure-nj/` |
| how much do cash buyers pay for houses | 50 | 6 | $11.20 | cash-offer | `/services/sell-house-for-cash-nj/` |
| how to stop foreclosure in new jersey | 50 | 6 | $3.10 | foreclosure | `/services/stop-foreclosure-nj/` |
| sell my house without an agent | 50 | 31 | $487.74 | no-realtor | `/services/sell-house-without-realtor-nj/` |
| we buy ugly houses nj | 50 | 1 | $7.00 | we-buy-houses | `/services/we-buy-houses-nj/` |
| nj tax sale | 40 | 2 | $0.00 | foreclosure | `/services/stop-foreclosure-nj/` |
| pre foreclosure nj | 40 | 18 | $0.14 | foreclosure | `/services/stop-foreclosure-nj/` |
| deed in lieu nj | 30 | 4 | $0.00 | foreclosure | `/services/stop-foreclosure-nj/` |
| sell house fast new jersey | 30 | 7 | $7.29 | sell-fast | `/services/sell-my-house-fast-nj/` |

## 5. Local keyword coverage

- **Municipalities:** 564
- **Counties:** 21
- **Local keyword patterns tracked:** 4,040 (5 patterns per name, with an extra township-name variant for primary townships)
- **Local keywords with a positive reported volume:** 36
- **Highest reported local keywords:**
  - `we buy houses edison nj` — 30 searches/mo, KD None, target `/sell-my-house-fast/edison-township-nj/`
  - `we buy houses newark nj` — 30 searches/mo, KD 1, target `/sell-my-house-fast/newark-nj/`
  - `sell my house fast elizabeth nj` — 20 searches/mo, KD None, target `/sell-my-house-fast/elizabeth-nj/`
  - `we buy houses woodbridge nj` — 20 searches/mo, KD None, target `/sell-my-house-fast/woodbridge-township-nj/`
  - `sell my house fast atlantic city nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/atlantic-city-nj/`
  - `sell my house fast bloomfield nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/bloomfield-township-nj/`
  - `sell my house fast cherry hill nj` — 10 searches/mo, KD 2, target `/sell-my-house-fast/cherry-hill-township-nj/`
  - `sell my house fast clifton nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/clifton-nj/`
  - `sell my house fast deptford nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/deptford-township-nj/`
  - `sell my house fast east windsor nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/east-windsor-township-nj/`
  - `sell my house fast edison nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/edison-township-nj/`
  - `sell my house fast hamilton nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/hamilton-township-mercer-nj/`
  - `sell my house fast jersey city nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/jersey-city-nj/`
  - `sell my house fast maplewood nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/maplewood-township-nj/`
  - `sell my house fast montclair nj` — 10 searches/mo, KD 2, target `/sell-my-house-fast/montclair-township-nj/`
  - `sell my house fast riverside nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/riverside-township-nj/`
  - `sell my house fast trenton nj` — 10 searches/mo, KD 1, target `/sell-my-house-fast/trenton-nj/`
  - `sell my house fast vineland nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/vineland-nj/`
  - `sell my house fast west windsor nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/west-windsor-township-nj/`
  - `sell my house fast willingboro nj` — 10 searches/mo, KD None, target `/sell-my-house-fast/willingboro-township-nj/`

The local keyword matrix is in `research/local-keyword-matrix.csv`. The full keyword export is `research/keywords.csv`.

## 6. Live SERP observations (treg Google SERP, December 19, 2026)

**Query: `sell my house fast nj` (United States / English):** top organic results were reddit.com (r/RealEstateAdvice), listwithclever.com, sellmyhousefastasisnj.com, opendoor.com, heliosbuysnj.com, homecashoffernj.com, houzeo.com, and iwillbuyyourhouseforcash.com. Google also returned a local pack and People Also Ask questions such as “Is selling your house for cash in NJ worth it?” and “How do I sell my house in 2 weeks?”

**Query: `we buy houses beverly nj` (New Jersey):** top results were Zillow, Realtor.com, Trulia, a Burlington County cash buyer, Redfin, a local realty group, gardenstatecashhomes.com (Beverly-specific page), and Zillow's Beverly home-value page. This confirms that local pages with real town data can compete because the SERP is mostly generic portals and a few thin local pages.

Implications:
1. Build genuinely local pages with town-specific housing data and history, not just “We buy houses in [Town]” templated copy.
2. Publish comparison and cost content to win the informational queries that appear in People Also Ask.
3. Add strong internal links from county hubs, nearby-town modules, service pages, and blog posts.
4. Earn local links and citations later; the on-site topical map is built first.

## 7. Editorial / trust standards

- Every location page cites U.S. Census ACS 2020-2024 and Zillow ZHVI (November 2026), with a plain-language limitations note.
- Local history and geographic context comes from each municipality's Wikipedia introduction, rewritten into original short paragraphs.
- Legal and tax content is general information with links to NJ Courts and NJ Division of Taxation; it is not legal or tax advice.
- Cash offers are described honestly as typically below full retail value; no fake reviews, awards, or company statistics are used.

## 8. Content inventory

- **Service pages:** 18
- **County hubs:** 21
- **Municipality pages:** 564
- **Blog posts:** 30 across 6 categories
- **Blog categories:** Selling Basics (10), Inherited & Estate (4), Foreclosure & Distress (6), Life Events (3), Rentals & Multi-Family (3), NJ Market Guides (4)

## 9. Files

- `data/keywords.json` — full keyword pull (volumes, KD, CPC, intents, SERP features, target URL)
- `data/keyword_ideas.json` — related keyword ideas by seed
- `data/municipalities.json` — Census/Zillow/geographic dataset for 564 municipalities
- `data/counties.json` — 21 county aggregates
- `data/local_copy.json` — original local copy for every municipality
- `data/blogs.json` — 30 OpenAI-written guides
- `data/services.json` — 18 service pages
- `research/keywords.csv`, `research/local-keyword-matrix.csv`, `research/local-market-data.csv`, `research/content-calendar.csv`

