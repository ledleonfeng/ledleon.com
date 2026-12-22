#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""One gate that catches the whole class of defects found by hand, so they cannot
come back unnoticed.

Run it after a build:

    npm run build
    python tools/qa.py

Exit code 0 means the site is clean; 1 means at least one hard check failed.
The checks are deliberately the ones that have actually broken before:

  * a translated page rendering an English sentence or an English spec value
  * an indexed page that canonicalises elsewhere, or a preview page that slipped
    into the sitemap
  * an alternate pointing at a noindex page (Search Console flags this)
  * two pages in one language sharing a <title>
  * a page without exactly one <h1>, an image without alt, invalid JSON-LD
  * internal links that point at nothing

Usage: python tools/qa.py [--dist dist] [--quiet]
"""

from __future__ import print_function

import argparse
import glob
import io
import json
import os
import re
import sys
from collections import defaultdict

SITE = "https://ledleon.com"

# Directories that are a language, not a section. en lives at the root.
LANGS = [
    "zh", "zh-TW", "ar", "es", "ru", "de", "fr", "it", "ja", "ko", "pt", "vi",
    "id", "th", "hi", "tr", "ms", "pl", "nl", "cs", "ro", "he", "el",
]
# Languages that actually ship. The list used to stop at tr, which silently excused the
# seven waves added afterwards (ms, pl, nl, cs, ro, he, el) from the duplicate-title and
# English-leftover checks — the two defects a new wave is most likely to introduce.
INDEXED = ["zh", "zh-TW", "ar", "es", "ru", "de", "fr", "it", "ja", "ko", "pt",
           "vi", "id", "th", "hi", "tr", "ms", "pl", "nl", "cs", "ro", "he", "el"]

# Free-text series spec values that were once hard-coded in English.
SPEC_PHRASES = [
    "up to 180 lm/W",
    "diffused secondary optics",
    "single colour / RGB / COB",
    "flexible neon: 360° or side-bend",
    "potted / rainproof / box type",
    "160° – 178° and custom profiles",
    "PC optics, UV stabilised",
    "matched to the module housing",
    "per drawing",
    "custom Kelvin on request",
    "per housing",
]

# A line of English prose: seven or more space-separated words, ASCII only, and at
# least one word that the other shipped languages do not borrow. "for", "a", "in"
# are left out on purpose — Portuguese "for", Spanish "a" and "de" would trip them.
PROSE = re.compile(r"\b(the|and|with|your|that|which|instead|this|these|those|does|will)\b", re.I)
ASCII_ONLY = re.compile(r"^[\x00-\x7F\s%°±–—’'\".,:;()/+\-→×]*$")


def read(path):
    return io.open(path, encoding="utf-8").read()


def lang_of(rel):
    """'tr/products/x/index.html' -> 'tr'; 'products/x/index.html' -> 'en'."""
    parts = rel.replace("\\", "/").strip("/").split("/")
    return parts[0] if parts and parts[0] in LANGS else "en"


def url_of(rel, dist):
    """Absolute URL for a built file, in the form canonical/hreflang use."""
    rel = rel.replace("\\", "/")
    if rel.endswith("/index.html"):
        rel = rel[: -len("index.html")]
    if rel == "index.html":
        rel = ""
    rel = rel[:-len("index.html")] if rel.endswith("index.html") else rel
    return SITE + "/" + rel.lstrip("/")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dist", default=os.path.join(os.path.dirname(__file__), "..", "dist"))
    ap.add_argument("--quiet", action="store_true")
    args = ap.parse_args()
    dist = os.path.abspath(args.dist)
    if not os.path.isdir(dist):
        print("no dist/ — run npm run build first")
        return 1

    files = sorted(glob.glob(os.path.join(dist, "**", "index.html"), recursive=True))
    standalone = glob.glob(os.path.join(dist, "*.html"))
    files += [f for f in standalone if os.path.basename(f) != "index.html"]
    pages = {}
    hard, soft = [], []

    for f in files:
        rel = os.path.relpath(f, dist)
        html = read(f)
        head = html.split("</head>", 1)[0]
        body = html.split("<main", 1)[-1] if "<main" in html else html
        noindex = bool(re.search(r'<meta name="robots" content="[^"]*noindex', head))
        canon = re.search(r'<link rel="canonical" href="([^"]+)"', head)
        title = re.search(r"<title>(.*?)</title>", html, re.S)
        alternates = re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', head)
        pages[url_of(rel, dist)] = {
            "rel": rel,
            "lang": lang_of(rel),
            "noindex": noindex,
            "canonical": canon.group(1) if canon else None,
            "title": " ".join(title.group(1).split()) if title else "",
            "alternates": alternates,
            "html": html,
            "body": body,
        }

    indexable = {u: p for u, p in pages.items() if not p["noindex"] and not u.endswith("/404/")}

    # 1 sitemap covers exactly the indexable pages
    sm = os.path.join(dist, "sitemap-0.xml")
    if os.path.exists(sm):
        locs = re.findall(r"<loc>([^<]+)</loc>", read(sm))
        missing = sorted(set(indexable) - set(locs))
        extra = sorted(set(locs) - set(indexable))
        if missing or extra:
            hard.append("sitemap mismatch: %d indexable pages missing, %d extra (e.g. %s)"
                        % (len(missing), len(extra), (missing or extra)[0]))
        if not args.quiet:
            print("sitemap: %d urls, %d indexable pages" % (len(locs), len(indexable)))

    # 2 canonical, h1, alt, JSON-LD, duplicate titles
    titles = defaultdict(list)
    for url, p in sorted(pages.items()):
        rel = p["rel"].replace("\\", "/")
        html = p["html"]
        if not p["noindex"]:
            if p["canonical"] != url:
                hard.append("canonical %s -> %s" % (rel, p["canonical"]))
            if "lang-preview" in html:
                hard.append("preview banner on indexed page %s" % rel)
            if p["lang"] in INDEXED or p["lang"] == "en":
                titles[(p["lang"], p["title"])].append(rel)
        h1 = len(re.findall(r"<h1\b", html))
        if h1 != 1:
            soft.append("h1 count %d on %s" % (h1, rel))
        for img in re.finditer(r"<img\b[^>]*>", html):
            if "alt=" not in img.group(0):
                hard.append("img without alt on %s" % rel)
                break
        for block in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
            try:
                json.loads(block.group(1))
            except Exception as exc:
                hard.append("invalid JSON-LD on %s: %s" % (rel, exc))
                break

    for (lang, title), rels in titles.items():
        if len(rels) > 1:
            hard.append("duplicate title in %s: %s" % (lang, title[:60]))

    # 3 alternates must not point at a noindex page
    for url, p in sorted(indexable.items()):
        for hreflang, href in p["alternates"]:
            target = pages.get(href)
            if target and target["noindex"]:
                hard.append("alternate %s -> noindex %s (from %s)"
                            % (hreflang, href.replace(SITE, ""), p["rel"]))
                break

    # 4 English left on an indexed translated page
    for url, p in sorted(indexable.items()):
        if p["lang"] == "en":
            continue
        text = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", p["body"], flags=re.S)
        text = re.sub(r"<[^>]+>", "\n", text)
        for line in text.split("\n"):
            line = " ".join(line.split())
            if len(line.split()) < 7 or not ASCII_ONLY.match(line) or not PROSE.search(line):
                continue
            if len([w for w in line.split() if w.isalpha()]) < 5:
                continue
            hard.append("English prose on %s: %s" % (p["rel"], line[:80]))
            break
        for phrase in SPEC_PHRASES:
            if phrase in p["body"]:
                hard.append("English spec value on %s: %s" % (p["rel"], phrase))
                break

    # 5 internal links resolve
    targets = set(pages)
    assets = set()
    for root_dir, _dirs, names in os.walk(dist):
        for name in names:
            if name.endswith(".html"):
                continue
            full = os.path.join(root_dir, name)
            assets.add(SITE + "/" + os.path.relpath(full, dist).replace("\\", "/"))
    missing_links = 0
    for url, p in pages.items():
        for href in re.findall(r'href="(/[^"#?]*)"', p["html"]):
            full = SITE + href
            if full in targets or full in assets or full.rstrip("/") + "/" in targets:
                continue
            missing_links += 1
            if missing_links <= 3:
                hard.append("dead internal link on %s: %s" % (p["rel"], href))
    if not args.quiet:
        print("internal links checked on %d pages, missing %d" % (len(pages), missing_links))

    # report
    print("")
    print("pages %d, indexable %d, noindex %d" % (len(pages), len(indexable), len(pages) - len(indexable)))
    if soft and not args.quiet:
        print("soft warnings %d (e.g. %s)" % (len(soft), soft[0]))
    if hard:
        print("HARD FAILURES %d" % len(hard))
        for h in hard[:40]:
            print("  -", h)
        return 1
    print("QA PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
