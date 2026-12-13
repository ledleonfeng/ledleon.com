"""Check every non-English tree for English boilerplate that escaped translation.

The footer slogan (Light of Trust Worldwide), the brand name and model codes are English on
purpose, so a page is flagged only when English function words appear inside running text:
three or more of " the / and / with / your / from / this " in the stripped body.
"""
import io
import os
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else r"D:\工作台\12.设计室\04_编辑排版\A-独立站\A6.ledleon-site\dist"
LANGS = ["ar", "es", "ru", "de", "fr", "it", "ja", "ko", "pt", "vi", "id", "th", "hi",
         "tr", "ms", "nl", "pl", "cs", "ro", "he", "el", "zh", "zh-TW"]
STOP = re.compile(r"\b(the|and|with|your|from|this|that|which|there)\b", re.I)
TAG = re.compile(r"<[^>]+>")
SCRIPT = re.compile(r"<(script|style|nav|footer)\b.*?</\1>", re.S | re.I)

total = 0
worst = []
for lang in LANGS:
    tree = os.path.join(ROOT, lang)
    if not os.path.isdir(tree):
        continue
    pages = bad = 0
    for dp, _, fs in os.walk(tree):
        for f in fs:
            if not f.endswith(".html"):
                continue
            pages += 1
            s = io.open(os.path.join(dp, f), encoding="utf-8", errors="replace").read()
            body = SCRIPT.sub(" ", s)
            body = TAG.sub(" ", body)
            # The slogan and the spec codes are the only English allowed in body copy.
            body = body.replace("Light of Trust Worldwide", " ")
            n = len(STOP.findall(body))
            if n >= 3:
                bad += 1
                worst.append((n, lang, os.path.relpath(os.path.join(dp, f), ROOT)))
    total += bad
    print("%-6s pages %3d  english-leak %d" % (lang, pages, bad))

worst.sort(reverse=True)
for n, lang, rel in worst[:10]:
    print("  %2d  %s" % (n, rel))
print("total pages with english leak", total)
