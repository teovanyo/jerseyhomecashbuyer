#!/usr/bin/env python3
"""Generate original, locally grounded copy for all 564 NJ municipalities with OpenAI.

Inputs are the municipality's Census/Zillow stats and its Wikipedia intro. The model is
instructed to use only supplied facts, so we do not invent landmarks, flood history, or
local claims.
"""
import concurrent.futures
import json
import os
import re
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
OUT = os.path.join(DATA, "local_copy.json")
MUNIS = json.load(open(os.path.join(DATA, "municipalities.json")))
WIKI = json.load(open(os.path.join(DATA, "wiki_intros.json")))

ENV = {}
for line in open("/Users/teoadiputra/aivideos/.env"):
    if "=" in line and not line.startswith("#"):
        k, v = line.strip().split("=", 1)
        ENV[k] = v
OPENAI_KEY = ENV["OPENAI_API_KEY"]
OPENAI_BASE = ENV.get("OPENAI_BASE_URL", "https://api.openai.com/v1")
MODEL = os.environ.get("LOCAL_COPY_MODEL", "gpt-4.1-mini")

SYSTEM = """You write local-market copy for Jersey Home Cash Buyer, a New Jersey cash home-buying company.
Your job: make each municipality page feel written by someone who actually knows the town, without inventing facts.

RULES
- Use ONLY facts supplied in the input (Wikipedia intro and Census/Zillow stats). Do not add landmarks, neighborhoods, employers, school ratings, crime, flood history, or claims not in the input.
- Never call the town "the best", "safe", "up-and-coming", or make subjective quality claims.
- Do not give legal, tax, or financial advice. You may mention situations like inherited homes, estates, rentals, or deferred maintenance when supported by the stats.
- Do not repeat all the numbers; use one or two telling details at most. The page already shows a stats table.
- Write in US English, plain and specific. No em dashes. No exclamation marks. No "nestled" or "hidden gem".
- Return valid JSON only.

For each municipality produce:
- localIntro: 2-3 sentences. What the place is, where it sits in its county/region, one specific historical or geographic fact from the intro, and what kind of community it is. 55-85 words.
- housingNote: 1-2 sentences interpreting the housing stats for a seller. Mention the dominant housing type, typical age, owner/renter mix, or multifamily share when meaningful. 35-65 words.
- sellerAngle: 1-2 sentences about why a homeowner here might want a direct as-is cash sale (for example older housing stock, high effective property tax, inherited/estate situations, tenant-occupied rentals, or a long commute/relocation pattern only if supported). Frame as "may", "often", "can". 35-65 words.
- highlights: exactly 3 short bullets (4-10 words each) with concrete local details drawn from the intro or stats. Each must be a fact, not marketing.
"""


def stats_brief(m):
    intro = WIKI.get(m.get("wikiTitle") or "", "").strip()
    intro = re.sub(r"\s+", " ", intro)
    # Focus on the first ~1,600 characters where the local identity/history usually appears.
    intro = intro[:1600]
    return {
        "slug": m["slug"],
        "name": m["displayName"],
        "type": m["type"],
        "county": m["county"] + " County",
        "incorporated": m.get("incorporatedYear"),
        "government": m.get("government"),
        "landAreaSqMi": m.get("landAreaSqMi"),
        "population": m.get("population"),
        "medianAge": m.get("medianAge"),
        "medianHomeValueZillow": m.get("zhvi"),
        "zhviChange1yPct": m.get("zhviChange1yPct"),
        "medianHouseholdIncome": m.get("medianHouseholdIncome"),
        "ownerOccupiedPct": m.get("ownerOccupiedPct"),
        "renterOccupiedPct": m.get("renterOccupiedPct"),
        "medianYearBuilt": m.get("medianYearBuilt"),
        "medianPropertyTax": m.get("medianRealEstateTaxes"),
        "effectiveTaxRatePct": m.get("effectiveTaxRatePct"),
        "detachedSharePct": m.get("detachedSharePct"),
        "smallMultifamilySharePct": m.get("smallMultifamilySharePct"),
        "multifamilySharePct": m.get("multifamilySharePct"),
        "medianGrossRent": m.get("medianGrossRent"),
        "vacancyPct": m.get("vacancyPct"),
        "zipCodes": m.get("zipCodes"),
        "wikipedia_intro": intro,
    }


