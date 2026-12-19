#!/usr/bin/env python3
"""Build the Jersey Home Cash Buyer local dataset from public sources.

Sources:
- U.S. Census Bureau, 2024 ACS 5-Year Table-Based Summary File (county subdivisions in NJ)
- Wikipedia, List of municipalities in New Jersey (incorporated year, area, government)
- Zillow Research, ZHVI city/county/ZIP CSVs (Nov 2026)
- Census ZCTA-to-county-subdivision relationship file (2020)
"""
import csv
import json
import math
import os
import re
import unicodedata
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
CENSUS_DIR = os.environ.get("CENSUS_DIR", "/tmp/census")
WIKI_LIST = os.path.join(CENSUS_DIR, "nj_munis_wiki.json")

TABLES = {
    "population": ("b01003", ["B01003_E001"]),
    "median_age": ("b01002", ["B01002_E001"]),
    "median_home_value": ("b25077", ["B25077_E001"]),
    "tenure": ("b25003", ["B25003_E001", "B25003_E002", "B25003_E003"]),
    "median_rent": ("b25064", ["B25064_E001"]),
    "median_year_built": ("b25035", ["B25035_E001"]),
    "median_income": ("b19013", ["B19013_E001"]),
    "median_taxes": ("b25103", ["B25103_E001"]),
    "housing_units": ("b25001", ["B25001_E001"]),
    "occupancy": ("b25002", ["B25002_E001", "B25002_E002", "B25002_E003"]),
    "units_in_structure": (
        "b25024",
        [
            "B25024_E001", "B25024_E002", "B25024_E003", "B25024_E004",
            "B25024_E005", "B25024_E006", "B25024_E007", "B25024_E008",
            "B25024_E009", "B25024_E010", "B25024_E011",
        ],
    ),
    "vacancy": (
        "b25004",
        [
            "B25004_E001", "B25004_E002", "B25004_E003", "B25004_E004",
            "B25004_E005", "B25004_E006", "B25004_E007", "B25004_E008",
        ],
    ),
    "household_size": ("b25010", ["B25010_E001"]),
    "occupants_per_room": ("b25014", ["B25014_E001", "B25014_E003", "B25014_E006", "B25014_E007", "B25014_E008", "B25014_E009", "B25014_E010", "B25014_E011", "B25014_E012", "B25014_E013"]),
    "vehicles": ("b08201", ["B08201_E001", "B08201_E002", "B08201_E003", "B08201_E004", "B08201_E005", "B08201_E006"]),
    "education": ("b15003", ["B15003_E001", "B15003_E022", "B15003_E023", "B15003_E024", "B15003_E025"]),
}

TYPE_WORDS = ["township", "borough", "city", "town", "village"]


def norm(s):
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode()
    s = s.lower()
    s = re.sub(r"^township of ", "", s)
    s = re.sub(r"\b(township|borough|city|town|village)\b", " ", s)
    s = re.sub(r"[^a-z0-9]+", " ", s).strip()
    return s


def slugify(s):
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode()
    s = s.lower().replace("&", " and ")
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return re.sub(r"-+", "-", s)


def clean_wiki(s):
    s = re.sub(r"<ref[^>]*>.*?</ref>", "", s)
    s = re.sub(r"<ref[^>]*/>", "", s)
    s = re.sub(r"\{\{#tag:ref\|.*?\}\}", "", s)
    s = re.sub(r"\[\[([^\]|]+)\|([^\]]+)\]\]", r"\2", s)
    s = re.sub(r"\[\[([^\]]+)\]\]", r"\1", s)
    s = s.replace("'''", "").replace("''", "")
    return s.strip()


def to_num(v):
    if v is None:
        return None
    v = str(v).strip().replace(",", "")
    if not v:
        return None
    try:
        f = float(v)
    except ValueError:
        return None
    if f <= -100000:
        return None
    return f


