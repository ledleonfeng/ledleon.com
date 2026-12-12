#!/usr/bin/env python
"""Validate a batch of article JSON and merge it into src/content/data/articles.json.

Usage (from the repo root):
    python tools/merge-article.py path/to/artNN.json

Checks, in this order:
  1. every field present in all nine languages
  2. language leakage (CJK outside zh/ja, Arabic letters outside ar, Cyrillic outside ru)
  3. Arabic numeric ranges rewritten as "من X إلى Y"
  4. `series` values must be one of the ids in src/content/data/series.json -
     an invalid id does not fail the build, it silently empties the "Goes with"
     block, which is why this check lives here.

Kept in the repo: the earlier copy lived in %TEMP% and was wiped by system cleanup.
"""
import io
import json
import os
import re
import sys

LANGS = ["en", "zh", "ar", "es", "ru", "de", "fr", "ja", "ko"]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "src", "content", "data")
ARTICLES = os.path.join(DATA, "articles.json")
SERIES = os.path.join(DATA, "series.json")

if len(sys.argv) < 2:
    sys.exit("usage: python tools/merge-article.py artNN.json")
new = json.load(io.open(sys.argv[1], encoding="utf-8"))
valid_series = {s["id"] for s in json.load(io.open(SERIES, encoding="utf-8"))}

bad = []
for a in new:
    for key in ("title", "standfirst"):
        miss = [l for l in LANGS if l not in a[key]]
        if miss:
            bad.append((a["id"], key, miss))
    for i, s in enumerate(a["sections"]):
        for key in ("h", "p"):
            miss = [l for l in LANGS if l not in s[key]]
            if miss:
                bad.append((a["id"], "s%d.%s" % (i, key), miss))
    for i, r in enumerate(a["ratings"]):
        miss = [l for l in LANGS if l not in r["text"]]
        if miss:
            bad.append((a["id"], "r%d" % i, miss))
    for i, f in enumerate(a["faq"]):
        for key in ("q", "a"):
            miss = [l for l in LANGS if l not in f[key]]
            if miss:
                bad.append((a["id"], "f%d.%s" % (i, key), miss))
    unknown = [s for s in a.get("series", []) if s not in valid_series]
    if unknown:
        bad.append((a["id"], "series", unknown))
print("missing or invalid:", bad)
if bad:
    sys.exit(1)

cjk = re.compile(r"[\u4e00-\u9fff]")
arb = re.compile(r"[\u0600-\u06ff]")
cyr = re.compile(r"[\u0400-\u04ff]")
leaks = []
for a in new:
    def walk(obj, path):
        if isinstance(obj, dict):
            for k, v in obj.items():
                walk(v, path + "." + k)
        elif isinstance(obj, list):
            for i, v in enumerate(obj):
                walk(v, "%s[%d]" % (path, i))
        elif isinstance(obj, str):
            lang = path.rsplit(".", 1)[-1]
            if lang in ("ja", "zh"):
                return
            if cjk.search(obj) or (lang != "ar" and arb.search(obj)) or (lang != "ru" and cyr.search(obj)):
                leaks.append((a["id"], path, obj[:30]))
    walk(a, a["id"])
print("leaks:", leaks)
if leaks:
    sys.exit(1)


def fix_range(t):
    return re.sub(r"(\d[\d.,]*)\s*[\u2013-]\s*(\d[\d.,]*)", r"من \1 إلى \2", t)


for a in new:
    for s in a["sections"]:
        if "ar" in s["p"]:
            s["p"]["ar"] = fix_range(s["p"]["ar"])
    for r in a["ratings"]:
        if "ar" in r["text"]:
            r["text"]["ar"] = fix_range(r["text"]["ar"])
    for f in a["faq"]:
        for k in ("q", "a"):
            if "ar" in f[k]:
                f[k]["ar"] = fix_range(f[k]["ar"])

d = json.load(io.open(ARTICLES, encoding="utf-8"))
ids = {x["id"] for x in d}
d.extend([x for x in new if x["id"] not in ids])
d.sort(key=lambda x: x["order"])
with io.open(ARTICLES, "w", encoding="utf-8", newline="\n") as f:
    json.dump(d, f, ensure_ascii=False, indent=2)
    f.write("\n")
print("total notes:", len(d), "newest:", d[-1]["id"])
