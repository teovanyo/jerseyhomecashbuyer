#!/usr/bin/env python3
"""Pull Google keyword data (volume, CPC, difficulty, ideas) through treg/Serpstat."""
import json
import os
import subprocess
import sys
import tempfile
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
MUNIS = json.load(open(os.path.join(DATA, "municipalities.json")))
COUNTIES = json.load(open(os.path.join(DATA, "counties.json")))

OUT_VOLUME = os.path.join(DATA, "keywords.json")
OUT_IDEAS = os.path.join(DATA, "keyword_ideas.json")

SERVICES = {
    "sell-fast": "sell-my-house-fast-nj",
    "we-buy-houses": "we-buy-houses-nj",
    "cash-buyers": "cash-home-buyers-nj",
    "as-is": "sell-house-as-is-nj",
    "cash-offer": "sell-house-for-cash-nj",
    "inherited": "sell-inherited-house-nj",
    "foreclosure": "stop-foreclosure-nj",
    "condo": "sell-condo-nj",
    "apartment": "sell-apartment-building-nj",
    "rental": "sell-rental-property-nj",
    "hoarder": "sell-hoarder-house-nj",
    "fire": "sell-fire-damaged-house-nj",
    "vacant": "sell-vacant-house-nj",
    "divorce": "sell-house-during-divorce-nj",
    "no-realtor": "sell-house-without-realtor-nj",
    "land": "sell-vacant-land-nj",
    "mobile-home": "sell-mobile-home-nj",
    "disaster": "sell-flood-damaged-house-nj",
}

