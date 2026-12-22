"""Image audit over the built site: coverage per section, duplicates, missing alt.

    python tools/img_audit.py [dist]

Prints one line per section (first path segment, with /xx/ language prefixes
stripped) and a list of pages that render no <img> at all, so the gaps are
visible without opening 2593 files by hand.
"""
import os
import re
import sys
from collections import Counter, defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "dist")

LANGS = {
    "en", "es", "pt", "fr", "de", "ru", "ar", "it", "ja", "ko", "vi", "th",
    "pl", "nl", "tr", "cs", "id", "hi", "ms", "ro", "he", "el", "zh", "zh-TW",
}
IMG = re.compile(r"<img\b[^>]*>", re.I)
SRC = re.compile(r'src="([^"]+)"', re.I)
ALT = re.compile(r'alt="([^"]*)"', re.I)


def section_of(rel):
    parts = [p for p in rel.replace("\\", "/").split("/") if p]
    if parts and parts[0] in LANGS:
        parts = parts[1:]
    return parts[0] if parts else "(root)"


def main():
    pages = 0
    no_img = []
    per_section = defaultdict(lambda: {"pages": 0, "with": 0, "imgs": 0})
    src_count = Counter()
    missing_alt = Counter()
    broken = Counter()
    english_only = 0

    for base, _dirs, files in os.walk(DIST):
        for name in files:
            if not name.endswith(".html"):
                continue
            full = os.path.join(base, name)
            rel = os.path.relpath(full, DIST)
            with open(full, "r", encoding="utf-8", errors="ignore") as fh:
                html = fh.read()
            tags = IMG.findall(html)
            sec = section_of(rel)
            per_section[sec]["pages"] += 1
            if rel.split(os.sep)[0] in LANGS:
                english_only += 1
            pages += 1
            if tags:
                per_section[sec]["with"] += 1
                per_section[sec]["imgs"] += len(tags)
            else:
                no_img.append(rel.replace("\\", "/"))
            for tag in tags:
                m = SRC.search(tag)
                if m:
                    src = m.group(1)
                    src_count[src] += 1
                    if src.startswith("/"):
                        path = os.path.join(DIST, src.lstrip("/").split("?")[0])
                        if not os.path.exists(path):
                            broken[src] += 1
                a = ALT.search(tag)
                if not a or not a.group(1).strip():
                    missing_alt[rel.replace("\\", "/")] += 1

    print(f"pages: {pages}   (in language folders: {english_only})")
    print(f"pages without any <img>: {len(no_img)}")
    print()
    print(f"{'section':<16}{'pages':>7}{'with img':>10}{'imgs':>8}{'cover':>8}")
    for sec, d in sorted(per_section.items(), key=lambda kv: -kv[1]["pages"]):
        cover = 100.0 * d["with"] / d["pages"] if d["pages"] else 0
        print(f"{sec:<16}{d['pages']:>7}{d['with']:>10}{d['imgs']:>8}{cover:>7.0f}%")

    print()
    print(f"distinct image sources: {len(src_count)}")
    shared = [(s, c) for s, c in src_count.most_common() if c > 60]
    if shared:
        print("assets reused on more than 60 pages:")
        for src, c in shared[:20]:
            print(f"  {c:>5}  {src}")

    if broken:
        print()
        print(f"BROKEN image paths: {len(broken)}")
        for src, c in broken.most_common(20):
            print(f"  {c:>5}  {src}")

    if missing_alt:
        print()
        print(f"pages with an <img> lacking alt text: {len(missing_alt)}")

    if no_img:
        print()
        print("pages with no image (first 60):")
        for rel in sorted(no_img)[:60]:
            print("  " + rel)


if __name__ == "__main__":
    main()
