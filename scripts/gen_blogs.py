#!/usr/bin/env python3
"""Generate the Jersey Home Cash Buyer blog library with the OpenAI API."""
import concurrent.futures
import datetime as dt
import json
import os
import re
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
OUT = os.path.join(DATA, "blogs.json")
ENV = {}
for line in open("/Users/teoadiputra/aivideos/.env"):
    if "=" in line and not line.startswith("#"):
        k, v = line.strip().split("=", 1)
        ENV[k] = v
OPENAI_KEY = ENV["OPENAI_API_KEY"]
OPENAI_BASE = ENV.get("OPENAI_BASE_URL", "https://api.openai.com/v1")
MODEL = os.environ.get("BLOG_MODEL", "gpt-4.1")

CATEGORIES = [
    {"slug": "selling-basics", "name": "Selling Basics", "description": "How selling fast, as-is, and for cash works in New Jersey, from offers and fees to closing."},
    {"slug": "inherited-estate", "name": "Inherited & Estate", "description": "Practical guides for executors, heirs, and families selling an inherited New Jersey home."},
    {"slug": "foreclosure-distress", "name": "Foreclosure & Distress", "description": "Options and timelines for foreclosure, fire, flood, hoarder, and vacant homes in NJ."},
    {"slug": "life-events", "name": "Life Events", "description": "Selling a New Jersey home during divorce, downsizing, relocation, and other transitions."},
    {"slug": "rentals-multifamily", "name": "Rentals & Multi-Family", "description": "Selling tenant-occupied rentals, duplexes, apartment buildings, and mobile homes in NJ."},
    {"slug": "nj-market-guides", "name": "NJ Market Guides", "description": "New Jersey housing market data, property taxes, timing, and regional guides."},
]

# Fact sheet assembled from the Census/Zillow pull and official-source searches. Keep figures conservative.
FACTS = """
VERIFIED NEW JERSEY FACTS (use these, do not invent other statistics):
- Zillow Home Value Index for New Jersey: about $568,950 as of November 2026. County typical values in November 2026 ranged from about $269,000 in Cumberland County to about $818,000 in Cape May County. Monmouth, Bergen, and Morris were among the highest-priced counties; Salem and Cumberland were the lowest.
- Zillow county year-over-year change, November 2026: Mercer about -0.2%, Cumberland +0.3%, Warren +0.8%, through Monmouth +7.3% and Cape May +9.3%. The market varies widely by county.
- Census ACS 2020-2024 (564 NJ municipalities): about 9.34 million residents, roughly 64% of occupied homes owner-occupied, median year built around 1969, and median real estate taxes paid around $8,600 (population/housing-weighted approximation). Do not present these as official state totals; say "roughly" or "about".
- New Jersey has 21 counties and 564 municipalities (boroughs, cities, towns, townships, villages). Every part of the state is in an incorporated municipality.
- New Jersey foreclosure is a court process. NJ Courts materials say a lender may file a foreclosure complaint after a 30-day period, and a sheriff's sale must be advertised for at least four weeks. Do not state a single guaranteed total timeline. A residential tenant with a valid lease and in good standing generally is not forced out solely because the property is in foreclosure.
- New Jersey realty transfer fee is generally paid by the seller. New Jersey also has a supplemental "mansion tax" on sales over $1 million that was changed by 2025 legislation; rates depend on price and can reach 3.5% at the top end. Do not give exact rate tables; say to check the NJ Division of Taxation and closing attorney.
- New Jersey estate tax is repealed for deaths on or after January 1, 2018. New Jersey inheritance tax can still apply to certain beneficiaries (generally not a spouse, lineal descendants, or charities; other beneficiaries may be taxed). Say "can apply" and recommend a CPA or estate attorney.
- New Jersey property tax appeals: the regular deadline is generally January 15, though some pilot counties use April 1. Always tell readers to confirm with their county tax board.
- Probate in New Jersey is handled through the county Surrogate's Court. An executor or administrator appointed by the Surrogate can generally sell estate real estate, with attorney guidance. An estate inventory is generally filed with the Surrogate.
- New Jersey security deposits generally cannot exceed 1.5 months' rent and must be returned within 30 days after the tenant moves out, with an itemized statement for deductions.
- New Jersey does not have a statewide rent control law; some municipalities have local rent control ordinances. Verify locally.
- We do not invent company stats, years in business, reviews, awards, or close counts. Company facts: Jersey Home Cash Buyer is a direct New Jersey cash home buyer serving all 21 counties. It buys houses, condos, townhomes, multi-family buildings, and rental properties as-is. Homeowners can request a no-obligation cash offer on the site. Closings happen at a title company or attorney office, subject to title and closing requirements.

OFFICIAL SOURCE LINKS (include 2-4 relevant ones in a final Sources section):
- NJ Courts foreclosure self-help: https://www.njcourts.gov/self-help/foreclosure
- NJ Courts foreclosure FAQs: https://www.njcourts.gov/self-help/legal-reference-materials/foreclosure-faqs
- NJ Division of Taxation realty transfer fee: https://www.nj.gov/treasury/taxation/realty.shtml
- NJ Division of Taxation inheritance and estate tax: https://www.nj.gov/treasury/taxation/inheritance-estate/inheritance.shtml
- NJ Division of Taxation property tax appeals: https://www.nj.gov/treasury/taxation/lpt/lpt-appeal.shtml
- NJ Courts landlord/tenant: https://www.njcourts.gov/self-help/landlord-tenant
"""