def call_openai(batch):
    items = [stats_brief(m) for m in batch]
    user = (
        "Write the local copy for these New Jersey municipalities. Return JSON with this exact shape:\n"
        '{"items":[{"slug":"...","localIntro":"...","housingNote":"...","sellerAngle":"...","highlights":["...","...","..."]}]}\n\n'
        "Input:\n" + json.dumps(items, ensure_ascii=False)
    )
    body = {
        "model": MODEL,
        "messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": user}],
        "response_format": {"type": "json_object"},
        "temperature": 0.5,
        "max_tokens": 2600,
    }
    req = urllib.request.Request(
        OPENAI_BASE.rstrip("/") + "/chat/completions",
        data=json.dumps(body).encode(),
        headers={"Authorization": "Bearer " + OPENAI_KEY, "Content-Type": "application/json"},
    )
    last = None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                d = json.load(r)
            content = d["choices"][0]["message"]["content"]
            parsed = json.loads(content)
            arr = parsed.get("items") if isinstance(parsed, dict) else parsed
            if not isinstance(arr, list):
                raise ValueError("no items list")
            out = {}
            for it in arr:
                slug = it.get("slug")
                if not slug:
                    continue
                hl = it.get("highlights") or []
                if isinstance(hl, str):
                    hl = [hl]
                out[slug] = {
                    "localIntro": str(it.get("localIntro", "")).strip(),
                    "housingNote": str(it.get("housingNote", "")).strip(),
                    "sellerAngle": str(it.get("sellerAngle", "")).strip(),
                    "highlights": [str(x).strip() for x in hl][:3],
                }
            return out, d.get("usage", {})
        except Exception as e:
            last = e
            time.sleep(2 + attempt * 3)
    raise RuntimeError(f"OpenAI batch failed: {last}")


def valid(rec):
    return (
        rec and len(rec.get("localIntro", "")) >= 80 and len(rec.get("housingNote", "")) >= 50
        and len(rec.get("sellerAngle", "")) >= 50 and len(rec.get("highlights", [])) == 3
    )


def fallback(m):
    # Deterministic fallback only used if the API repeatedly fails after retries.
    intro = re.sub(r"\s+", " ", WIKI.get(m.get("wikiTitle") or "", "")).strip()
    first = re.split(r"(?<=[.!?])\s+", intro)[0] if intro else f"{m['displayName']} is a {m['type'].lower()} in {m['county']} County, New Jersey."
    return {
        "localIntro": f"{first} It is home to about {(m.get('population') or 0):,} residents.",
        "housingNote": f"About {(m.get('ownerOccupiedPct') or 0):.0f}% of occupied homes are owner-occupied, and the typical home was built around {int(m.get('medianYearBuilt') or 1970)}.",
        "sellerAngle": "Homeowners who want to skip repairs, showings, and agent timelines can request a no-obligation as-is cash offer.",
        "highlights": [f"{m['type']} in {m['county']} County", f"Home to about {(m.get('population') or 0):,} residents", f"Typical home built around {int(m.get('medianYearBuilt') or 1970)}"],
    }


def main():
    existing = json.load(open(OUT)) if os.path.exists(OUT) else {}
    todo = [m for m in MUNIS if not valid(existing.get(m["slug"]))]
    print("total", len(MUNIS), "done", len(MUNIS) - len(todo), "todo", len(todo), flush=True)
    batch_size = 8
    batches = [todo[i:i + batch_size] for i in range(0, len(todo), batch_size)]
    usage_total = {"prompt_tokens": 0, "completion_tokens": 0}
    done_count = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(call_openai, b): b for b in batches}
        for fut in concurrent.futures.as_completed(futs):
            b = futs[fut]
            try:
                res, usage = fut.result()
                for k, v in usage.items():
                    if isinstance(v, int) and k in usage_total:
                        usage_total[k] += v
                for m in b:
                    rec = res.get(m["slug"])
                    if valid(rec):
                        existing[m["slug"]] = rec
                    else:
                        print("invalid/missing", m["slug"], rec, flush=True)
                json.dump(existing, open(OUT, "w"), indent=1)
                done_count += len(b)
                print(f"batch done {done_count}/{len(todo)} total={len(existing)}", flush=True)
            except Exception as e:
                print("BATCH ERROR", [m["slug"] for m in b], e, flush=True)
    # Fill any remaining records deterministically so every page has copy.
    for m in MUNIS:
        if not valid(existing.get(m["slug"])):
            existing[m["slug"]] = fallback(m)
    json.dump(existing, open(OUT, "w"), indent=1)
    print("final", len(existing), "usage", usage_total, flush=True)


if __name__ == "__main__":
    main()