def parse_wiki_list():
    t = json.load(open(WIKI_LIST))["parse"]["wikitext"]
    i = t.find('{| class="wikitable sortable"')
    j = t.find("|}", i)
    rows = re.split(r"\n\|\-\n", t[i:j])[1:]
    out = []
    for r in rows:
        m = re.search(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", r)
        if not m:
            continue
        lines = [l.strip() for l in r.strip().split("\n") if l.strip()]
        # Each row has 10 data lines: name, type, county, change, convert, density, government, incorporated
        def get(idx):
            return lines[idx][1:].strip() if idx < len(lines) and lines[idx].startswith("|") else ""
        name_title = m.group(1)
        display = (m.group(2) or m.group(1)).strip()
        mtype = get(1)
        county = get(2)
        ch = re.search(r"\{\{change\|([^|}]+)\|([^|}]+)", get(3))
        pop2020 = to_num(ch.group(1)) if ch else None
        pop2010 = to_num(ch.group(2)) if ch else None
        area = re.search(r"\{\{convert\|([0-9.]+)\|sqmi", get(4))
        area_sq_mi = float(area.group(1)) if area else None
        density = round(pop2020 / area_sq_mi, 1) if pop2020 and area_sq_mi else None
        gov = clean_wiki(get(6))
        inc_raw = clean_wiki(get(7))
        inc_raw = re.sub(r"align=right\s*\|?", "", inc_raw).strip()
        inc = re.search(r"(\d{4})", inc_raw)
        inc_year = int(inc.group(1)) if inc else None
        out.append({
            "wikiTitle": name_title,
            "wikiDisplay": display,
            "wikiType": mtype,
            "county": county,
            "pop2020": int(pop2020) if pop2020 else None,
            "pop2010": int(pop2010) if pop2010 else None,
            "landAreaSqMi": area_sq_mi,
            "density2020": density,
            "government": gov,
            "incorporatedYear": inc_year,
            "incorporatedRaw": inc_raw,
            "norm": norm(display),
        })
    return out


def parse_geos():
    counties = {}
    mcds = {}
    with open(os.path.join(CENSUS_DIR, "geos.txt"), encoding="utf-8") as f:
        for row in csv.DictReader(f, delimiter="|"):
            if row["STATE"] != "34":
                continue
            if row["SUMLEVEL"] == "050":
                fips = row["COUNTY"]
                name = row["NAME"].replace(" County, New Jersey", "").strip()
                counties[fips] = {"fips": fips, "name": name, "slug": slugify(name) + "-county-nj", "geoId": row["GEO_ID"]}
            elif row["SUMLEVEL"] == "060" and row["COUSUB"] != "00000":
                geoid = "0600000US" + row["TL_GEO_ID"]
                full = row["NAME"]
                m = re.match(r"(.+?)\s+(city|township|borough|town|village|city \(balance\)),\s+(.+?) County, New Jersey", full)
                if not m:
                    # Princeton is listed without a type suffix in the ACS geography file.
                    parts = full.split(",")
                    place_part = parts[0].strip()
                    county_name = parts[1].replace(" County", "").strip() if len(parts) > 1 else ""
                    mm = re.match(r"(.+?)\s+(city|township|borough|town|village)$", place_part)
                    if mm:
                        name, ctype = mm.group(1), mm.group(2)
                    else:
                        name, ctype = place_part, "borough"
                else:
                    name, ctype, county_name = m.group(1), m.group(2), m.group(3)
                mcds[geoid] = {
                    "geoid": geoid,
                    "fips": row["COUNTY"] + row["COUSUB"],
                    "countyFips": row["COUNTY"],
                    "county": county_name,
                    "censusName": name,
                    "censusType": ctype.replace(" (balance)", ""),
                    "censusFullName": full,
                }
    return counties, mcds


def parse_tables(geoids):
    out = {g: {} for g in geoids}
    for key, (table, cols) in TABLES.items():
        path = os.path.join(CENSUS_DIR, "tables", table + ".dat")
        with open(path, encoding="utf-8-sig") as f:
            reader = csv.DictReader(f, delimiter="|")
            for row in reader:
                g = row.get("GEO_ID")
                if g in out:
                    vals = {}
                    for c in cols:
                        v = row.get(c)
                        # columns are like B01003_E001
                        short = c.split("_E")[1]
                        vals[short] = to_num(v)
                    out[g][key] = vals
    return out


def money(n):
    if n is None:
        return None
    return round(n)


def pct(a, b):
    if a is None or not b:
        return None
    return round(100.0 * a / b, 1)


def load_zillow():
    def read(name):
        path = os.path.join(CENSUS_DIR, name)
        with open(path, newline="", encoding="utf-8-sig") as f:
            return list(csv.DictReader(f))

    city = [r for r in read("zhvi_city.csv") if r.get("State") == "NJ"]
    county = [r for r in read("zhvi_county.csv") if r.get("State") == "NJ"]
    ziprows = [r for r in read("zhvi_zip.csv") if r.get("State") == "NJ"]
    latest = "2026-11-30"
    prev1 = "2025-11-30"
    prev5 = "2021-11-30"

    def extract(r):
        cur = to_num(r.get(latest))
        p1 = to_num(r.get(prev1))
        p5 = to_num(r.get(prev5))
        return {
            "value": money(cur),
            "change1y": round(100 * (cur / p1 - 1), 1) if cur and p1 else None,
            "change5y": round(100 * (cur / p5 - 1), 1) if cur and p5 else None,
            "regionId": r.get("RegionID"),
            "regionName": r.get("RegionName"),
            "asOf": latest,
        }

    city_map = defaultdict(list)
    for r in city:
        city_map[norm(r["RegionName"])].append((r, extract(r)))
    county_map = {}
    for r in county:
        nm = r["RegionName"].replace(" County", "")
        county_map[norm(nm)] = extract(r)
    zip_map = {}
    for r in ziprows:
        e = extract(r)
        if e["value"]:
            zip_map[str(r["RegionName"]).zfill(5)] = e
    return city_map, county_map, zip_map


def load_zcta_munis(geoids):
    path = os.path.join(CENSUS_DIR, "zcta_cousub.txt")
    by_muni = defaultdict(list)
    with open(path, encoding="utf-8-sig") as f:
        for r in csv.DictReader(f, delimiter="|"):
            g = "0600000US" + r["GEOID_COUSUB_20"]
            if g not in geoids:
                continue
            z = r["GEOID_ZCTA5_20"].strip()
            if not z:
                continue
            area = to_num(r["AREALAND_PART"]) or 0
            by_muni[g].append((z, area))
    for g in by_muni:
        by_muni[g].sort(key=lambda x: -x[1])
    return by_muni


def weighted(values, weights):
    num = sum(v * w for v, w in zip(values, weights) if v is not None)
    den = sum(w for v, w in zip(values, weights) if v is not None)
    return num / den if den else None


def load_coords():
    import zipfile
    coords = {}
    zpath = os.path.join(CENSUS_DIR, "gaz_cousubs.zip")
    if not os.path.exists(zpath):
        return coords
    with zipfile.ZipFile(zpath) as z:
        with z.open("2024_Gaz_cousubs_national.txt") as f:
            for line in f.read().decode("latin-1").splitlines():
                parts = [p.strip() for p in line.split("\t")]
                if len(parts) < 11 or parts[0] != "NJ":
                    continue
                geoid = parts[1]
                if len(geoid) == 10:
                    try:
                        coords[geoid] = (float(parts[9]), float(parts[10]))
                    except ValueError:
                        pass
    return coords


def main():
    os.makedirs(DATA, exist_ok=True)
    wiki = parse_wiki_list()
    counties, mcds = parse_geos()
    tables = parse_tables(set(mcds.keys()))
    coords = load_coords()
    city_map, county_map, zip_map = load_zillow()
    zcta_by_muni = load_zcta_munis(set(mcds.keys()))

    # county lookup
    county_by_fips = counties
    county_by_norm = {norm(c["name"]): c for c in counties.values()}

    # match wiki rows (name + county + municipal type first, then fuzzy fallbacks)
    wiki_by_nct = {}
    wiki_by_nc = defaultdict(list)
    wiki_by_n = defaultdict(list)
    for w in wiki:
        wt = (w.get("wikiType") or "").strip().lower()
        k = (w["norm"], norm(w["county"]), wt)
        wiki_by_nct[k] = w
        wiki_by_nc[(w["norm"], norm(w["county"]))].append(w)
        wiki_by_n[w["norm"]].append(w)

    out = []
    unmatched_wiki = []
    for geoid, m in mcds.items():
        cnty = county_by_norm.get(norm(m["county"]))
        if not cnty:
            print("No county for", m["censusFullName"])
            continue
        wiki_norm = norm(m["censusName"])
        if wiki_norm in ("city of orange", "of orange"):
            wiki_norm = "orange"
        ctype_l = m["censusType"].lower()
        w = wiki_by_nct.get((wiki_norm, norm(m["county"]), ctype_l))
        if not w:
            cands = wiki_by_nc.get((wiki_norm, norm(m["county"])), [])
            if len(cands) == 1:
                w = cands[0]
            else:
                cands = wiki_by_n.get(wiki_norm, [])
                if len(cands) == 1:
                    w = cands[0]
                else:
                    unmatched_wiki.append((m["censusFullName"], len(cands)))
        t = tables[geoid]
        pop = int(t["population"]["001"]) if t["population"].get("001") else None
        hu = int(t["housing_units"]["001"]) if t["housing_units"].get("001") else None
        occ_total = t["tenure"].get("001") or t["occupancy"].get("002")
        owners = t["tenure"].get("002")
        renters = t["tenure"].get("003")
        occ_units = t["occupancy"].get("002")
        vacant_units = t["occupancy"].get("003")
        uis = t["units_in_structure"]
        uis_total = uis.get("001")
        detached = uis.get("002")
        attached = uis.get("003")
        small_mf = (uis.get("004") or 0) + (uis.get("005") or 0) if uis_total else None
        mid_mf = (uis.get("006") or 0) + (uis.get("007") or 0) if uis_total else None
        large_mf = (uis.get("008") or 0) if uis_total else None
        mobile = uis.get("009")
        # B25024 categories: 001 total, 002 1 detached, 003 1 attached, 004 2 apt, 005 3-4, 006 5-9, 007 10-19, 008 20+, 009 mobile, 010 boat/rv, 011 sum
        mf_total = sum(x for x in [uis.get("004"), uis.get("005"), uis.get("006"), uis.get("007"), uis.get("008")] if x is not None) if uis_total else None
        edu = t["education"]
        edu_total = edu.get("001")
        ba_plus = sum(edu.get(x) or 0 for x in ["022", "023", "024", "025"]) if edu_total else None

        city_match = None
        cands = city_map.get(norm(m["censusName"]), [])
        for r, e in cands:
            if norm(r.get("CountyName", "").replace(" County", "")) == norm(m["county"]) and e["value"]:
                city_match = e
                break
        if not city_match and len(cands) == 1 and cands[0][1]["value"]:
            city_match = cands[0][1]

        zctas = zcta_by_muni.get(geoid, [])
        zips = [z for z, a in zctas]
        zip_vals = []
        zip_weights = []
        for z, a in zctas:
            if z in zip_map:
                zip_vals.append(zip_map[z]["value"])
                zip_weights.append(a or 1)
        zip_zhvi = weighted(zip_vals, zip_weights) if zip_vals else None
        county_zhvi = county_map.get(norm(m["county"]), {})

        if city_match:
            zhvi = city_match
            zhvi_source = "city"
        elif zip_zhvi:
            # approximate 1y change from ZIPs that have values
            c1 = [zip_map[z]["change1y"] for z, a in zctas if z in zip_map and zip_map[z]["change1y"] is not None]
            c5 = [zip_map[z]["change5y"] for z, a in zctas if z in zip_map and zip_map[z]["change5y"] is not None]
            zhvi = {
                "value": round(zip_zhvi),
                "change1y": round(sum(c1) / len(c1), 1) if c1 else county_zhvi.get("change1y"),
                "change5y": round(sum(c5) / len(c5), 1) if c5 else county_zhvi.get("change5y"),
                "regionId": None,
                "regionName": "ZIP average",
                "asOf": "2026-11-30",
            }
            zhvi_source = "zip"
        else:
            zhvi = dict(county_zhvi) if county_zhvi else {"value": None, "change1y": None, "change5y": None}
            zhvi_source = "county"

        median_taxes = money(t["median_taxes"].get("001")) if t.get("median_taxes") else None
        median_value = money(t["median_home_value"].get("001")) if t.get("median_home_value") else None
        effective_tax_rate = round(100 * median_taxes / median_value, 2) if median_taxes and median_value else None

        rec = {
            "geoid": geoid,
            "slug": slugify(m["censusName"]) + "-nj",
            "name": m["censusName"],
            "displayName": w["wikiDisplay"] if w else f"{m['censusName']} {m['censusType'].title()}",
            "plainName": m["censusName"],
            "type": (w["wikiType"] if w and w.get("wikiType") in ("City", "Township", "Borough", "Town", "Village") else m["censusType"].title()),
            "county": m["county"],
            "countySlug": cnty["slug"],
            "countyFips": m["countyFips"],
            "censusFullName": m["censusFullName"],
            "wikiTitle": w["wikiTitle"] if w else None,
            "wikiDisplay": w["wikiDisplay"] if w else None,
            "incorporatedYear": w["incorporatedYear"] if w else None,
            "government": w["government"] if w else None,
            "landAreaSqMi": w["landAreaSqMi"] if w else None,
            "density2020": w["density2020"] if w else None,
            "pop2020": (w["pop2020"] if w and w["pop2020"] else (pop if pop else None)),
            "pop2010": w["pop2010"] if w else None,
            "population": pop,
            "housingUnits": hu,
            "occupiedUnits": int(occ_units) if occ_units else None,
            "vacantUnits": int(vacant_units) if vacant_units else None,
            "ownerOccupiedPct": pct(owners, occ_total),
            "renterOccupiedPct": pct(renters, occ_total),
            "vacancyPct": pct(vacant_units, hu),
            "medianHomeValueAcs": median_value,
            "medianHouseholdIncome": money(t["median_income"].get("001")) if t.get("median_income") else None,
            "medianRealEstateTaxes": median_taxes,
            "effectiveTaxRatePct": effective_tax_rate,
            "medianGrossRent": money(t["median_rent"].get("001")) if t.get("median_rent") else None,
            "medianYearBuilt": money(t["median_year_built"].get("001")) if t.get("median_year_built") else None,
            "medianAge": round(t["median_age"].get("001"), 1) if t.get("median_age") and t["median_age"].get("001") else None,
            "avgHouseholdSize": round(t["household_size"].get("001"), 2) if t.get("household_size") and t["household_size"].get("001") else None,
            "detachedSharePct": pct(detached, uis_total),
            "attachedSharePct": pct(attached, uis_total),
            "smallMultifamilySharePct": pct(small_mf, uis_total),
            "midMultifamilySharePct": pct(mid_mf, uis_total),
            "largeMultifamilySharePct": pct(large_mf, uis_total),
            "multifamilySharePct": pct(mf_total, uis_total),
            "mobileHomeSharePct": pct(mobile, uis_total),
            "bachelorsPlusPct": pct(ba_plus, edu_total),
            "noVehicleHouseholdPct": pct(t["vehicles"].get("002"), t["vehicles"].get("001")) if t.get("vehicles") else None,
            "zipCodes": zips[:6],
            "primaryZip": zips[0] if zips else None,
            "zipZhvi": round(zip_zhvi) if zip_zhvi else None,
            "zhvi": zhvi.get("value"),
            "zhviSource": zhvi_source,
            "zhviRegionName": zhvi.get("regionName"),
            "zhviChange1yPct": zhvi.get("change1y"),
            "zhviChange5yPct": zhvi.get("change5y"),
            "zhviAsOf": zhvi.get("asOf"),
            "zhviRegionId": zhvi.get("regionId"),
            "countyZhvi": county_zhvi.get("value"),
            "countyZhviChange1yPct": county_zhvi.get("change1y"),
            "stateZhvi": None,
            "lat": coords.get("34" + m["fips"], (None, None))[0],
            "lon": coords.get("34" + m["fips"], (None, None))[1],
            "sources": {
                "demographics": "U.S. Census Bureau, 2020-2024 ACS 5-Year Estimates",
                "homeValues": "Zillow Home Value Index (ZHVI), Nov 2026" if zhvi_source in ("city", "zip") else "Zillow county ZHVI fallback, Nov 2026",
            },
        }
        # Clean displayName: use wikiDisplay if available; for townships keep "X Township" etc.
        if w:
            rec["displayName"] = w["wikiDisplay"]
        out.append(rec)

    out.sort(key=lambda r: (r["county"], r["plainName"]))

    # SEO-friendly, collision-free municipality slugs.
    def base_slug(r):
        s = slugify(r["plainName"])
        t = r["type"].lower()
        if r["type"] in ("Township", "Village") and not s.endswith("-" + t):
            s += "-" + t
        return s
    from collections import Counter as _Counter
    counts = _Counter(base_slug(r) for r in out)
    used = set()
    for r in out:
        b = base_slug(r)
        r["slug"] = f"{b}-{slugify(r['county'])}-nj" if counts[b] > 1 else f"{b}-nj"
        if r["slug"] in used:
            r["slug"] = f"{b}-{slugify(r['county'])}-{r['geoid'][-5:]}-nj"
        used.add(r["slug"])

    if unmatched_wiki:
        print("Unmatched wiki rows:", unmatched_wiki[:20])

    # State ZHVI
    state_zhvi = None
    for r in csv.DictReader(open(os.path.join(CENSUS_DIR, "zhvi_city.csv"), encoding="utf-8-sig")):
        pass

    # County aggregates
    cty_out = []
    by_county = defaultdict(list)
    for r in out:
        by_county[r["county"]].append(r)
    for fips, c in sorted(counties.items(), key=lambda kv: kv[1]["name"]):
        ms = by_county.get(c["name"], [])
        if not ms:
            continue
        def wavg(field, weight="population"):
            vals = [m.get(field) for m in ms]
            ws = [m.get(weight) or 1 for m in ms]
            v = weighted(vals, ws)
            return round(v, 1) if v is not None else None
        total_pop = sum(m["population"] or 0 for m in ms)
        total_hu = sum(m["housingUnits"] or 0 for m in ms)
        total_occ = sum(m["occupiedUnits"] or 0 for m in ms)
        owners = sum(round((m["ownerOccupiedPct"] or 0) / 100 * (m["occupiedUnits"] or 0)) for m in ms)
        zh = county_map.get(norm(c["name"]), {})
        cty_out.append({
            "fips": fips,
            "name": c["name"],
            "slug": c["slug"],
            "displayName": f"{c['name']} County",
            "municipalityCount": len(ms),
            "population": total_pop,
            "housingUnits": total_hu,
            "ownerOccupiedPct": round(100 * owners / total_occ, 1) if total_occ else None,
            "medianHomeValueAcs": round(weighted([m["medianHomeValueAcs"] for m in ms], [m["population"] or 1 for m in ms])) if any(m["medianHomeValueAcs"] for m in ms) else None,
            "medianHouseholdIncome": round(weighted([m["medianHouseholdIncome"] for m in ms], [m["population"] or 1 for m in ms])) if any(m["medianHouseholdIncome"] for m in ms) else None,
            "medianRealEstateTaxes": round(weighted([m["medianRealEstateTaxes"] for m in ms], [m["occupiedUnits"] or 1 for m in ms])) if any(m["medianRealEstateTaxes"] for m in ms) else None,
            "medianYearBuilt": round(weighted([m["medianYearBuilt"] for m in ms], [m["housingUnits"] or 1 for m in ms])) if any(m["medianYearBuilt"] for m in ms) else None,
            "medianGrossRent": round(weighted([m["medianGrossRent"] for m in ms], [m["housingUnits"] or 1 for m in ms])) if any(m["medianGrossRent"] for m in ms) else None,
            "detachedSharePct": wavg("detachedSharePct", "housingUnits"),
            "multifamilySharePct": wavg("multifamilySharePct", "housingUnits"),
            "bachelorsPlusPct": wavg("bachelorsPlusPct"),
            "zhvi": zh.get("value"),
            "zhviChange1yPct": zh.get("change1y"),
            "zhviChange5yPct": zh.get("change5y"),
            "municipalities": [m["slug"] for m in sorted(ms, key=lambda x: -(x["population"] or 0))],
        })
    cty_out.sort(key=lambda c: c["name"])

    # municipality without wiki
    missing = [m["censusFullName"] for m in mcds.values() if m["censusFullName"] and not any(r["censusFullName"] == m["censusFullName"] for r in [])]
    json.dump(out, open(os.path.join(DATA, "municipalities.json"), "w"), indent=1)
    json.dump(cty_out, open(os.path.join(DATA, "counties.json"), "w"), indent=1)
    print(f"municipalities: {len(out)}; counties: {len(cty_out)}")
    print("zhvi sources:", {s: sum(1 for r in out if r['zhviSource'] == s) for s in ('city', 'zip', 'county')})
    print("wiki matched:", sum(1 for r in out if r['wikiTitle']), "/", len(out))
    print("sample:", json.dumps(out[[r['slug'] for r in out].index('beverly-nj')], indent=1)[:2500])


if __name__ == "__main__":
    main()