SYSTEM = """You are the lead content writer for Jersey Home Cash Buyer, a direct cash home buyer in New Jersey.
Write a genuinely useful, New Jersey-specific article that answers the search intent better than a generic national blog.

STYLE
- US English. Plain, direct, specific. Short paragraphs of 1-3 sentences.
- No em dashes. No exclamation marks. No "delve", "navigate", "landscape", "in today's fast-paced world", "it's important to note", "unlock", "seamless", "nestled", "hidden gem", "game-changer".
- Do not write a generic article that could be about any state. Name New Jersey rules, county courts, shore and commuter regions, property taxes, realty transfer fee, attorneys, title companies, and local housing stock where relevant.
- Be honest about tradeoffs. A cash sale is usually below full retail price and is best for certainty, speed, and as-is condition. Say so.
- Never invent statistics, company reviews, years in business, homes purchased, or guarantees. Use the supplied facts only for numbers and legal/tax statements.
- Do not give legal, tax, or financial advice. Explain options and tell readers when to talk to an attorney, CPA, lender, or housing counselor.
- Markdown only in the body. Do not repeat the H1 at the top. Start with a short intro paragraph that speaks directly to the reader.
- Use H2 (##) and H3 (###) headings, bullets, numbered steps, and at least one table where it helps.
- End the body with a short "Sources" section with 2-4 official links from the fact sheet. Do not invent URLs.
- Link naturally to 3-6 relevant internal pages from the list supplied. Use root-relative links like [sell your house fast in NJ](/services/sell-my-house-fast-nj/).
- Do not add a separate disclaimer; the page template already shows one.

LENGTH: 1,350-1,900 words of body Markdown.

Return valid JSON only with this exact shape:
{
 "slug":"...",
 "title":"H1, 45-68 characters",
 "seoTitle":"under 65 characters, includes NJ and primary keyword",
 "metaDescription":"145-158 characters, specific and click-worthy without hype",
 "excerpt":"1-2 sentences, 25-40 words",
 "keywords":["primary","secondary","secondary"],
 "bodyMarkdown":"...",
 "faqs":[{"q":"...","a":"45-90 words"} x4]
}
"""

