#!/usr/bin/env python3
"""Generate service-page and county-page content with the OpenAI API."""
import json
import os
import re
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
MUNIS = json.load(open(os.path.join(DATA, "municipalities.json")))
COUNTIES = json.load(open(os.path.join(DATA, "counties.json")))
C_WIKI = json.load(open(os.path.join(DATA, "county_wiki.json")))
ENV = {}
for line in open("/Users/teoadiputra/aivideos/.env"):
    if "=" in line and not line.startswith("#"):
        k, v = line.strip().split("=", 1)
        ENV[k] = v
OPENAI_KEY = ENV["OPENAI_API_KEY"]
OPENAI_BASE = ENV.get("OPENAI_BASE_URL", "https://api.openai.com/v1")
MODEL = os.environ.get("COPY_MODEL", "gpt-4.1")

SERVICES = [
    ("sell-my-house-fast-nj", "Sell Your House Fast in New Jersey", "sell my house fast NJ, sell house fast New Jersey, quick cash closing"),
    ("we-buy-houses-nj", "We Buy Houses in New Jersey", "we buy houses NJ, we buy houses in New Jersey, any condition, as-is"),
    ("cash-home-buyers-nj", "Cash Home Buyers in New Jersey", "cash home buyers NJ, local cash buyers, cash offer, no financing contingency"),
    ("sell-house-as-is-nj", "Sell Your House As-Is in New Jersey", "sell house as is NJ, sell without repairs, no cleaning, no inspections"),
    ("sell-house-for-cash-nj", "Sell Your House for Cash in New Jersey", "sell house for cash NJ, cash offer, fast closing, no fees"),
    ("sell-inherited-house-nj", "Sell an Inherited House in New Jersey", "sell inherited house NJ, estate property, probate, out-of-state heirs, sell parents house"),
    ("stop-foreclosure-nj", "Stop Foreclosure in New Jersey", "stop foreclosure NJ, pre-foreclosure, lis pendens, sell before sheriff sale"),
    ("sell-condo-nj", "Sell Your Condo in New Jersey for Cash", "sell condo NJ, townhouse, HOA dues, special assessments, condo owner"),
    ("sell-apartment-building-nj", "Sell an Apartment Building in New Jersey", "sell apartment building NJ, multifamily, 2-4 unit, apartment complex, off-market"),
    ("sell-rental-property-nj", "Sell a Rental Property in New Jersey (Tenants OK)", "sell rental property NJ, tenant-occupied, inherited rental, tired landlord"),
    ("sell-hoarder-house-nj", "Sell a Hoarder House in New Jersey", "sell hoarder house NJ, cluttered house, no cleanout, junk removal"),
    ("sell-fire-damaged-house-nj", "Sell a Fire-Damaged House in New Jersey", "sell fire damaged house NJ, smoke damage, insurance claim, as-is"),
    ("sell-vacant-house-nj", "Sell a Vacant House in New Jersey", "sell vacant house NJ, empty house, vacant property, out-of-state owner"),
    ("sell-house-during-divorce-nj", "Sell a House During Divorce in New Jersey", "sell house during divorce NJ, divorce real estate, split proceeds, court order"),
    ("sell-house-without-realtor-nj", "Sell Your House Without a Realtor in New Jersey", "sell house without realtor NJ, no agent commission, FSBO alternative, flat fee"),
    ("sell-vacant-land-nj", "Sell Vacant Land in New Jersey", "sell vacant land NJ, undeveloped lot, buildable lot, landlocked parcel"),
    ("sell-mobile-home-nj", "Sell a Mobile Home in New Jersey", "sell mobile home NJ, manufactured home, park lease, as-is"),
    ("sell-flood-damaged-house-nj", "Sell a Flood-Damaged House in New Jersey", "sell flood damaged house NJ, water damage, mold, basement flooding, as-is"),
]

SERVICE_SYSTEM = """You write high-converting, honest service pages for Jersey Home Cash Buyer, a New Jersey cash home-buying company.
Audience: homeowners in New Jersey who need to sell without repairs, fees, showings, or a long listing timeline.
Rules:
- No guarantees of a specific price, closing date, or legal/tax outcome. Use phrases like "can", "often", "typically", "depends on title and closing requirements".
- Never promise to "stop" a foreclosure or legal proceeding; explain that a sale before the sheriff sale may be an option and the homeowner should talk to a foreclosure attorney and their lender.
- Never claim we are a law firm, tax advisor, or licensed real estate broker unless needed; we are direct cash buyers.
- Be concrete about the process: submit property details, get a no-obligation offer, review the purchase agreement, close at a title company/attorney office, proceeds wired or paid at closing.
- Mention New Jersey specifics when relevant (county courts, sheriff sales, property taxes, realty transfer fee, condo/HOA documents, multi-family rentals, shore/flood areas) but do not give specific tax or legal advice.
- No em dashes. No exclamation marks. No "nestled", "hidden gem", "peace of mind" cliches. Plain, confident, useful.
Return valid JSON only.

For each service return:
{
 "slug": "...",
 "h1": "...",
 "seoTitle": "under 60 chars, include NJ and primary keyword",
 "metaDescription": "145-158 chars, specific, include a CTA",
 "eyebrow": "short 2-4 word label",
 "introParagraphs": ["2 paragraphs, 55-85 words each"],
 "sections": [
   {"heading":"...", "body":"50-90 words", "bullets":["3-5 short bullets, optional empty array"]},
   {"heading":"...", "body":"...", "bullets":[]},
   {"heading":"...", "body":"...", "bullets":[]}
 ],
 "faqs": [{"q":"...", "a":"45-90 words"}, ... 5 items]
}
"""

