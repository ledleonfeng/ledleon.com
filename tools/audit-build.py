#!/usr/bin/env python
"""Post-build audit: hreflang completeness, broken internal links, sitemap size.

Run from the repo root after `npm run build`:
    python tools/audit-build.py

Kept in the repo rather than a temp folder: the previous copy lived in %TEMP%
and was wiped by system cleanup mid-round, which cost a rebuild of the scripts.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")

if not os.path.isdir(DIST):
    sys.exit("dist/ missing - run npm run build first")

pages = {}
for dirpath, _, files in os.walk(DIST):
    for fn in files:
        if fn in ("index.html", "404.html"):
            full = os.path.join(dirpath, fn)
            rel = "/" + os.path.relpath(full, DIST).replace("\\", "/")
            if rel.endswith("/index.html"):
                rel = rel[: -len("index.html")]
            pages[rel] = full
print("html pages:", len(pages))

# 1. every indexable page carries the full alternate set (9 languages + x-default)
dist_count = {}
thin = []
for rel, full in pages.items():
    if rel.startswith("/pagefind") or rel.startswith("/search"):
        continue
    html = open(full, encoding="utf-8").read()
    n = len(re.findall(r'<link[^>]+rel="alternate"[^>]+hreflang=', html))
    dist_count[n] = dist_count.get(n, 0) + 1
    if 0 < n < 10:
        thin.append((rel, n))
print("alternate distribution:", dist_count)
print("pages under 10 alternates:", len(thin), thin[:5])

# 2. every internal href resolves to a file in dist
targets = set()
for rel, full in pages.items():
    html = open(full, encoding="utf-8").read()
    for m in re.finditer(r'href="(/[^"#?]*)(?:[#?][^"]*)?"', html):
        u = m.group(1)
        if u.startswith(("/_astro", "/fonts", "/pagefind")):
            continue
        if re.search(r"\.(png|jpg|jpeg|svg|ico|webp|avif|xml|txt|js)$", u):
            continue
        targets.add(u)


def exists(u):
    if u in pages:
        return True
    path = os.path.join(DIST, u.strip("/").replace("/", os.sep))
    if os.path.isdir(path) and os.path.exists(os.path.join(path, "index.html")):
        return True
    return os.path.exists(path)


missing = sorted(u for u in targets if not exists(u))
print("unique internal targets:", len(targets), "missing:", len(missing))
for u in missing[:20]:
    print("  MISSING", u)

# 3. sitemap totals
sitemap = os.path.join(DIST, "sitemap-0.xml")
if os.path.exists(sitemap):
    xml = open(sitemap, encoding="utf-8").read()
    print("sitemap urls:", xml.count("<loc>"), "hreflang:", xml.count("hreflang="))

sys.exit(1 if (thin or missing) else 0)