POSTS = [
    ("how-to-sell-your-house-fast-in-new-jersey", "selling-basics", "sell my house fast NJ", "How to Sell Your House Fast in New Jersey (2026 Guide)",
     "A practical comparison of every realistic fast-sale path in NJ: as-is cash buyer, off-market listing, full listing, and iBuyer. Include timeline, costs, certainty, and a decision checklist. Use county price variation and say a cash offer is typically below retail."),
    ("cash-buyer-vs-listing-your-house-in-nj", "selling-basics", "cash buyer vs realtor NJ", "Cash Buyer vs. Listing Your House in NJ: An Honest Comparison",
     "Compare a cash sale with a traditional listing in New Jersey. Use a worked net-proceeds example on a $450,000 home with repairs, commissions, transfer fee, concessions, holding costs, and timeline. Explain when each path wins. Do not pretend cash always wins."),
    ("how-much-do-cash-home-buyers-pay-in-nj", "selling-basics", "how much do cash home buyers pay NJ", "How Much Do Cash Home Buyers Pay in NJ? (2026 Breakdown)",
     "Explain how NJ cash offers are priced: after-repair value, repair estimates, closing costs, holding costs, and investor margin. Give a clear illustrative example, honest typical discount ranges as ranges not promises, and 7 questions that reveal whether an offer is fair."),
    ("costs-to-sell-a-house-in-new-jersey", "selling-basics", "costs to sell a house in NJ", "What It Costs to Sell a House in New Jersey (2026)",
     "Break down seller costs in NJ: commissions, realty transfer fee and mansion tax, attorney, title, inspections, repairs, concessions, staging, utilities, and property taxes. Compare with a direct cash sale where there are no agent commissions or repair bills. Use ranges, not false precision."),
    ("how-long-does-it-take-to-sell-a-house-in-nj", "selling-basics", "how long to sell a house in NJ", "How Long Does It Take to Sell a House in NJ? (By Method)",
     "Explain timelines for a traditional listing, off-market sale, iBuyer, and direct cash buyer in New Jersey. Cover attorney review, inspections, appraisal, financing, title, and things that delay NJ closings. Include a comparison table."),
    ("selling-a-house-as-is-in-new-jersey", "selling-basics", "sell house as is NJ", "Selling a House As-Is in New Jersey: What It Really Means",
     "Explain what as-is means in a NJ contract, seller disclosures, buyer inspections, and how as-is listings and cash sales differ. Cover older NJ housing stock (median year built around 1969) and common issues like roofs, HVAC, electrical, and foundations."),
    ("how-to-sell-a-house-without-a-realtor-in-nj", "selling-basics", "sell house without realtor NJ", "How to Sell a House Without a Realtor in New Jersey",
     "A step-by-step FSBO guide for NJ: pricing, attorney review, disclosures, required forms, photography, showings, negotiations, title, and closing. Include an honest comparison to selling directly to a cash buyer. Note that NJ closings typically involve an attorney."),
    ("are-cash-home-buyers-legit-in-nj", "selling-basics", "are cash home buyers legit NJ", "Are Cash Home Buyers Legit? 8 Checks for NJ Homeowners",
     "Teach readers how to vet cash buyers in NJ: entity search, proof of funds, written offer, no upfront fees, assignment clauses, title company, contract terms, and red flags. Explain wholesale assignments versus buying with own funds. No fear-mongering."),
    ("selling-a-house-without-repairs-in-new-jersey", "selling-basics", "sell house without repairs NJ", "How to Sell a House in New Jersey Without Repairs",
     "For sellers with deferred maintenance, code issues, or no budget. Explain as-is listing risks, inspection negotiation, repair credits, and a direct cash sale. Use older housing stock stats and practical examples (roof, boiler, septic, windows, foundation)."),
    ("selling-a-condo-in-new-jersey", "selling-basics", "sell condo NJ", "Selling a Condo in New Jersey: HOA Docs, Assessments, and Cash Buyers",
     "Cover NJ condo sale realities: HOA dues, questionnaires, special assessments, reserves, lender issues, right of first refusal where it applies, condo inspections, and why cash buyers can help with non-warrantable condos or assessment-heavy buildings."),
    ("new-jersey-property-taxes-when-selling-a-house", "nj-market-guides", "NJ property taxes when selling", "New Jersey Property Taxes When Selling a House",
     "Explain how NJ property taxes affect a sale: median tax burden around $8,600, effective rates, prorations at closing, tax liens and municipal searches, appeal deadlines (Jan 15 generally, April 1 in some pilot counties), and how buyers price taxes into offers. No tax advice."),
    ("selling-an-inherited-house-in-new-jersey", "inherited-estate", "sell inherited house NJ", "Selling an Inherited House in New Jersey: A Practical Guide for Heirs",
     "Cover the full path for heirs: death certificate, will, Surrogate's Court probate, executor authority, deed and title, clearing the home, multiple heirs, estate and inheritance tax basics, step-up basis, capital gains, and as-is cash sale options."),
    ("probate-and-selling-a-house-in-new-jersey", "inherited-estate", "probate NJ selling house", "Probate and Selling a House in New Jersey: What Executors Need to Know",
     "Explain NJ probate at the county Surrogate's Court: letters testamentary or administration, inventory, executor duties, selling real estate during probate, attorney role, creditor notice, distributions, and realistic timelines. Keep it procedural and cautious."),
    ("new-jersey-estate-and-inheritance-tax-when-selling-inherited-house", "inherited-estate", "NJ estate tax inheritance tax inherited house", "New Jersey Estate and Inheritance Tax When Selling an Inherited House",
     "Clarify the difference: NJ estate tax repealed for deaths on/after Jan 1, 2018; NJ inheritance tax may still apply to certain beneficiaries; federal estate tax thresholds; step-up in basis; and how taxes can affect whether heirs sell. Be precise and defer to a CPA."),
    ("what-happens-when-siblings-inherit-a-house-in-new-jersey", "inherited-estate", "siblings inherit house NJ", "When Siblings Inherit a House in New Jersey: Options and Pitfalls",
     "Address shared ownership: tenants in common, joint tenancy, one heir buying out others, partition, listing vs cash sale, agreeing on price and repairs, reimbursements, occupying heir, and how an as-is sale can simplify a split. Include a decision framework."),
    ("how-to-stop-foreclosure-in-new-jersey", "foreclosure-distress", "stop foreclosure NJ", "How to Stop Foreclosure in New Jersey: Options Before the Sheriff Sale",
     "Explain NJ judicial foreclosure options: loss mitigation, loan modification, forbearance, reinstatement, repayment plan, short sale, deed in lieu, bankruptcy, selling before sheriff sale, and legal defenses. Mention the 30-day notice and sheriff sale advertising rule. No promises to stop a sale."),
    ("foreclosure-timeline-in-new-jersey", "foreclosure-distress", "NJ foreclosure timeline", "New Jersey Foreclosure Timeline: What Happens and When",
     "Walk through the NJ foreclosure process step by step: missed payments, 30-day notice, complaint, lis pendens, service, answer, motions, summary judgment, writ, sheriff sale, redemption, and eviction. Say timelines vary and a sale date can sometimes be postponed, not guaranteed."),
    ("selling-a-house-during-divorce-in-new-jersey", "life-events", "sell house during divorce NJ", "Selling a House During Divorce in New Jersey",
     "Explain the options for the marital home: one spouse buys out the other, deferred sale, listing, or cash sale. Cover NJ attorney review, marital settlement agreements, equitable distribution, court orders, title, proceeds split, and emotional practicality. Not legal advice."),
    ("selling-a-hoarder-house-in-new-jersey", "foreclosure-distress", "sell hoarder house NJ", "Selling a Hoarder House in New Jersey Without a Cleanout",
     "Write with compassion and no judgment. Cover safety, biohazards, junk removal costs, family conversations, estate situations, what buyers see, as-is cash offers, and why sellers do not need to clean out the house. Include a short prep checklist that starts with 'you do not have to do this alone'."),
    ("selling-a-fire-damaged-house-in-new-jersey", "foreclosure-distress", "sell fire damaged house NJ", "Selling a Fire-Damaged House in New Jersey: Your Options",
     "Explain insurance claims, mortgage obligations, securing the property, smoke and water damage, rebuild vs as-is sale, contractor timelines, and selling to a cash buyer who handles the damage. Remind readers to talk to their insurer and mortgage servicer."),
    ("selling-a-flood-damaged-house-in-new-jersey", "foreclosure-distress", "sell flood damaged house NJ", "Selling a Flood-Damaged House in New Jersey",
     "Cover basement flooding, storms, mold, NFIP and insurance, disclosure duties, flood zones, shore and river towns, repeated-loss properties, and as-is cash sale options. Be careful: no specific flood-zone claims about named towns unless in supplied facts."),
    ("selling-a-vacant-house-in-new-jersey", "foreclosure-distress", "sell vacant house NJ", "Selling a Vacant House in New Jersey: Costs, Risks, and Options",
     "Cover vacant property risks: insurance gaps, break-ins, squatters, winter pipes, lawn and code violations, utility costs, and mortgage occupancy rules. Explain how out-of-state owners and estates can sell as-is without traveling to NJ."),
    ("selling-a-rental-property-with-tenants-in-new-jersey", "rentals-multifamily", "sell rental property with tenants NJ", "Selling a Rental Property With Tenants in New Jersey",
     "Explain the two paths: sell occupied with the lease in place or sell vacant. Cover lease assignment, estoppel letters, security deposits (1.5-month limit, 30-day return), tenant rights, eviction timelines, rent control where local, and why landlords sell to cash buyers."),
    ("how-to-sell-an-apartment-building-in-new-jersey", "rentals-multifamily", "sell apartment building NJ", "How to Sell an Apartment Building in New Jersey",
     "For owners of 2-4 unit homes and larger apartment buildings. Explain rent rolls, operating statements, vacancy, capex, cap rate, inspections, financing, local rent control, tenant estoppels, and off-market cash buyers. Include a simple valuation example using NOI and cap rate."),
    ("selling-a-mobile-home-in-new-jersey", "rentals-multifamily", "sell mobile home NJ", "How to Sell a Mobile Home in New Jersey",
     "Explain manufactured homes on owned land versus park-owned land, park approval, lot rent, title or certificate of ownership, moving costs, as-is condition, and who buys mobile homes for cash. Mention that park rules and title paperwork drive the process."),
    ("new-jersey-housing-market-2026", "nj-market-guides", "New Jersey housing market 2026", "New Jersey Housing Market 2026: County Prices and Trends",
     "Use the supplied Zillow county data to explain the 2026 NJ market: statewide typical value about $568,950 in Nov 2026, wide county range, fastest and slowest year-over-year changes, supply and rate context (qualitative, no invented inventory numbers), and what it means for sellers considering a cash offer."),
    ("best-time-to-sell-a-house-in-new-jersey", "nj-market-guides", "best time to sell a house in NJ", "Best Time to Sell a House in New Jersey (2026)",
     "Explain seasonal patterns without inventing statistics: spring listings, summer family moves, fall buyers, winter showings, shore season, school calendars, and why personal timing often matters more. Include a comparison of listing seasonality vs cash sale timing."),
    ("selling-a-house-in-north-vs-south-jersey", "nj-market-guides", "selling house North vs South Jersey", "Selling a House in North vs. South Jersey: What Changes",
     "Compare North, Central, and South Jersey using county data and housing character: commuter towns, older dense housing, shore and Pine Barrens, Philadelphia suburbs, taxes, and buyer pools. Avoid stereotypes and subjective rankings."),
    ("selling-a-house-after-a-job-relocation-in-new-jersey", "life-events", "selling house after relocation NJ", "Selling a House After a Job Relocation in New Jersey",
     "Help relocating homeowners who need to sell quickly from out of state: timeline, remote closing, power of attorney, moving costs, bridge financing, leaving vacant, and cash sale options. Emphasize planning around the start date and avoiding two housing payments."),
    ("downsizing-in-new-jersey", "life-events", "downsizing house NJ", "Downsizing in New Jersey: How to Sell the Family Home Without the Overwhelm",
     "For empty nesters and retirees: equity, property taxes, stairs and maintenance, 55+ communities, timing, family conversations, sorting belongings, and as-is cash sales vs listing. Mention median year built around 1969 to explain maintenance burdens."),
]

