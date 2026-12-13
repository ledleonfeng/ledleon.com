"""Traditional-Chinese lint for the zh-TW layer.

Three places hold zh-Hant copy and each fails quietly:
  - src/content/data/*.json carries an explicit "zh-TW" string per field,
  - src/i18n/*.ts holds hand-written zh-TW dictionaries,
  - src/i18n/tw.ts holds the generated zh -> zh-TW map for UI strings.
A Simplified character left in any of them ships under hreflang="zh-Hant" and no build,
no qa.py and no audit_i18n.py notices, because the key is present and the page is not empty.

This walks those three sources, converts every CJK character in isolation with OpenCC s2twp
and reports characters the converter would have rewritten. Context-dependent characters that
are correct Traditional usage (里, 托, 游, 台, 占, 斗, 污, 划, 干, 只) are whitelisted so the
report stays short enough to act on.

Usage:  python tools\\tw_lint.py [--json]
Exit code 1 when anything is reported.
"""

import io
import json
import os
import re
import sys

from opencc import OpenCC

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CC = OpenCC("s2twp")

# Characters that are valid Traditional as well, even though s2twp rewrites them in some
# phrases: 公里, 托盤, 游標, 平台, 占用, 漏斗, 污染, 划算, 干燥, 只有.
SAFE = set("里托游台占斗污划干只")

CJK = re.compile(r"[\u4e00-\u9fff]")
_conv = {}


def simplified(ch):
    if ch not in _conv:
        _conv[ch] = ch not in SAFE and CC.convert(ch) != ch
    return _conv[ch]


def hits_in(text):
    return sorted({c for c in CJK.findall(text) if simplified(c)})


def scan_json(path, findings):
    data = json.load(io.open(path, encoding="utf-8"))

    def walk(node, trail):
        if isinstance(node, dict):
            if "zh-TW" in node and isinstance(node["zh-TW"], str):
                bad = hits_in(node["zh-TW"])
                if bad:
                    findings.append((path, trail, bad, node["zh-TW"]))
            for k, v in node.items():
                walk(v, trail + "." + str(k) if trail else str(k))
        elif isinstance(node, list):
            for i, v in enumerate(node):
                walk(v, "%s[%d]" % (trail, i))

    walk(data, "")


def scan_ts(path, findings):
    """Look only inside 'zh-TW' blocks: `'zh-TW': { … }` dictionaries."""
    src = io.open(path, encoding="utf-8").read()
    for m in re.finditer(r"'zh-TW'\s*:\s*\{", src):
        start = m.end()
        depth = 1
        i = start
        while i < len(src) and depth:
            if src[i] == "{":
                depth += 1
            elif src[i] == "}":
                depth -= 1
            i += 1
        block = src[start:i - 1]
        line0 = src[:start].count("\n") + 1
        for lm in re.finditer(r"^\s*'([^']+)'\s*:\s*'([^']*)'", block, re.M):
            bad = hits_in(lm.group(2))
            if bad:
                findings.append((path, "L%d %s" % (line0 + block[:lm.start()].count("\n"), lm.group(1)), bad, lm.group(2)))


def scan_map(path, findings):
    """tw.ts is one flat map of `"zh": "zh-TW",`; only the value is the claim."""
    for n, line in enumerate(io.open(path, encoding="utf-8"), 1):
        m = re.match(r'\s*"([^"]+)"\s*:\s*"([^"]*)",?\s*$', line)
        if not m:
            continue
        bad = hits_in(m.group(2))
        if bad:
            findings.append((path, "L%d" % n, bad, m.group(2)))


def main():
    findings = []
    data_dir = os.path.join(ROOT, "src", "content", "data")
    for name in sorted(os.listdir(data_dir)):
        if name.endswith(".json"):
            scan_json(os.path.join(data_dir, name), findings)
    i18n = os.path.join(ROOT, "src", "i18n")
    for name in sorted(os.listdir(i18n)):
        if not name.endswith(".ts"):
            continue
        p = os.path.join(i18n, name)
        scan_map(p, findings) if name == "tw.ts" else scan_ts(p, findings)

    if "--json" in sys.argv:
        print(json.dumps([{"file": os.path.relpath(f, ROOT), "at": a, "chars": c, "text": t} for f, a, c, t in findings], ensure_ascii=False, indent=2))
        return 1 if findings else 0

    print("zh-TW strings with Simplified-only characters: %d" % len(findings))
    for f, at, chars, text in findings:
        print("  %-24s %-28s %s  %s" % (os.path.basename(f), at, "".join(chars), text[:44]))
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
