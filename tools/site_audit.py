"""Whole-site structural audit over the built HTML.

Runs after `astro build` and before a push. Everything here is something a crawler, a screen
reader, or a reader on a phone would trip over: a missing h1, an in-page anchor that points at
nothing, a duplicate id, a control with no accessible name, a title that repeats another page in
the same language, a page nothing links to, or a "translated" page whose body is the English one.

`qa.py` already covers page counts, sitemap membership and cross-page dead links; this file is the
per-page layer on top of it, plus two whole-site checks: reachability, and language leakage by body
text rather than by stray English function words.

Widths are measured in display units (a full-width glyph counts 2, a Latin glyph 1) because a
Japanese title of 40 characters is roughly as wide as an English one of 80.

    python tools\\site_audit.py [--json out.json] [--quiet]
"""
import argparse
import hashlib
import html
import json
import os
import re
import sys
import unicodedata
from collections import Counter, defaultdict

DIST = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'dist')
LANGS = ['en', 'zh', 'zh-TW', 'ar', 'es', 'ru', 'de', 'fr', 'it', 'ja', 'ko', 'pt', 'vi', 'id',
         'th', 'hi', 'tr', 'ms', 'nl', 'pl', 'cs', 'ro', 'he', 'el']
RTL = {'ar', 'he'}
# The <html lang> value a language is published under (a path segment is not always valid BCP-47).
HTML_LANG = {'zh': 'zh-Hans', 'zh-TW': 'zh-Hant'}