COUNTY_SYSTEM = """You write county hub pages for Jersey Home Cash Buyer, a New Jersey cash home-buying company.
Use ONLY the supplied Census/Zillow stats and Wikipedia intro for local facts. Do not invent landmarks, school claims, crime claims, or flood history.
Rules:
- No em dashes, no exclamation marks, no "nestled", "hidden gem", or subjective quality rankings.
- No legal or tax advice. No guaranteed prices or timelines.
- Explain local housing stock, owner/renter mix, home values, and practical reasons county homeowners consider as-is cash sales.
Return valid JSON only.

For each county return:
{
 "slug":"...",
 "intro":["2 paragraphs, 60-90 words each, grounded in the county intro and stats"],
 "marketNote":"70-110 words interpreting Zillow ZHVI, 1-year change, typical year built, owner share, and housing mix",
 "sellerNote":"70-110 words on seller situations in this county and how a direct as-is sale helps; no guarantees",
 "highlights":["4 short factual bullets, 4-10 words each"]
}
"""


def call_openai(system, user, max_tokens=5000, model=MODEL):
    body = {
        "model": model,
        "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}],
        "response_format": {"type": "json_object"},
        "temperature": 0.5,
        "max_tokens": max_tokens,
    }
    req = urllib.request.Request(
        OPENAI_BASE.rstrip("/") + "/chat/completions",
        data=json.dumps(body).encode(),
        headers={"Authorization": "Bearer " + OPENAI_KEY, "Content-Type": "application/json"},
    )
    last = None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                d = json.load(r)
            content = d["choices"][0]["message"]["content"]
            return json.loads(content), d.get("usage", {})
        except Exception as e:
            last = e
            time.sleep(2 + attempt * 3)
    raise RuntimeError(str(last))


def gen_services():
    out_path = os.path.join(DATA, "services.json")
    existing = json.load(open(out_path)) if os.path.exists(out_path) else {}
    # Generate in 3 groups so each response stays comfortably inside the token limit.
    groups = [SERVICES[:6], SERVICES[6:12], SERVICES[12:]]
    for gi, group in enumerate(groups):
        todo = [s for s in group if s[0] not in existing or not existing[s[0]].get("sections")]
        if not todo:
            continue
        user = (
            "Create service pages for these slugs and keyword angles. Return JSON: "
            '{"services":[{"slug":"...", ...}]}\n\n' + json.dumps(
                [{"slug": s[0], "topic": s[1], "primaryKeywords": s[2]} for s in todo], indent=1)
        )
        data, usage = call_openai(SERVICE_SYSTEM, user, max_tokens=6500)
        arr = data.get("services", [])
        for it in arr:
            if it.get("slug") in [s[0] for s in todo] and it.get("sections"):
                existing[it["slug"]] = it
        json.dump(existing, open(out_path, "w"), indent=1)
        print("services group", gi, len(arr), "total", len(existing), "usage", usage, flush=True)


def county_seat(text):
    m = re.search(r"county seat is (?:the )?([^.,;]+)", text)
    if not m:
        return None
    s = m.group(1).strip()
    s = re.sub(r"\s+", " ", s)
    return s[:80]


def gen_counties():
    out_path = os.path.join(DATA, "county_copy.json")
    existing = json.load(open(out_path)) if os.path.exists(out_path) else {}
    for c in COUNTIES:
        if c["slug"] in existing and existing[c["slug"]].get("intro"):
            continue
        ms = sorted([m for m in MUNIS if m["county"] == c["name"]], key=lambda x: -(x["population"] or 0))
        intro = C_WIKI.get(c["name"] + " County, New Jersey", "")
        seat = county_seat(intro)
        brief = {
            "slug": c["slug"], "county": c["name"] + " County, New Jersey",
            "municipalityCount": c["municipalityCount"], "countySeat": seat,
            "population": c["population"], "housingUnits": c["housingUnits"],
            "ownerOccupiedPct": c["ownerOccupiedPct"], "medianHomeValueAcs": c["medianHomeValueAcs"],
            "medianHouseholdIncome": c["medianHouseholdIncome"], "medianRealEstateTaxes": c["medianRealEstateTaxes"],
            "medianYearBuilt": c["medianYearBuilt"], "medianGrossRent": c["medianGrossRent"],
            "detachedSharePct": c["detachedSharePct"], "multifamilySharePct": c["multifamilySharePct"],
            "bachelorsPlusPct": c["bachelorsPlusPct"],
            "zhvi": c["zhvi"], "zhviChange1yPct": c["zhviChange1yPct"], "zhviChange5yPct": c["zhviChange5yPct"],
            "largestMunicipalities": [{"name": m["displayName"], "population": m["population"], "zhvi": m["zhvi"], "ownerOccupiedPct": m["ownerOccupiedPct"], "medianYearBuilt": m["medianYearBuilt"]} for m in ms[:12]],
            "wikipedia_intro": re.sub(r"\s+", " ", intro)[:2200],
        }
        user = "Write the county hub copy for this New Jersey county. Return JSON: {\"county\":{...}}\n\n" + json.dumps(brief, indent=1)
        data, usage = call_openai(COUNTY_SYSTEM, user, max_tokens=1500)
        rec = data.get("county") or data
        if rec.get("intro"):
            rec["countySeat"] = seat
            existing[c["slug"]] = rec
            json.dump(existing, open(out_path, "w"), indent=1)
            print("county", c["slug"], "ok", "usage", usage, flush=True)
    print("counties done", len(existing), flush=True)


if __name__ == "__main__":
    gen_services()
    gen_counties()