INTERNAL_LINKS = """
/services/sell-my-house-fast-nj/
/services/we-buy-houses-nj/
/services/cash-home-buyers-nj/
/services/sell-house-as-is-nj/
/services/sell-house-for-cash-nj/
/services/sell-inherited-house-nj/
/services/stop-foreclosure-nj/
/services/sell-condo-nj/
/services/sell-apartment-building-nj/
/services/sell-rental-property-nj/
/services/sell-hoarder-house-nj/
/services/sell-fire-damaged-house-nj/
/services/sell-vacant-house-nj/
/services/sell-house-during-divorce-nj/
/services/sell-house-without-realtor-nj/
/services/sell-vacant-land-nj/
/services/sell-mobile-home-nj/
/services/sell-flood-damaged-house-nj/
/new-jersey/
/counties/
/blog/
/blog/category/selling-basics/
/blog/category/inherited-estate/
/blog/category/foreclosure-distress/
/blog/category/life-events/
/blog/category/rentals-multifamily/
/blog/category/nj-market-guides/
/counties/bergen-county-nj/
/counties/burlington-county-nj/
/counties/camden-county-nj/
/counties/cape-may-county-nj/
/counties/cumberland-county-nj/
/counties/essex-county-nj/
/counties/hudson-county-nj/
/counties/mercer-county-nj/
/counties/middlesex-county-nj/
/counties/monmouth-county-nj/
/counties/morris-county-nj/
/counties/ocean-county-nj/
/counties/union-county-nj/
"""


