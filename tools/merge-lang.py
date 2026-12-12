#!/usr/bin/env python
"""Fill one translation language into src/content/data/articles.json.

The nine base languages are written in one go by merge-article.py. The extra
languages (it, pt today, more later) are filled article by article from a small
batch file so a single article can be translated, checked and committed without
touching the other 32.

Usage (from the repo root):
    python tools/merge-lang.py artNN-it.json

Batch shape — keyed by article id, every list in the same order as the article:
{
  "12v-vs-24v": {
    "title": "...",
    "standfirst": "...",
    "sections": [{ "h": "...", "p": "..." }, ...],   # 4 entries, same order
    "ratings":  [{ "text": "..." }, ...],            # same order
    "faq":      [{ "q": "...", "a": "..." }, ...]    # same order
  }
}

Checks: article id exists, list lengths match, no CJK / Cyrillic / Arabic leakage,
no English-only filler standing in for a translation (heuristic: the text must
differ from the English source), and no empty strings.
"""
import io
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARTICLES = os.path.join(ROOT, "src", "content", "data", "articles.json")

if len(sys.argv) < 3:
    sys.exit("usage: python tools/merge-lang.py artNN-it.json it")
batch_path, lang = sys.argv[1], sys.argv[2]

CJK = re.compile(r"[\u4e00-\u9fff]")
CYR = re.compile(r"[\u0400-\u04ff]")
ARB = re.compile(r"[\u0600-\u06ff]")

batch = json.load(io.open(batch_path, encoding="utf-8"))
data = json.load(io.open(ARTICLES, encoding="utf-8"))
by_id = {a["id"]: a for a in data}

problems = []
for aid, tr in batch.items():
    a = by_id.get(aid)
    if a is None:
        problems.append((aid, "unknown id"))
        continue
    for key in ("title", "standfirst"):
        if not tr.get(key, "").strip():
            problems.append((aid, key, "empty"))
        elif CJK.search(tr[key]) or CYR.search(tr[key]) or ARB.search(tr[key]):
            problems.append((aid, key, "wrong script"))
        elif tr[key].strip() == a[key]["en"].strip():
            problems.append((aid, key, "still english"))
    for name, src, dst in (
        ("sections", a["sections"], tr.get("sections", [])),
        ("faq", a["faq"], tr.get("faq", [])),
        ("ratings", a["ratings"], tr.get("ratings", [])),
    ):
        if len(src) != len(dst):
            problems.append((aid, name, "len %d vs %d" % (len(dst), len(src))))
            continue
        for i, (s, d) in enumerate(zip(src, dst)):
            keys = {"sections": ("h", "p"), "faq": ("q", "a"), "ratings": ("text",)}[name]
            for k in keys:
                v = d.get(k, "")
                if not v.strip():
                    problems.append((aid, "%s%d.%s" % (name, i, k), "empty"))
                elif CJK.search(v) or CYR.search(v) or ARB.search(v):
                    problems.append((aid, "%s%d.%s" % (name, i, k), "wrong script"))
                elif v.strip() == s[k]["en"].strip():
                    problems.append((aid, "%s%d.%s" % (name, i, k), "still english"))

print("problems:", problems)
if problems:
    sys.exit(1)

for aid, tr in batch.items():
    a = by_id[aid]
    a["title"][lang] = tr["title"].strip()
    a["standfirst"][lang] = tr["standfirst"].strip()
    for s, d in zip(a["sections"], tr["sections"]):
        s["h"][lang] = d["h"].strip()
        s["p"][lang] = d["p"].strip()
    for r, d in zip(a["ratings"], tr["ratings"]):
        r["text"][lang] = d["text"].strip()
    for f, d in zip(a["faq"], tr["faq"]):
        f["q"][lang] = d["q"].strip()
        f["a"][lang] = d["a"].strip()

with io.open(ARTICLES, "w", encoding="utf-8", newline="\n") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
    f.write("\n")

done = sum(1 for a in data if lang in a["title"])
print("filled %d article(s); %s coverage %d/%d" % (len(batch), lang, done, len(data)))