CORE = [
    # sell fast
    ("sell my house fast nj", "sell-fast"), ("sell my house fast in nj", "sell-fast"),
    ("sell house fast nj", "sell-fast"), ("sell my home fast nj", "sell-fast"),
    ("sell my house quickly nj", "sell-fast"), ("need to sell my house fast nj", "sell-fast"),
    ("sell my house fast as is nj", "sell-fast"), ("sell my house fast for cash nj", "sell-fast"),
    ("sell my house fast without repairs nj", "sell-fast"), ("sell my house fast no fees nj", "sell-fast"),
    ("sell my house fast no realtors nj", "sell-fast"), ("sell my house fast new jersey", "sell-fast"),
    ("sell my home fast new jersey", "sell-fast"), ("sell house fast new jersey", "sell-fast"),
    ("sell my house fast near me", "sell-fast"), ("sell my house fast", "sell-fast"),
    ("how to sell my house fast in nj", "sell-fast"), ("sell house fast nj without realtor", "no-realtor"),
    # we buy houses
    ("we buy houses nj", "we-buy-houses"), ("we buy houses in nj", "we-buy-houses"),
    ("we buy houses new jersey", "we-buy-houses"), ("we buy houses for cash nj", "we-buy-houses"),
    ("we buy any house nj", "we-buy-houses"), ("we buy ugly houses nj", "we-buy-houses"),
    ("we buy houses as is nj", "we-buy-houses"), ("we buy houses any condition nj", "we-buy-houses"),
    ("we buy houses near me", "we-buy-houses"), ("we buy houses", "we-buy-houses"),
    # cash buyers / offers
    ("cash home buyers nj", "cash-buyers"), ("cash home buyers in nj", "cash-buyers"),
    ("cash home buyers new jersey", "cash-buyers"), ("nj cash buyers", "cash-buyers"),
    ("cash buyers nj", "cash-buyers"), ("cash home buyers near me", "cash-buyers"),
    ("best cash home buyers nj", "cash-buyers"), ("cash home buyer reviews nj", "cash-buyers"),
    ("cash for houses nj", "cash-offer"), ("cash for my house nj", "cash-offer"),
    ("sell my house for cash nj", "cash-offer"), ("sell house for cash nj", "cash-offer"),
    ("sell my house for cash", "cash-offer"), ("cash offer nj", "cash-offer"),
    ("get a cash offer nj", "cash-offer"), ("cash offer on my house nj", "cash-offer"),
    ("cash offer on my house", "cash-offer"), ("how much will cash buyer offer nj", "cash-offer"),
    ("nj cash offer", "cash-offer"), ("sell house for cash new jersey", "cash-offer"),
    # as-is
    ("sell my house as is nj", "as-is"), ("sell house as is nj", "as-is"),
    ("sell my house as is", "as-is"), ("sell my house without repairs nj", "as-is"),
    ("sell my house without fixing it nj", "as-is"), ("sell house as is new jersey", "as-is"),
    # no realtor
    ("sell my house without a realtor nj", "no-realtor"), ("sell my house without an agent nj", "no-realtor"),
    ("sell my house without fees nj", "no-realtor"), ("sell my house without showings nj", "no-realtor"),
    ("sell house without realtor", "no-realtor"), ("sell house no realtor", "no-realtor"),
    ("sell house without repairs", "no-realtor"), ("fsbo nj", "no-realtor"),
    ("for sale by owner nj", "no-realtor"), ("flat fee mls nj", "no-realtor"),
    ("cash buyer vs realtor nj", "no-realtor"), ("sell my house without an agent", "no-realtor"),
    # inherited / probate / estate
    ("sell inherited house nj", "inherited"), ("sell inherited house new jersey", "inherited"),
    ("inherited house nj", "inherited"), ("sell parents house nj", "inherited"),
    ("sell house after death nj", "inherited"), ("probate nj", "inherited"),
    ("probate attorney nj", "inherited"), ("inherited property nj", "inherited"),
    ("sell house in estate nj", "inherited"), ("sell inherited house", "inherited"),
    ("step up basis nj", "inherited"), ("estate sale house nj", "inherited"),
    # foreclosure / tax
    ("stop foreclosure nj", "foreclosure"), ("foreclosure nj", "foreclosure"),
    ("pre foreclosure nj", "foreclosure"), ("sell house before foreclosure nj", "foreclosure"),
    ("avoid foreclosure nj", "foreclosure"), ("foreclosure timeline nj", "foreclosure"),
    ("lis pendens nj", "foreclosure"), ("short sale nj", "foreclosure"),
    ("deed in lieu nj", "foreclosure"), ("tax lien nj", "foreclosure"),
    ("property tax relief nj", "foreclosure"), ("behind on mortgage nj", "foreclosure"),
    ("behind on property taxes nj", "foreclosure"), ("nj tax sale", "foreclosure"),
    ("property tax auction nj", "foreclosure"),
    # divorce
    ("sell house divorce nj", "divorce"), ("divorce house nj", "divorce"),
    ("sell house during divorce nj", "divorce"), ("divorce real estate nj", "divorce"),
    # condo / apartment / multifamily / rental
    ("sell condo nj", "condo"), ("sell townhouse nj", "condo"), ("sell townhome nj", "condo"),
    ("sell condo fast", "condo"), ("sell apartment building nj", "apartment"),
    ("sell apartment complex nj", "apartment"), ("sell apartment building", "apartment"),
    ("sell multifamily nj", "apartment"), ("sell multi family home nj", "apartment"),
    ("sell duplex nj", "apartment"), ("sell triplex nj", "apartment"),
    ("sell rental property nj", "rental"), ("sell house with tenants nj", "rental"),
    ("sell rental property with tenants nj", "rental"), ("sell tenant occupied house nj", "rental"),
    ("sell rental property with tenants", "rental"), ("bad tenants nj", "rental"),
    ("eviction nj", "rental"), ("sell house with bad tenants", "rental"),
    # hoarder / fire / flood / vacant / land / mobile
    ("sell hoarder house nj", "hoarder"), ("hoarder house nj", "hoarder"),
    ("sell cluttered house nj", "hoarder"), ("sell hoarder house", "hoarder"),
    ("sell fire damaged house nj", "fire"), ("fire damage house nj", "fire"),
    ("sell fire damaged house", "fire"), ("sell water damaged house nj", "disaster"),
    ("sell flood damaged house nj", "disaster"), ("sell house with mold nj", "disaster"),
    ("sell house with foundation problems nj", "disaster"),
    ("sell house with code violations nj", "as-is"), ("sell house with liens nj", "as-is"),
    ("sell vacant house nj", "vacant"), ("vacant house nj", "vacant"),
    ("sell vacant house", "vacant"), ("sell vacant land nj", "land"),
    ("sell mobile home nj", "mobile-home"), ("sell manufactured home nj", "mobile-home"),
    ("sell commercial property nj", "apartment"),
    # local county terms
]
for c in COUNTIES:
    nm = c["name"].lower()
    for suffix, cluster in [
        ("sell my house fast", "sell-fast"), ("we buy houses", "we-buy-houses"),
        ("cash home buyers", "cash-buyers"), ("sell my house as is", "as-is"),
    ]:
        CORE.append((f"{suffix} {nm} county nj", cluster))