def published_dates(n):
    start = dt.date(2026, 9, 29)
    end = dt.date(2026, 12, 18)
    days = (end - start).days
    return [(start + dt.timedelta(days=round(i * days / max(1, n - 1)))).isoformat() for i in range(n)]


def call_openai(post, index, total, pubdate):
    slug, cat, keyword, title, brief = post
    user = (
        f"Write blog post {index + 1} of {total}.\n"
        f"Slug: {slug}\nCategory: {cat}\nPrimary keyword: {keyword}\nWorking title: {title}\n"
        f"Target publish date: {pubdate}\n\nBRIEF:\n{brief}\n\n"
        f"INTERNAL PAGES YOU MAY LINK TO:\n{INTERNAL_LINKS}\n\n{FACTS}"
    )
    body = {
        "model": MODEL,
        "messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": user}],
        "response_format": {"type": "json_object"},
        "temperature": 0.65,
        "max_tokens": 6000,
    }
    req = urllib.request.Request(
        OPENAI_BASE.rstrip("/") + "/chat/completions",
        data=json.dumps(body).encode(),
        headers={"Authorization": "Bearer " + OPENAI_KEY, "Content-Type": "application/json"},
    )
    last = None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=240) as r:
                d = json.load(r)
            content = d["choices"][0]["message"]["content"]
            obj = json.loads(content)
            body_md = obj.get("bodyMarkdown") or obj.get("body") or ""
            body_md = body_md.replace("\u2014", ", ").replace("\u2013", "-")
            body_md = re.sub(r"[ \t]+\n", "\n", body_md)
            words = len(re.findall(r"\b\w+\b", re.sub(r"\[[^\]]+\]\([^)]+\)", "", body_md)))
            if words < 900:
                raise ValueError(f"body too short: {words} words")
            return {
                "slug": slug,
                "title": obj.get("title") or title,
                "seoTitle": obj.get("seoTitle") or title,
                "metaDescription": obj.get("metaDescription") or "",
                "excerpt": obj.get("excerpt") or "",
                "keywords": obj.get("keywords") or [keyword],
                "bodyMarkdown": body_md.strip(),
                "faqs": obj.get("faqs") or [],
                "categorySlug": cat,
                "primaryKeyword": keyword,
                "publishedAt": pubdate,
                "updatedAt": "2026-12-19",
                "wordCount": words,
                "readingMinutes": max(1, round(words / 225)),
                "author": "Jersey Home Cash Buyer Team",
            }, d.get("usage", {})
        except Exception as e:
            last = e
            time.sleep(3 + attempt * 4)
    raise RuntimeError(f"{slug}: {last}")


