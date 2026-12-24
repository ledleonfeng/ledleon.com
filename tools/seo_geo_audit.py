#!/usr/bin/env python3
"""SEO and GEO audit over the built site.

The other gates answer narrower questions: qa.py checks that every internal link
resolves and that the sitemap matches the page set, audit_i18n.py checks that the
dictionaries are complete, site_audit.py measures titles and descriptions. None of
them reads the head of every page as a crawler would.

This one does, and it adds the signals that answer engines use: JSON-LD types per
page family, canonical/hreflang reciprocity, whether an indexable page is reachable
from the sitemap, and whether a page carries anything citable at all.

    python tools/seo_geo_audit.py                 # summary + JSON report
    python tools/seo_geo_audit.py --json out.json # custom report path
    python tools/seo_geo_audit.py --quiet         # exit code only

Exit code is 1 when a hard check fails (broken canonical, dead hreflang target,
invalid JSON-LD, sitemap mismatch, missing title/description). Warnings — length,
duplicate metadata, missing alt text, thin schema — are reported but do not fail.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SITE = "https://ledleon.com"

LANGS = [
    "en", "es", "pt", "fr", "de", "ru", "ar", "it", "ja", "ko",
    "vi", "th", "pl", "nl", "tr", "cs", "id", "hi", "ms", "ro",
    "he", "el", "zh", "zh-TW",
]
RTL = {"ar", "he"}

# A path segment is a directory name; the attribute is a BCP 47 tag. Simplified and
# traditional Chinese are written as zh-Hans / zh-Hant in both `<html lang>` and
# hreflang, so the two have to be compared through this map rather than as strings.
HTML_LANG = {"zh": "zh-Hans", "zh-TW": "zh-Hant"}
HREFLANG = {"zh": "zh-Hans", "zh-TW": "zh-Hant"}
ARTICLE_TYPES = {"Article", "TechArticle", "NewsArticle", "BlogPosting", "ScholarlyArticle"}

TAG_RE = re.compile(r"<[^>]+>")
TITLE_RE = re.compile(r"<title[^>]*>(.*?)</title>", re.S | re.I)
# Attribute values are captured with a backreference to the opening quote. A description
# may itself contain an apostrophe ("L'Inmetro 231/2026 …") or an inch mark, and a plain
# [^"'] class would stop at that character and report a one-letter description.
_DQ = r"(?P<q>[\"'])"
DESC_RE = re.compile(
    r"<meta[^>]+name=" + _DQ + r"description(?P=q)[^>]*content=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)",
    re.S | re.I,
)
DESC_RE_ALT = re.compile(
    r"<meta[^>]+content=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)[^>]*name=" + _DQ + r"description(?P=q)",
    re.S | re.I,
)
CANON_RE = re.compile(
    r"<link[^>]+rel=" + _DQ + r"canonical(?P=q)[^>]*href=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)",
    re.S | re.I,
)
ALT_RE = re.compile(
    r"<link[^>]+hreflang=(?P<q>[\"'])(?P<h>.*?)(?P=q)[^>]*href=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)",
    re.S | re.I,
)
ALT_RE_ALT = re.compile(
    r"<link[^>]+href=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)[^>]*hreflang=(?P<q>[\"'])(?P<h>.*?)(?P=q)",
    re.S | re.I,
)
ROBOTS_RE = re.compile(
    r"<meta[^>]+name=" + _DQ + r"robots(?P=q)[^>]*content=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)",
    re.S | re.I,
)
HTML_RE = re.compile(r"<html\b([^>]*)>", re.I)
LANG_ATTR_RE = re.compile(r'lang=["\']([^"\']*)["\']', re.I)
DIR_ATTR_RE = re.compile(r'dir=["\']([^"\']*)["\']', re.I)
LD_RE = re.compile(
    r'<script[^>]+type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', re.S | re.I
)
H1_RE = re.compile(r"<h1\b[^>]*>(.*?)</h1>", re.S | re.I)
OG_RE = re.compile(
    r"<meta[^>]+property=(?P<q>[\"'])og:(?P<key>[^\"']+)(?P=q)[^>]*content=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)",
    re.S | re.I,
)
TW_RE = re.compile(
    r"<meta[^>]+name=(?P<q>[\"'])twitter:(?P<key>[^\"']+)(?P=q)[^>]*content=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)",
    re.S | re.I,
)
IMG_RE = re.compile(r"<img\b[^>]*>", re.I)
ALT_ATTR_RE = re.compile(r'\balt=("([^"]*)"|\'([^\']*)\')', re.I)
SRC_ATTR_RE = re.compile(r'\bsrc=("([^"]*)"|\'([^\']*)\')', re.I)
MAIN_RE = re.compile(r"<main\b[^>]*>(.*?)</main>", re.S | re.I)


def width(text: str) -> int:
    """Approximate search-result width: wide glyphs (CJK, Hangul, emoji) count double."""
    units = 0
    for ch in text:
        cp = ord(ch)
        wide = (
            0x1100 <= cp <= 0x115F
            or 0x2E80 <= cp <= 0xA4CF
            or 0xAC00 <= cp <= 0xD7A3
            or 0xF900 <= cp <= 0xFAFF
            or 0xFE30 <= cp <= 0xFE6F
            or 0xFF00 <= cp <= 0xFF60
            or 0xFFE0 <= cp <= 0xFFE6
            or 0x1F300 <= cp <= 0x1FAFF
        )
        units += 2 if wide else 1
    return units


def plain(text: str) -> str:
    return re.sub(r"\s+", " ", TAG_RE.sub(" ", text)).strip()


def family_of(path: str) -> str:
    parts = [p for p in path.strip("/").split("/") if p]
    if parts and parts[0] in LANGS:
        parts = parts[1:]
    if not parts:
        return "home"
    head = parts[0]
    if head == "products":
        return "product" if len(parts) >= 3 else "series" if len(parts) == 2 else "products-hub"
    if head == "resources":
        return "question-index" if len(parts) >= 2 and parts[1] == "questions" and len(parts) == 2 else (
            "note" if len(parts) >= 2 else "resources-hub"
        )
    if head == "markets":
        return "market" if len(parts) == 2 else "markets-hub"
    if head == "applications":
        return "application" if len(parts) == 2 else "applications-hub"
    if head == "tools":
        return "tool" if len(parts) == 2 else "tools-hub"
    if head in {"privacy", "terms"}:
        return "legal"
    if head == "search":
        return "search"
    if head in {"glossary", "certifications", "how-to-buy"}:
        return head
    return "other"


def read_sitemap_urls(dist: Path) -> tuple[set[str], list[str]]:
    """Collect URLs from the sitemap index and its shards (astro emits one index)."""
    urls: set[str] = set()
    files: list[str] = []
    if not dist.exists():
        return urls, files
    for path in sorted(dist.glob("sitemap*.xml")):
        files.append(path.name)
        text = path.read_text(encoding="utf-8", errors="replace")
        for loc in re.findall(r"<loc>\s*(.*?)\s*</loc>", text):
            loc = loc.replace("&amp;", "&")
            if loc.endswith(".xml") and "sitemap" in loc:
                continue
            urls.add(loc)
    return urls, files


def audit(dist: Path = DIST) -> dict:
    if not dist.exists():
        print("dist/ is missing — run npm run build first.", file=sys.stderr)
        sys.exit(2)

    pages: dict[str, dict] = {}
    errors: dict[str, list[str]] = defaultdict(list)
    warnings: dict[str, list[str]] = defaultdict(list)

    for html in sorted(dist.rglob("index.html")):
        rel = html.relative_to(dist)
        path = "/" + rel.parent.as_posix().strip("/")
        path = "/" if path == "/." else path
        if not path.endswith("/"):
            path += "/"
        url = SITE + ("" if path == "/" else path)
        text = html.read_text(encoding="utf-8", errors="replace")
        head = text.split("</head>", 1)[0] if "</head>" in text else text[:20000]

        title_m = TITLE_RE.search(head)
        title = plain(title_m.group(1)) if title_m else ""
        desc_m = DESC_RE.search(head) or DESC_RE_ALT.search(head)
        desc = plain(desc_m.group("v")) if desc_m else ""
        canon_m = CANON_RE.search(head)
        canon = (canon_m.group("v") if canon_m else "").strip()
        robots_m = ROBOTS_RE.search(head)
        robots = (robots_m.group("v") if robots_m else "").strip().lower()
        noindex = "noindex" in robots

        alts: list[tuple[str, str]] = []
        for m in ALT_RE.finditer(head):
            alts.append((m.group("h").strip(), m.group("v").strip().replace("&amp;", "&")))
        if not alts:
            for m in ALT_RE_ALT.finditer(head):
                alts.append((m.group("h").strip(), m.group("v").strip().replace("&amp;", "&")))

        html_m = HTML_RE.search(text)
        attrs = html_m.group(1) if html_m else ""
        lang_m = LANG_ATTR_RE.search(attrs)
        dir_m = DIR_ATTR_RE.search(attrs)
        lang = lang_m.group(1) if lang_m else ""
        direction = dir_m.group(1) if dir_m else ""

        h1s = [plain(m.group(1)) for m in H1_RE.finditer(text)]
        og = {"og:" + m.group("key"): plain(m.group("v")) for m in OG_RE.finditer(head)}
        tw = {"twitter:" + m.group("key"): plain(m.group("v")) for m in TW_RE.finditer(head)}

        schemas: list[dict] = []
        bad_ld: list[str] = []
        for raw in LD_RE.findall(text):
            raw = raw.strip()
            if not raw:
                continue
            try:
                data = json.loads(raw)
            except json.JSONDecodeError:
                bad_ld.append(raw[:80])
                continue
            if isinstance(data, dict) and "@graph" in data:
                schemas.extend([g for g in data["@graph"] if isinstance(g, dict)])
            elif isinstance(data, list):
                schemas.extend([s for s in data if isinstance(s, dict)])
            else:
                schemas.append(data)
        types = {s.get("@type") for s in schemas if isinstance(s.get("@type"), str)}

        main_m = MAIN_RE.search(text)
        main_html = main_m.group(1) if main_m else text
        words = len(plain(main_html).split())
        imgs = IMG_RE.findall(text)
        no_alt = 0
        for tag in imgs:
            alt = ALT_ATTR_RE.search(tag)
            src = SRC_ATTR_RE.search(tag)
            alt_v = (alt.group(2) if alt.group(2) is not None else alt.group(3)) if alt else ""
            alt_v = alt_v or ""
            if not alt_v.strip():
                src_v = (src.group(2) if src.group(2) is not None else src.group(3)) if src else ""
                src_v = src_v or ""
                if src_v.startswith("data:"):
                    continue
                no_alt += 1

        pages[url] = {
            "path": path,
            "lang": lang,
            "dir": direction,
            "family": family_of(path),
            "title": title,
            "desc": desc,
            "canonical": canon,
            "robots": robots,
            "noindex": noindex,
            "alts": alts,
            "h1": h1s,
            "og": og,
            "tw": tw,
            "schema": sorted(t for t in types if t),
            "bad_ld": bad_ld,
            "words": words,
            "img_no_alt": no_alt,
        }

    sitemap_urls, sitemap_files = read_sitemap_urls(dist)
    # "/" and "" are the same page: compare URLs without the trailing slash so the root
    # does not read as a missing alternate.
    built_keys = {u.rstrip("/") for u in pages}
    sitemap_keys = {u.rstrip("/") for u in sitemap_urls}

    # ---- per page checks -------------------------------------------------
    for url, p in pages.items():
        if not p["title"]:
            errors["title-missing"].append(url)
        elif width(p["title"]) > 65:
            warnings["title-long"].append(f"{url} :: {width(p['title'])} :: {p['title'][:70]}")
        if not p["desc"]:
            errors["desc-missing"].append(url)
        elif not (70 <= width(p["desc"]) <= 165):
            warnings["desc-length"].append(f"{url} :: {width(p['desc'])}")

        if not p["canonical"]:
            errors["canonical-missing"].append(url)
        else:
            path_norm = p["canonical"].rstrip("/") or "https://ledleon.com"
            if path_norm != url.rstrip("/"):
                errors["canonical-mismatch"].append(f"{url} -> {p['canonical']}")
            if not p["canonical"].startswith("https://ledleon.com/"):
                errors["canonical-host"].append(f"{url} -> {p['canonical']}")

        if p["noindex"]:
            if url.rstrip("/") in sitemap_keys:
                errors["noindex-in-sitemap"].append(url)
        else:
            if url.rstrip("/") not in sitemap_keys:
                errors["indexable-not-in-sitemap"].append(url)

        path_parts = [x for x in p["path"].strip("/").split("/") if x]
        expect_lang = path_parts[0] if path_parts and path_parts[0] in LANGS else "en"
        expect_html = HTML_LANG.get(expect_lang, expect_lang)
        expect_hreflang = HREFLANG.get(expect_lang, expect_lang)
        if p["lang"] and p["lang"].lower() != expect_html.lower():
            errors["html-lang-mismatch"].append(f"{url} :: html lang={p['lang']} path={expect_lang}")
        expect_dir = "rtl" if expect_lang in RTL else "ltr"
        if p["dir"] and p["dir"].lower() != expect_dir:
            errors["html-dir-mismatch"].append(f"{url} :: dir={p['dir']}")

        if len(p["h1"]) != 1:
            warnings["h1-count"].append(f"{url} :: {len(p['h1'])}")
        if p["h1"] and width(p["h1"][0]) > 90:
            warnings["h1-long"].append(f"{url} :: {width(p['h1'][0])}")

        if p["bad_ld"]:
            errors["jsonld-invalid"].append(f"{url} :: {p['bad_ld'][0]}")
        if p["family"] not in {"search"} and not p["schema"]:
            warnings["schema-missing"].append(url)
        if p["family"] in {"product"} and "Product" not in p["schema"]:
            warnings["schema-product-missing"].append(url)
        if p["family"] in {"note"} and not (ARTICLE_TYPES & set(p["schema"])):
            warnings["schema-article-missing"].append(url)
        if p["family"] in {"market", "application"} and "FAQPage" not in p["schema"]:
            warnings["schema-faq-missing"].append(url)

        if p["img_no_alt"]:
            warnings["img-alt-missing"].append(f"{url} :: {p['img_no_alt']}")
        if not p["og"].get("og:title"):
            warnings["og-title-missing"].append(url)
        if not p["og"].get("og:description"):
            warnings["og-desc-missing"].append(url)
        image = p["og"].get("og:image", "")
        if not image:
            warnings["og-image-missing"].append(url)
        elif not image.startswith("https://"):
            errors["og-image-relative"].append(f"{url} :: {image}")
        if not p["tw"].get("twitter:card"):
            warnings["twitter-card-missing"].append(url)

        # hreflang cluster
        if not p["noindex"]:
            langs = [h for h, _ in p["alts"]]
            if not p["alts"]:
                warnings["hreflang-missing"].append(url)
            else:
                if "x-default" not in langs:
                    warnings["hreflang-xdefault-missing"].append(url)
                if expect_hreflang not in langs:
                    errors["hreflang-self-missing"].append(url)
                dups = [k for k, v in Counter(langs).items() if v > 1]
                if dups:
                    errors["hreflang-duplicate"].append(f"{url} :: {dups}")
                for hreflang, href in p["alts"]:
                    if not href.startswith("https://ledleon.com/"):
                        errors["hreflang-host"].append(f"{url} :: {hreflang} -> {href}")
                    elif href.rstrip("/") not in built_keys:
                        errors["hreflang-dead-target"].append(f"{url} :: {hreflang} -> {href}")
        if p["words"] < 250 and not p["noindex"] and p["family"] not in {"legal", "search"}:
            warnings["thin-content"].append(f"{url} :: {p['words']} words")

    # ---- cross page checks ----------------------------------------------
    titles = defaultdict(list)
    descs = defaultdict(list)
    canons = defaultdict(list)
    for url, p in pages.items():
        if p["noindex"]:
            continue
        if p["title"]:
            titles[p["title"]].append(url)
        if p["desc"]:
            descs[p["desc"]].append(url)
        if p["canonical"]:
            canons[p["canonical"]].append(url)
    for title, urls in titles.items():
        if len(urls) > 1:
            warnings["title-duplicate"].append(f"{len(urls)}× :: {title[:60]} :: {urls[0]}")
    for desc, urls in descs.items():
        if len(urls) > 1:
            warnings["desc-duplicate"].append(f"{len(urls)}× :: {desc[:60]} :: {urls[0]}")
    for canon, urls in canons.items():
        if len(urls) > 1:
            errors["canonical-shared"].append(f"{canon} :: {len(urls)} pages")

    built = {u.rstrip("/") for u in pages}
    for loc in sitemap_urls:
        if loc.rstrip("/") not in built:
            errors["sitemap-dead-url"].append(loc)

    # ---- site level ------------------------------------------------------
    llms = dist / "llms.txt"
    if not llms.exists():
        errors["llms-txt-missing"].append("dist/llms.txt")
    robots = dist / "robots.txt"
    if not robots.exists():
        errors["robots-missing"].append("dist/robots.txt")
    else:
        rb = robots.read_text(encoding="utf-8", errors="replace")
        for bot in ["GPTBot", "OAI-SearchBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]:
            if bot not in rb:
                warnings["robots-ai-bot-missing"].append(bot)
        if "Sitemap:" not in rb:
            errors["robots-sitemap-missing"].append("robots.txt")
    if not sitemap_urls:
        errors["sitemap-empty"].append("dist/sitemap*.xml")

    fam = Counter(p["family"] for p in pages.values())
    schema_by_family = defaultdict(Counter)
    for p in pages.values():
        for t in p["schema"]:
            schema_by_family[p["family"]][t] += 1

    return {
        "pages": len(pages),
        "indexable": sum(1 for p in pages.values() if not p["noindex"]),
        "sitemap_urls": len(sitemap_urls),
        "sitemap_files": sitemap_files,
        "families": dict(fam),
        "schema_by_family": {k: dict(v) for k, v in schema_by_family.items()},
        "errors": {k: v for k, v in sorted(errors.items()) if v},
        "warnings": {k: v for k, v in sorted(warnings.items()) if v},
        "error_count": sum(len(v) for v in errors.values()),
        "warning_count": sum(len(v) for v in warnings.values()),
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--json", default=str(ROOT / "tools" / "reports" / "seo-geo-audit.json"))
    ap.add_argument("--quiet", action="store_true")
    ap.add_argument("--dist", default=str(DIST))
    args = ap.parse_args()

    report = audit(Path(args.dist))
    out = Path(args.json)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")

    if not args.quiet:
        print(f"pages {report['pages']}  indexable {report['indexable']}  sitemap {report['sitemap_urls']}")
        print("families:", ", ".join(f"{k}={v}" for k, v in sorted(report["families"].items())))
        print("\nHARD ERRORS")
        if not report["errors"]:
            print("  none")
        for kind, rows in report["errors"].items():
            print(f"[{kind}] {len(rows)}")
            for row in rows[:6]:
                print("   ", row)
            if len(rows) > 6:
                print(f"    ... {len(rows) - 6} more")
        print("\nWARNINGS")
        for kind, rows in report["warnings"].items():
            print(f"[{kind}] {len(rows)}  e.g. {rows[0][:110] if rows else ''}")
        print(f"\nreport -> {out}")
        print(f"ERRORS {report['error_count']}  WARNINGS {report['warning_count']}")
        print("SEO/GEO AUDIT", "PASS" if report["error_count"] == 0 else "FAIL")

    return 0 if report["error_count"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