CORE_HINTS = [
    ("how to sell a house as is in new jersey", "as-is"),
    ("how to sell an inherited house in new jersey", "inherited"),
    ("how to stop foreclosure in new jersey", "foreclosure"),
    ("selling a house during divorce in new jersey", "divorce"),
    ("new jersey property taxes when selling a house", "foreclosure"),
    ("cash buyer vs listing your house in nj", "no-realtor"),
    ("how long does it take to sell a house in nj", "sell-fast"),
    ("closing costs when selling a house in nj", "sell-fast"),
    ("how much do cash buyers pay for houses", "cash-offer"),
    ("are cash home buyers legit", "cash-buyers"),
    ("selling a rental property with tenants in new jersey", "rental"),
    ("sale leaseback new jersey", "sell-fast"),
    ("sell house fast with no equity nj", "sell-fast"),
]


def treg_call(endpoint, payload, timeout=120):
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
        json.dump(payload, f)
        path = f.name
    try:
        cp = subprocess.run(["treg", "--json", "call", endpoint, "--data", "@" + path],
                            capture_output=True, text=True, timeout=timeout)
        if cp.returncode != 0:
            raise RuntimeError(cp.stderr[-1000:] or cp.stdout[-1000:])
        out = json.loads(cp.stdout)
        return out
    finally:
        os.unlink(path)


def fetch_ideas():
    seeds = [
        "sell my house fast nj", "we buy houses nj", "cash home buyers nj",
        "sell my house as is nj", "sell inherited house nj", "stop foreclosure nj",
        "sell condo nj", "sell apartment building nj", "sell rental property nj",
        "sell house for cash nj", "sell hoarder house", "sell fire damaged house",
        "sell vacant house", "sell house without realtor", "sell my house fast new jersey",
        "nj real estate investors", "cash for houses", "sell house during divorce",
    ]
    if os.path.exists(OUT_IDEAS):
        existing = json.load(open(OUT_IDEAS))
    else:
        existing = {"seeds": {}, "rows": []}
    rows_by_kw = {r["keyword"]: r for r in existing.get("rows", [])}
    for seed in seeds:
        if seed in existing["seeds"]:
            continue
        payload = {
            "method": "SerpstatKeywordProcedure.getRelatedKeywords", "id": "1",
            "params": {"keyword": seed, "se": "g_us", "withIntents": True, "size": 100,
                       "sort": {"region_queries_count": "desc"}},
        }
        try:
            out = treg_call("serpstat.google.keywords.ideas", payload)
        except Exception as e:
            print("ideas failed", seed, e)
            continue
        data = (out.get("result") or {}).get("result", {}).get("data", [])
        existing["seeds"][seed] = {"count": len(data), "charged_micro": (out.get("_treg") or {}).get("charged_micro")}
        for r in data:
            kw = r.get("keyword")
            if not kw:
                continue
            if kw not in rows_by_kw:
                rows_by_kw[kw] = {
                    "keyword": kw, "volume": r.get("region_queries_count"), "cpc": r.get("cost"),
                    "difficulty": r.get("difficulty"), "intents": r.get("intents"),
                    "cluster": "ideas", "targetUrl": "/services/sell-my-house-fast-nj/",
                    "seed": seed, "source": "serpstat_ideas",
                }
            existing["seeds"][seed]["count"] = len(data)
        existing["rows"] = list(rows_by_kw.values())
        json.dump(existing, open(OUT_IDEAS, "w"), indent=1)
        print(f"ideas {seed}: {len(data)} rows (total {len(rows_by_kw)})", flush=True)
        time.sleep(0.25)


def build_keyword_targets():
    targets = {}
    def add(kw, cluster, path, source, place=None):
        kw = " ".join(kw.lower().split())
        if kw not in targets:
            targets[kw] = {"keyword": kw, "cluster": cluster, "targetUrl": path, "source": source, "place": place}

    for kw, cluster in CORE:
        if kw.endswith(" county nj"):
            # county terms are mapped to county pages below
            continue
        add(kw, cluster, f"/services/{SERVICES[cluster]}/", "core")
    for kw, cluster in CORE_HINTS:
        add(kw, cluster, f"/services/{SERVICES[cluster]}/", "core_hint")
    for c in COUNTIES:
        nm = c["name"].lower()
        for suffix, cluster in [
            ("sell my house fast", "sell-fast"), ("we buy houses", "we-buy-houses"),
            ("cash home buyers", "cash-buyers"), ("sell my house as is", "as-is"),
        ]:
            add(f"{suffix} {nm} county nj", "county", f"/counties/{c['slug']}/", "county", {"county": c["slug"]})
    by_plain = {}
    for m in MUNIS:
        by_plain.setdefault(m["plainName"].lower(), []).append(m)
    primary = {k: max(v, key=lambda x: x.get("population") or 0) for k, v in by_plain.items()}
    for m in MUNIS:
        path = f"/sell-my-house-fast/{m['slug']}/"
        is_primary = primary[m["plainName"].lower()]["slug"] == m["slug"]
        base = m["plainName"].lower()
        names = []
        if is_primary:
            names.append(base)
            if m["type"] == "Township":
                names.append(base + " township")
        else:
            # Disambiguate smaller same-named municipalities by county.
            names.append(f"{base} {m['county'].lower()} county")
            if m["type"] == "Township":
                names.append(f"{base} township {m['county'].lower()} county")
        for nm in dict.fromkeys(names):
            for suffix, cluster in [
                ("sell my house fast", "local-sell-fast"),
                ("we buy houses", "local-we-buy"),
                ("cash home buyers", "local-cash-buyers"),
                ("sell my house as is", "local-as-is"),
                ("sell house for cash", "local-cash-offer"),
            ]:
                add(f"{suffix} {nm} nj", cluster, path, "local", {"municipality": m["slug"], "county": m["county"]})
    return targets


