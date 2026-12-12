#!/usr/bin/env python
"""Measure how much of one language is really translated, page by page.

Source dictionaries are layered (base nine languages + per-wave overlays + English
fallback), so counting keys lies. The honest question is what a visitor actually
reads, and that is in dist/. For every page of the language this compares each
paragraph, list item and heading with the same node on the English page: an exact
match means the visitor is still reading English there.

Usage (from the repo root, after `npm run build`):
    python tools/i18n-status.py ms
    python tools/i18n-status.py ms --verbose
"""
import io
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")

TAG = re.compile(r"<(p|li|h1|h2|h3|h4|figcaption|blockquote)\b[^>]*>(.*?)</\1>", re.S)
STRIP = re.compile(r"<[^>]+>")
WS = re.compile(r"\s+")
ENTITY = {"&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " "}


def nodes(html):
    out = []
    for _tag, inner in TAG.findall(html):
        text = STRIP.sub(" ", inner)
        for k, v in ENTITY.items():
            text = text.replace(k, v)
        text = WS.sub(" ", text).strip()
        if len(text) > 12 and not text.startswith("Light of Trust"):
            out.append(text)
    return out


def main():
    lang = sys.argv[1] if len(sys.argv) > 1 else "ms"
    verbose = "--verbose" in sys.argv
    base = os.path.join(DIST, lang)
    if not os.path.isdir(base):
        sys.exit("no dist/%s — build first" % lang)

    pages = []
    for root_dir, _dirs, names in os.walk(base):
        if "index.html" in names:
            pages.append(os.path.join(root_dir, "index.html"))
    pages.sort()

    total_nodes = translated = 0
    rows = []
    for page in pages:
        rel = os.path.relpath(page, DIST).replace("\\", "/")
        en_page = os.path.join(DIST, rel[len(lang) + 1:])
        if not os.path.exists(en_page):
            rows.append((rel, None, 0, 0))
            continue
        mine = nodes(io.open(page, encoding="utf-8").read())
        theirs = nodes(io.open(en_page, encoding="utf-8").read())
        same = sum(1 for n in mine if n in theirs)
        ok = len(mine) - same
        rows.append((rel, ok / len(mine) if mine else 1.0, ok, len(mine)))
        total_nodes += len(mine)
        translated += ok

    for rel, cover, ok, count in rows:
        flag = "" if cover is None or cover >= 0.9 else "  <= english"
        if verbose or (cover is not None and cover < 0.9):
            print("%-46s %s %4d/%-4d%s" % (
                rel, "n/a " if cover is None else "%4.0f%%" % (cover * 100), ok, count, flag))

    print("")
    print("%s: %d of %d page blocks translated (%.1f%%), %d pages" % (
        lang, translated, total_nodes,
        100.0 * translated / total_nodes if total_nodes else 0, len(rows)))
    ready = sum(1 for _r, c, _o, _n in rows if c is not None and c >= 0.9)
    print("pages at or above 90%%: %d/%d" % (ready, len(rows)))


if __name__ == "__main__":
    main()
