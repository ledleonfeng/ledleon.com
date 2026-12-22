#!/usr/bin/env python3
"""Split a URL list into sitemap shards with an index.

Astro emits one sitemap index for the 2.5k core pages and that is fine. The moment the
page count runs into the hundreds of thousands it is not: a single file has a 50,000 URL
and 50 MB ceiling, and every publish rewrites the whole thing. This tool takes either a
plain list of URLs or the built `dist/` tree and writes shards of 45,000, each with its
own lastmod, plus the index that lists them exactly once.

    python tools/sitemap_shards.py --from-dist
    python tools/sitemap_shards.py --urls urls.txt --out dist-r2/sitemaps/v2026-12-22
    python tools/sitemap_shards.py --from-dist --diff dist-r2/sitemaps/previous

`--diff` prints which shards changed against a previous run, so a publish can upload only
those instead of 223 files.
"""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://ledleon.com"
PER_SHARD = 45_000

ROBOTS_RE = re.compile(
    r"<meta[^>]+name=(?P<q>[\"'])robots(?P=q)[^>]*content=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)", re.I
)
CANON_RE = re.compile(
    r"<link[^>]+rel=(?P<q>[\"'])canonical(?P=q)[^>]*href=(?P<q2>[\"'])(?P<v>.*?)(?P=q2)", re.I
)

# Single-pass tag reader. The obvious one-regex-per-attribute form above backtracks
# quadratically on a minified 150 KB line whenever a tag does not match, which turned a
# 2,600-page scan into a multi-minute hang. Read every <meta>/<link> once, then look up
# attributes on that small string.
TAG_RE = re.compile(r"<(meta|link)\b[^>]*>", re.I)
ATTR_RE = re.compile(r"([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:\"([^\"]*)\"|'([^']*)')")


def _attrs(tag: str) -> dict[str, str]:
    return {m.group(1).lower(): (m.group(2) if m.group(2) is not None else m.group(3)) for m in ATTR_RE.finditer(tag)}


def _robots_and_canonical(text: str) -> tuple[str | None, str | None]:
    robots = canonical = None
    for m in TAG_RE.finditer(text):
        a = _attrs(m.group(0))
        if m.group(1).lower() == "meta":
            if robots is None and a.get("name", "").lower() == "robots":
                robots = a.get("content")
        elif canonical is None and a.get("rel", "").lower() == "canonical":
            canonical = a.get("href")
        if robots is not None and canonical is not None:
            break
    return robots, canonical


def pages_from_dist(dist: Path) -> list[str]:
    urls: list[str] = []
    for html_file in sorted(dist.rglob("index.html")):
        with html_file.open("r", encoding="utf-8", errors="replace") as fh:
            text = fh.read(20_000)
        robots, canon = _robots_and_canonical(text)
        if robots and "noindex" in robots.lower():
            continue
        if canon:
            urls.append(canon.strip())
            continue
        rel = html_file.relative_to(dist).parent.as_posix()
        urls.append(SITE + "/" if rel in ("", ".") else f"{SITE}/{rel}/")
    return sorted(set(urls))


def read_urls(path: Path) -> list[str]:
    rows = [line.strip() for line in path.read_text(encoding="utf-8").splitlines()]
    return sorted({r for r in rows if r and not r.startswith("#")})


def shard_name(index: int) -> str:
    return f"sitemap-{index:05d}.xml"


def write_shards(urls: list[str], out: Path, lastmod: str, gzip_files: bool) -> list[str]:
    out.mkdir(parents=True, exist_ok=True)
    names: list[str] = []
    for i in range(0, len(urls), PER_SHARD):
        chunk = urls[i : i + PER_SHARD]
        name = shard_name(i // PER_SHARD + 1)
        body = (
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "".join(
                f"  <url><loc>{u.replace('&', '&amp;')}</loc><lastmod>{lastmod}</lastmod></url>\n"
                for u in chunk
            )
            + "</urlset>\n"
        )
        raw = body.encode("utf-8")
        if gzip_files:
            (out / (name + ".gz")).write_bytes(gzip.compress(raw, 9))
            names.append(name + ".gz")
        else:
            (out / name).write_bytes(raw)
            names.append(name)
    index = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <sitemap><loc>{SITE}/sitemaps/{n}</loc></sitemap>\n" for n in names)
        + "</sitemapindex>\n"
    )
    (out / "sitemap-index.xml").write_text(index, encoding="utf-8")
    manifest = {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "urls": len(urls),
        "shards": len(names),
        "perShard": PER_SHARD,
        "files": names,
    }
    (out / "shards.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    return names


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:12]


def diff_against(out: Path, previous: Path) -> None:
    if not previous.exists():
        print(f"no previous run at {previous}")
        return
    current = {p.name: digest(p) for p in sorted(out.glob("sitemap-*.xml*"))}
    old = {p.name: digest(p) for p in sorted(previous.glob("sitemap-*.xml*"))}
    changed = [n for n in current if old.get(n) != current[n]]
    print(f"changed shards {len(changed)}/{len(current)}")
    for name in changed[:20]:
        print("  ", name)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--from-dist", action="store_true", help="read dist/ and skip noindex pages")
    ap.add_argument("--dist", default=str(ROOT / "dist"))
    ap.add_argument("--urls", help="newline separated URL file")
    ap.add_argument("--out", default=str(ROOT / "dist-r2" / "sitemaps" / "latest"))
    ap.add_argument("--lastmod", default=None)
    ap.add_argument("--no-gzip", action="store_true")
    ap.add_argument("--diff", help="previous sitemap directory to compare against")
    args = ap.parse_args()

    if args.from_dist:
        urls = pages_from_dist(Path(args.dist))
    elif args.urls:
        urls = read_urls(Path(args.urls))
    else:
        ap.error("pass --from-dist or --urls")

    if not urls:
        print("no URLs", file=sys.stderr)
        return 2

    lastmod = args.lastmod or datetime.now(timezone.utc).strftime("%Y-%m-%d")
    out = Path(args.out)
    names = write_shards(urls, out, lastmod, not args.no_gzip)
    print(f"urls {len(urls)}  shards {len(names)}  per shard {PER_SHARD}")
    print(f"index {out / 'sitemap-index.xml'}")
    if args.diff:
        diff_against(out, Path(args.diff))
    return 0


if __name__ == "__main__":
    sys.exit(main())