def fetch_volumes():
    targets = build_keyword_targets()
    existing = json.load(open(OUT_VOLUME)) if os.path.exists(OUT_VOLUME) else {"rows": [], "checked": {}}
    checked = existing.get("checked", {})
    rows = {r["keyword"]: r for r in existing.get("rows", [])}
    todo = [k for k in targets if k not in checked]
    print("targets", len(targets), "checked", len(checked), "todo", len(todo), flush=True)
    chunk_size = 100
    for i in range(0, len(todo), chunk_size):
        chunk = todo[i:i + chunk_size]
        payload = {
            "method": "SerpstatKeywordProcedure.getKeywordsInfo", "id": "1",
            "params": {"keywords": chunk, "se": "g_us", "withIntents": True},
        }
        try:
            out = treg_call("serpstat.google.keywords.volume", payload)
        except Exception as e:
            print("volume chunk failed", i, e, flush=True)
            time.sleep(2)
            continue
        data = (out.get("result") or {}).get("result", {}).get("data", [])
        found = {}
        for r in data:
            kw = " ".join((r.get("keyword") or "").lower().split())
            if kw:
                found[kw] = r
        meta = targets
        for kw in chunk:
            r = found.get(kw)
            t = meta[kw]
            rec = {
                "keyword": kw, "volume": (r.get("region_queries_count") if r else None),
                "cpc": (round(r.get("cost") or 0, 2) if r else None),
                "difficulty": (r.get("difficulty") if r else None),
                "intents": (r.get("intents") if r else []),
                "serpFeatures": (r.get("types") if r else []),
                "cluster": t["cluster"], "targetUrl": t["targetUrl"], "source": t["source"],
                "place": t.get("place"), "found": bool(r),
            }
            rows[kw] = rec
            checked[kw] = True
        existing = {"rows": sorted(rows.values(), key=lambda x: (-(x["volume"] or 0), x["keyword"])),
                    "checked": checked}
        json.dump(existing, open(OUT_VOLUME, "w"), indent=1)
        print(f"volume {min(i + chunk_size, len(todo))}/{len(todo)} rows={len(rows)} found={sum(1 for v in rows.values() if v['found'])}", flush=True)
        time.sleep(0.2)
    # Remap target URLs/clusters for previously checked rows using the current routing rules.
    fresh_targets = build_keyword_targets()
    for kw, rec in rows.items():
        if kw in fresh_targets:
            rec["targetUrl"] = fresh_targets[kw]["targetUrl"]
            rec["cluster"] = fresh_targets[kw]["cluster"]
            rec["place"] = fresh_targets[kw].get("place")
    # Merge idea rows; tag only NJ-relevant ideas as local opportunities, keep national ones as research.
    ideas = json.load(open(OUT_IDEAS)) if os.path.exists(OUT_IDEAS) else {"rows": []}
    for r in ideas.get("rows", []):
        if r["keyword"] not in rows:
            r2 = dict(r)
            r2["found"] = True
            r2["serpFeatures"] = []
            r2["place"] = None
            r2["source"] = "serpstat_ideas"
            r2["cluster"] = "national-ideas"
            r2["targetUrl"] = "/blog/"
            rows[r["keyword"]] = r2
    allrows = sorted(rows.values(), key=lambda x: (-(x.get("volume") or 0), x["keyword"]))
    json.dump({"rows": allrows, "checked": checked}, open(OUT_VOLUME, "w"), indent=1)
    print("total keyword rows:", len(allrows))


if __name__ == "__main__":
    fetch_ideas()
    fetch_volumes()