def main():
    existing = json.load(open(OUT)) if os.path.exists(OUT) else []
    by_slug = {b["slug"]: b for b in existing}
    dates = published_dates(len(POSTS))
    todo = []
    for i, p in enumerate(POSTS):
        if p[0] not in by_slug or not by_slug[p[0]].get("bodyMarkdown") or by_slug[p[0]].get("wordCount", 0) < 900:
            todo.append((i, p, dates[i]))
    print("posts", len(POSTS), "done", len(by_slug), "todo", len(todo), flush=True)
    usage_total = {"prompt_tokens": 0, "completion_tokens": 0}

    def worker(item):
        i, p, date = item
        return call_openai(p, i, len(POSTS), date)

    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(worker, it): it for it in todo}
        for fut in concurrent.futures.as_completed(futs):
            i, p, date = futs[fut]
            try:
                rec, usage = fut.result()
                for k in usage_total:
                    usage_total[k] += usage.get(k, 0) or 0
                by_slug[rec["slug"]] = rec
                ordered = [by_slug[p2[0]] for p2 in POSTS if p2[0] in by_slug]
                json.dump(ordered, open(OUT, "w"), indent=1)
                print(f"done {rec['slug']} ({rec['wordCount']}w)", flush=True)
            except Exception as e:
                print("POST ERROR", p[0], e, flush=True)
    ordered = [by_slug[p[0]] for p in POSTS if p[0] in by_slug]
    json.dump(ordered, open(OUT, "w"), indent=1)
    print("final", len(ordered), "usage", usage_total, flush=True)


if __name__ == "__main__":
    main()