RE_TITLE = re.compile(r'<title[^>]*>(.*?)</title>', re.S)
RE_DESC = re.compile(r'<meta\s+name="description"\s+content="([^"]*)"', re.S)
RE_CANON = re.compile(r'<link\s+rel="canonical"\s+href="([^"]*)"')
RE_LANG = re.compile(r'<html[^>]*\slang="([^"]*)"')
RE_DIR = re.compile(r'<html[^>]*\sdir="([^"]*)"')
RE_H1 = re.compile(r'<h1[^>]*>(.*?)</h1>', re.S)
RE_ID = re.compile(r'\sid="([^"]+)"')
RE_HREF = re.compile(r'href="([^"]*)"')
RE_IMG = re.compile(r'<img\b[^>]*>')
RE_LD = re.compile(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', re.S)
RE_BUTTON = re.compile(r'<button\b([^>]*)>(.*?)</button>', re.S)
RE_A = re.compile(r'<a\b([^>]*)>(.*?)</a>', re.S)
RE_NOINDEX = re.compile(r'<meta\s+name="robots"\s+content="[^"]*noindex', re.I)
RE_TAGS = re.compile(r'<[^>]+>')
RE_BODY = re.compile(r'<main\b[^>]*>(.*?)</main>', re.S)
RE_SCRIPT = re.compile(r'<(script|style)\b.*?</\1>', re.S)
RE_WORD = re.compile(r'[0-9a-zA-ZÀ-ÿ\u0400-\u04ff\u0600-\u06ff\u0590-\u05ff\u0e00-\u0e7f\u0900-\u097f]+')

TITLE_MAX = 60      # display units, about what a desktop result shows before the ellipsis
DESC_MAX = 165
DESC_MIN = 70
MIN_LINKS = 3       # an indexable page should point at least this many other pages


def width_units(s: str) -> int:
    """SERP width in display units: East Asian wide glyphs and the em/en dash take two,
    everything else one. The same rule lives in src/lib/seoText.ts, so a title this audit
    accepts is a title the generator produced on purpose rather than cut by Google."""
    total = 0
    for ch in s:
        total += 2 if (unicodedata.east_asian_width(ch) in ('W', 'F') or ch in '—–') else 1
    return total


def text_of(chunk: str) -> str:
    return html.unescape(RE_TAGS.sub(' ', chunk)).strip()


def collapse(s: str) -> str:
    return re.sub(r'\s+', ' ', s).strip()


def lang_of(rel: str) -> str:
    first = rel.split(os.sep)[0]
    return first if first in LANGS else 'en'


def english_twin(rel: str) -> str:
    parts = rel.split(os.sep)
    if parts[0] in LANGS and parts[0] != 'en':
        parts = parts[1:]
        return os.path.join(*parts) if parts else 'index.html'
    return rel


def body_tokens(doc: str) -> Counter:
    """Token counts of the readable body, model codes and figures dropped."""
    m = RE_BODY.search(doc)
    chunk = RE_SCRIPT.sub(' ', m.group(1) if m else doc)
    words = [w.lower() for w in RE_WORD.findall(text_of(chunk)) if len(w) > 2 and not w.isdigit()]
    return Counter(words)


def jaccard(a: Counter, b: Counter) -> float:
    ka, kb = set(a), set(b)
    if not ka or not kb:
        return 0.0
    return len(ka & kb) / len(ka | kb)


def audit_page(path: str, rel: str):
    problems = []
    with open(path, encoding='utf-8', errors='replace') as fh:
        doc = fh.read()
    lang = lang_of(rel)
    is_404 = rel.endswith('404.html')
    want_lang = HTML_LANG.get(lang, lang)

    title = collapse(text_of(RE_TITLE.search(doc).group(1))) if RE_TITLE.search(doc) else ''
    desc_m = RE_DESC.search(doc)
    desc = collapse(html.unescape(desc_m.group(1))) if desc_m else ''
    noindex = bool(RE_NOINDEX.search(doc))

    if not title:
        problems.append(('title-missing', 'no <title>'))
    else:
        w = width_units(title)
        if w > TITLE_MAX:
            problems.append(('title-long', f'{w} units: {title[:58]}'))
        if w < 12:
            problems.append(('title-short', title))

    if not desc:
        problems.append(('desc-missing', ''))
    else:
        w = width_units(desc)
        if w > DESC_MAX:
            problems.append(('desc-long', f'{w} units'))
        elif w < DESC_MIN:
            problems.append(('desc-short', f'{w} units'))

    h1s = [h for h in (text_of(m) for m in RE_H1.findall(doc)) if h]
    if not h1s:
        problems.append(('h1-missing', ''))
    elif len(h1s) > 1:
        problems.append(('h1-many', f'{len(h1s)}: {h1s[0][:40]}'))

    m_lang = RE_LANG.search(doc)
    if not m_lang:
        problems.append(('lang-missing', ''))
    elif m_lang.group(1) != want_lang:
        problems.append(('lang-wrong', f'html lang={m_lang.group(1)} want {want_lang}'))

    m_dir = RE_DIR.search(doc)
    want_dir = 'rtl' if lang in RTL else 'ltr'
    if not m_dir:
        problems.append(('dir-missing', ''))
    elif m_dir.group(1) != want_dir:
        problems.append(('dir-wrong', f'{m_dir.group(1)} want {want_dir}'))

    if not noindex and not is_404 and not RE_CANON.search(doc):
        problems.append(('canonical-missing', ''))

    ids = RE_ID.findall(doc)
    dupes = [i for i, n in Counter(ids).items() if n > 1]
    if dupes:
        problems.append(('id-duplicate', ', '.join(sorted(dupes)[:6])))

    id_set = set(ids)
    for href in RE_HREF.findall(doc):
        if href.startswith('#') and len(href) > 1 and href[1:] not in id_set:
            problems.append(('anchor-dead', href))
            break

    for img in RE_IMG.findall(doc):
        if 'alt=' not in img:
            problems.append(('img-alt-missing', img[:60]))
            break
    for attrs, inner in RE_A.findall(doc):
        if 'aria-label' in attrs:
            continue
        if not text_of(inner) and '<svg' not in inner and '<img' not in inner:
            problems.append(('link-empty', attrs[:70]))
            break
    for attrs, inner in RE_BUTTON.findall(doc):
        if 'aria-label' in attrs:
            continue
        if not text_of(inner) and '<svg' not in inner:
            problems.append(('button-empty', attrs[:70]))
            break

    for block in RE_LD.findall(doc):
        try:
            json.loads(block)
        except Exception:
            problems.append(('ld-broken', block[:60]))
            break

    if lang != 'en' and h1s:
        twin = os.path.join(DIST, english_twin(rel))
        if os.path.exists(twin) and '\\products\\' not in rel:
            with open(twin, encoding='utf-8', errors='replace') as fh:
                tw_doc = fh.read()
            tw_h1 = [text_of(m) for m in RE_H1.findall(tw_doc)]
            if tw_h1 and collapse(tw_h1[0]) == collapse(h1s[0]):
                problems.append(('h1-english-leftover', h1s[0][:60]))

    links = [h for h in RE_HREF.findall(doc) if h.startswith('/') and not h.startswith('//')]
    internal_pages = [h for h in links if not re.search(r'\.(css|js|png|jpg|jpeg|avif|webp|svg|woff2?|txt|xml|json|webmanifest|ico)$', h)]
    if not noindex and not is_404 and len(internal_pages) < MIN_LINKS:
        problems.append(('links-few', f'{len(internal_pages)} internal links'))

    return title, lang, problems, doc


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--json', default='')
    ap.add_argument('--quiet', action='store_true')
    args = ap.parse_args()

    pages = []
    for root, _dirs, files in os.walk(DIST):
        for name in files:
            if name.endswith('.html'):
                full = os.path.join(root, name)
                pages.append((full, os.path.relpath(full, DIST)))
    pages.sort()

    per_kind = defaultdict(list)
    titles = defaultdict(list)
    inbound = Counter()
    bodies = {}
    page_lang = {}

    for full, rel in pages:
        title, lang, problems, doc = audit_page(full, rel)
        page_lang[rel] = lang
        if title:
            titles[(lang, title)].append(rel)
        for kind, detail in problems:
            per_kind[kind].append(f'{rel} :: {detail}')
        bodies[rel] = body_tokens(doc)

        # Which pages does this one link to, as dist-relative html paths?
        for href in RE_HREF.findall(doc):
            if not href.startswith('/') or href.startswith('//'):
                continue
            clean = href.split('#')[0].split('?')[0]
            if not clean or re.search(r'\.(css|js|png|jpe?g|avif|webp|svg|woff2?|txt|xml|json|webmanifest|ico)$', clean):
                continue
            target = clean.strip('/').replace('/', os.sep)
            cand = os.path.join(target, 'index.html') if target else 'index.html'
            if os.path.exists(os.path.join(DIST, cand)):
                inbound[cand] += 1

    for (lang, title), rels in titles.items():
        if len(rels) > 1:
            per_kind['title-duplicate'].append(f'{lang} "{title[:50]}" -> {len(rels)}: {rels[0]}')

    # Reachability: a page nothing links to is invisible to a reader walking the site.
    for _full, rel in pages:
        if rel.endswith('404.html') or rel.startswith('search') or os.sep + 'search' + os.sep in rel:
            continue
        if inbound.get(rel, 0) == 0:
            per_kind['orphan'].append(rel)

    # Language leakage measured on body text: a "translated" page that shares most of its
    # vocabulary with the English original has not been written, it has been copied or left alone.
    for rel, lang in page_lang.items():
        if lang == 'en' or '\\products\\' in rel:
            continue
        twin = english_twin(rel)
        if twin not in bodies:
            continue
        score = jaccard(bodies[rel], bodies[twin])
        if score > 0.62:
            per_kind['body-near-english'].append(f'{rel} :: jaccard {score:.2f}')

    print(f'pages audited: {len(pages)}')
    if not per_kind:
        print('SITE AUDIT PASS')
        return 0
    if not args.quiet:
        for kind in sorted(per_kind, key=lambda k: -len(per_kind[k])):
            rows = per_kind[kind]
            print(f'\n[{kind}] {len(rows)}')
            for row in rows[:8]:
                print('   ', row)
            if len(rows) > 8:
                print(f'    ... {len(rows) - 8} more')

    if args.json:
        with open(args.json, 'w', encoding='utf-8') as fh:
            json.dump({k: v for k, v in per_kind.items()}, fh, ensure_ascii=False, indent=1)
        print(f'\nreport -> {args.json}')
    print(f'\nPROBLEM KINDS {len(per_kind)}, ROWS {sum(len(v) for v in per_kind.values())}')
    return 1


if __name__ == '__main__':
    sys.exit(main())
