#!/usr/bin/env python3
"""Fetch Wikipedia intro extracts for every NJ municipality (for local context)."""
import json
import os
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
OUT = os.path.join(DATA, "wiki_intros.json")

m = json.load(open(os.path.join(DATA, "municipalities.json")))
titles = [x["wikiTitle"] for x in m if x.get("wikiTitle")]
result = {}
if os.path.exists(OUT):
    result = json.load(open(OUT))

todo = [t for t in titles if t not in result]
print("titles", len(titles), "todo", len(todo))
UA = "JerseyHomeCashBuyerResearch/1.0 (research for jerseyhomecashbuyer.com; contact hello@jerseyhomecashbuyer.com)"
for i in range(0, len(todo), 20):
    batch = todo[i:i + 20]
    params = {
        "action": "query", "prop": "extracts", "explaintext": "1", "exintro": "1",
        "exlimit": "max", "titles": "|".join(batch), "format": "json",
        "formatversion": "2", "redirects": "1",
    }
    url = "https://en.wikipedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(4):
        try:
            d = json.load(urllib.request.urlopen(req, timeout=45))
            break
        except Exception as e:
            print("retry", i, e)
            time.sleep(3 + attempt * 3)
    else:
        continue
    normmap = {}
    for n in d["query"].get("normalized", []):
        normmap[n["to"]] = n["from"]
    redir = {r["to"]: r["from"] for r in d["query"].get("redirects", [])}
    for p in d["query"]["pages"]:
        title = p["title"]
        orig = redir.get(title, title)
        orig = normmap.get(orig, orig)
        result[orig] = p.get("extract", "")
    json.dump(result, open(OUT, "w"), indent=1)
    print(i, len(result), flush=True)
    time.sleep(0.3)
print("done", len(result))
