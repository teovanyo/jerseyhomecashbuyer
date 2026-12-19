# Jersey Home Cash Buyer

SEO-first lead generation site for **jerseyhomecashbuyer.com**, a direct cash home buyer serving all 21 New Jersey counties and all 564 municipalities.

## What is in this site

- **Home** with a no-obligation offer form, statewide market stats, property types, county grid, comparison table, FAQ, and blog highlights.
- **18 service pages** (`/services/<slug>/`) for fast sales, we-buy-houses, cash offers, as-is, inherited/estate, foreclosure, divorce, condos, apartment buildings, rentals, hoarder, fire, flood, vacant, land, and mobile homes.
- **21 county hubs** (`/counties/<county>-county-nj/`) with Census/Zillow market stats and links to every municipality in the county.
- **564 municipality pages** (`/sell-my-house-fast/<town>-nj/`) — one page for every county subdivision in New Jersey. Each includes:
  - an original H1 ("We buy houses in {Town}, NJ"),
  - Zillow typical home value and 1-year trend,
  - Census ACS population, housing units, owner/renter mix, income, rent, median property taxes, effective tax rate, median year built, housing structure mix, ZIP codes,
  - original local context and housing notes grounded in the town's Wikipedia intro and Census data (generated with OpenAI using a strict no-invention prompt),
  - local FAQ, nearby-town links with distances, and a prefilled offer form.
- **30 blog posts** in 6 categories, written with the OpenAI API from a verified New Jersey fact sheet and official source links.
- **Trust/utility pages**: how it works, about, FAQ, contact, data sources, photo credits, privacy, terms.
- **Technical SEO**: canonical URLs (consistent trailing slash), full sitemap plus segmented sitemap index (`/sitemap-index.xml` → pages, counties, cities, services, blog), robots, RSS feed, `llms.txt`, IndexNow key for Bing/Yandex/Seznam, Open Graph/Twitter metadata, Organization/WebSite/Service/FAQPage/BreadcrumbList/ItemList/BlogPosting JSON-LD, breadcrumbs, internal links.
- **Lead API** (`/api/lead/`): validates submissions, stores them as JSONL, and emails the team through Resend when configured.

## Stack

- Next.js 16 (App Router, static generation, standalone output)
- React 19, Tailwind CSS 4, lucide-react, marked
- Dockerfile for Coolify / any container host
- Python scripts for data collection and content generation

## Local development

```bash
npm install
npm run dev
# http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Quality checks:

```bash
npm run lint
npm run typecheck
```

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_PHONE` | Optional phone number shown in header/contact when set |
| `NEXT_PUBLIC_EMAIL` | Optional email shown on contact page when set |
| `GOOGLE_SITE_VERIFICATION` | Optional Google Search Console verification token |
| `RESEND_API_KEY` | Resend key used to email new leads |
| `LEAD_NOTIFY_EMAIL` | Where lead notifications are sent (default `teo@stealthagents.com`) |
| `LEADS_FROM_EMAIL` | Verified sender (default `Jersey Home Cash Buyer <support@stealthagents.com>`) |
| `LEADS_FILE` | JSONL path for leads (default `./data/leads.jsonl`; use `/data/leads.jsonl` with a mounted volume) |

No phone number is hard-coded. If `NEXT_PUBLIC_PHONE` is unset, the site asks sellers to use the form and request a call.

## Data pipeline

Sources are public and documented on `/data-sources/`:

1. **U.S. Census Bureau, 2024 ACS 5-Year Table-Based Summary File** — county subdivisions in NJ (state FIPS 34). Tables: B01002, B01003, B19013, B25001, B25002, B25003, B25004, B25010, B25014, B25024, B25035, B25064, B25077, B25103, B15003, B08201.
2. **Zillow Research ZHVI** — city, county, and ZIP series, November 2026 (smoothed, seasonally adjusted, single-family + condo, mid-tier). 464 municipalities matched a Zillow city directly; 100 use a land-area-weighted ZIP average.
3. **Census 2020 ZCTA-to-county-subdivision relationship file** and **2024 Gazetteer** — ZIP code mapping and municipality coordinates for nearby-town links.
4. **Wikipedia** — municipality list (type, county, area, government, incorporation) and intros for local historical/geographic context.
5. **treg / Serpstat** — Google keyword volume, difficulty, CPC, intents, related keyword ideas, and live SERP checks (December 2026).
6. **OpenAI API** — local context copy for 564 municipalities, 18 service pages, 21 county pages, and 30 blog posts.

### Rebuilding data and content

Scripts are in `scripts/`. Most expect raw Census files in `/tmp/census` (override with `CENSUS_DIR`). The derived data needed to build the site is already committed under `data/`.

```bash
python3 scripts/build_dataset.py          # Census + Zillow + Wikipedia list -> data/municipalities.json, data/counties.json
python3 scripts/fetch_wiki.py             # Wikipedia intros -> data/wiki_intros.json
python3 scripts/fetch_keywords.py         # treg/Serpstat keywords -> data/keywords.json, data/keyword_ideas.json
python3 scripts/gen_local_copy.py         # OpenAI local copy -> data/local_copy.json
python3 scripts/gen_services_counties.py  # OpenAI service + county pages -> data/services.json, data/county_copy.json
python3 scripts/gen_blogs.py              # OpenAI blog posts -> data/blogs.json
python3 scripts/build_topical_map.py      # research/ exports
```

The OpenAI scripts read `OPENAI_API_KEY` from `~/aivideos/.env` by default; set `OPENAI_BASE_URL` and the model via env where supported (`LOCAL_COPY_MODEL`, `COPY_MODEL`, `BLOG_MODEL`).

## SEO research artifacts

- `research/topical-map.md` — architecture, clusters, SERP notes, content inventory
- `research/topical-map.json` — machine-readable cluster map
- `research/keywords.csv` — all tracked keywords with volume, KD, CPC, target URL
- `research/local-keyword-matrix.csv` — 5 keyword patterns per municipality
- `research/local-market-data.csv` — all 564 municipalities with Census/Zillow fields
- `research/content-calendar.csv` — blog publishing plan

## Key routes

| Route | Purpose |
|---|---|
| `/` | Home |
| `/new-jersey/` | Statewide hub |
| `/counties/` | County index |
| `/counties/[slug]/` | 21 county hubs |
| `/sell-my-house-fast/[slug]/` | 564 municipality pages |
| `/services/` | Service index |
| `/services/[slug]/` | 18 service pages |
| `/blog/`, `/blog/[slug]/`, `/blog/category/[slug]/` | 30 guides, 6 categories |
| `/api/lead/` | Lead intake (POST) |
| `/sitemap.xml`, `/sitemap-index.xml`, `/sitemaps/*.xml`, `/robots.txt`, `/feed.xml`, `/llms.txt` | Technical SEO |
| `/<indexnow-key>.txt` | IndexNow key verification file (see `data/indexnow.json`) |

## Content and compliance notes

- Cash offers are described honestly as typically below full retail value. No fake reviews, awards, years in business, or close counts are used.
- Legal/tax content is general information with links to NJ Courts and the NJ Division of Taxation, not legal, tax, or financial advice.
- The site is a direct cash buyer, not a law firm, tax advisor, or licensed real estate brokerage.
- Photos are from Wikimedia Commons with attribution on `/photo-credits/`.
