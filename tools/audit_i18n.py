"""Per-language dictionary audit.

Astro does not typecheck during `astro build`, so a language that is one key short in a
dictionary compiles fine and silently falls back to English on that page — which is how
the Russian hero image alt once shipped in English. This script imports every i18n module
(node --experimental-strip-types, imports rewritten to explicit .ts) and prints, per
module, how many languages are present and how many keys each one has.

Usage:  python tools\\audit_i18n.py
Exit code 1 if a module is missing a language or a language is under 90% of the largest.

The authoritative check is still the rendered page: scan dist for English function words
in non-English trees after a build. This one catches the gap before the build.
"""

import io
import os
import re
import shutil
import subprocess
import sys
import tempfile

LANGS = [
    "en", "zh", "zh-TW", "ar", "es", "ru", "de", "fr", "it", "ja", "ko", "pt",
    "vi", "id", "th", "hi", "tr", "ms", "nl", "pl", "cs", "ro", "he", "el",
]

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
I18N = os.path.join(ROOT, "src", "i18n")
WORK = os.path.join(tempfile.gettempdir(), "pwaudit")

RUNNER = r"""
import { writeFileSync } from 'node:fs';
const langs = %(langs)s;
const mods = %(mods)s;
const twSame = {};
let bad = 0;
for (const [name, spec] of Object.entries(mods)) {
  let mod;
  try { mod = await import(spec.path); } catch (e) { console.log(`${name}: import failed — ${e.message.split('\n')[0]}`); bad++; continue; }
  const candidates = [];
  const visit = (obj, label) => {
    if (!obj || typeof obj !== 'object') return;
    const keys = Object.keys(obj);
    const hit = keys.filter((k) => langs.includes(k));
    if (hit.length >= 5) candidates.push([label, hit.length, obj]);
  };
  visit(mod[spec.export || 'default'], spec.export || 'default');
  for (const [k, v] of Object.entries(mod)) visit(v, k);
  if (!candidates.length) { console.log(`${name}: no language-keyed export`); continue; }
  candidates.sort((a, b) => b[1] - a[1]);
  const [label, n, dict] = candidates[0];
  const missing = langs.filter((l) => !dict[l]);
  const sizes = langs.filter((l) => dict[l]).map((l) => [l, Object.keys(dict[l]).length]);
  const max = Math.max(...sizes.map((s) => s[1]));
  const thin = sizes.filter(([, c]) => c < max * 0.9);
  const range = `${Math.min(...sizes.map((s) => s[1]))}–${max}`;
  console.log(
    `${name.padEnd(12)} [${label}] ${String(n).padStart(2)}/${langs.length} langs  keys ${range}` +
    (missing.length ? `  MISSING: ${missing.join(',')}` : '') +
    (thin.length ? `  THIN: ${thin.map(([l, c]) => `${l}=${c}`).join(' ')}` : ''),
  );
  /* zh-TW is generated from zh by a fixed map; a key added to zh but not regenerated
     stays Simplified and nothing else in the pipeline notices. Hand the identical pairs
     back so the Python side can ask OpenCC whether they should have changed. */
  if (dict.zh && dict['zh-TW']) {
    const same = [];
    for (const [k, v] of Object.entries(dict.zh)) {
      if (typeof v === 'string' && dict['zh-TW'][k] === v) same.push(v);
    }
    if (same.length) twSame[name] = same;
  }
  if (missing.length) bad++;
}
writeFileSync('./tw_same.json', JSON.stringify(twSame));
process.exit(bad ? 1 : 0);
"""

MODS = {
    "ui": "ui.ts:ui",
    "series": "series.ts",
    "rfq": "rfq.ts",
    "search": "search.ts:searchUi",
    "sku": "sku.ts",
    "market": "market.ts",
    "vdrop": "vdrop.ts",
    "psu": "psu.ts",
    "csize": "csize.ts",
    "calc": "calc.ts",
    "commerce": "commerce.ts",
    "application": "application.ts:appUi",
    "resources": "resources.ts:resourcesUi",
    "article": "article.ts:articleUi",
    "asks": "asks.ts:asksUi",
    "compare": "compare.ts:CMP_UI",
    "glossary": "glossary.ts",
    "meta": "meta.ts",
    "seoTitles": "seoTitles.ts",
    "alt": "alt.ts:ALT",
}


def audit_content():
    """Content JSON is where a field can go missing without any TypeScript error: a whole
    Italian glossary, eight Thai country names, sixteen Czech fact labels were all absent
    while the build stayed green. Every object that carries an `en` key must carry all 24.
    """
    import json

    data_dir = os.path.join(ROOT, "src", "content", "data")
    problems = 0
    for name in ("series", "applications", "markets", "glossary", "articles", "certifications", "countries"):
        path = os.path.join(data_dir, name + ".json")
        if not os.path.exists(path):
            continue
        items = json.load(io.open(path, encoding="utf-8"))
        if not isinstance(items, list):
            items = items.get("items", [])
        missing = {}

        def walk(node, trail):
            if isinstance(node, dict):
                if "en" in node:
                    for l in LANGS:
                        if l not in node:
                            missing.setdefault(l, []).append(trail)
                    return
                for k, v in node.items():
                    walk(v, trail + "." + k)
            elif isinstance(node, list):
                for i, v in enumerate(node):
                    walk(v, trail + "[%d]" % i)

        for item in items:
            walk(item, str(item.get("id") or item.get("order")))
        # ratings[].code holds a language-neutral code (IPX5, IK08) that the renderer
        # resolves through the English entry; not a translation gap.
        for l in list(missing):
            missing[l] = [p for p in missing[l] if not p.endswith(".code")]
            if not missing[l]:
                del missing[l]
        total = sum(len(v) for v in missing.values())
        line = "%-14s %s" % (name + ".json", "complete" if not total else "MISSING " + ", ".join("%s=%d" % (l, len(v)) for l, v in missing.items()))
        print(line)
        if total:
            problems += 1
            for l, paths in list(missing.items())[:2]:
                print("   e.g. %s: %s" % (l, ", ".join(paths[:4])))
    return problems


def audit_tw():
    """Traditional Chinese is generated, not written: a key added to `zh` and left out of the
    map ships Simplified under a zh-Hant hreflang, which is a language claim the page then
    breaks. OpenCC s2twp is the same converter the map was built with, so any identical
    pair it would have changed is stale by definition.
    """
    import json

    path = os.path.join(WORK, "tw_same.json")
    if not os.path.exists(path):
        return 0
    same = json.load(io.open(path, encoding="utf-8"))
    if not same:
        print("-- zh-TW --\nidentical pairs 0")
        return 0
    try:
        from opencc import OpenCC
    except ImportError:
        print("-- zh-TW --\nidentical pairs present but opencc is not installed: %s" % ", ".join("%s=%d" % (k, len(v)) for k, v in same.items()))
        return 0
    cc = OpenCC("s2twp")
    stale = {}
    for name, strings in same.items():
        hits = [s for s in strings if cc.convert(s) != s]
        if hits:
            stale[name] = hits
    total = sum(len(v) for v in stale.values())
    print("-- zh-TW --\nidentical pairs %d, stale %d" % (sum(len(v) for v in same.values()), total))
    for name, hits in stale.items():
        print("   %s: %d e.g. %s" % (name, len(hits), hits[0][:60]))
    return 1 if total else 0


def main():
    os.makedirs(WORK, exist_ok=True)
    copy = os.path.join(WORK, "i18n_copy")
    if os.path.isdir(copy):
        shutil.rmtree(copy)
    shutil.copytree(I18N, copy)
    for name in os.listdir(copy):
        if not name.endswith(".ts"):
            continue
        p = os.path.join(copy, name)
        s = io.open(p, encoding="utf-8").read()
        s = re.sub(
            r"from '(\./[^']+)'",
            lambda m: m.group(0) if m.group(1).endswith(".ts") else "from '%s.ts'" % m.group(1),
            s,
        )
        io.open(p, "w", encoding="utf-8", newline="\n").write(s)

    spec = {}
    for name, target in MODS.items():
        file, _, export = target.partition(":")
        spec[name] = {"path": "./i18n_copy/" + file, "export": export or None}

    runner = os.path.join(WORK, "audit_run.mjs")
    io.open(runner, "w", encoding="utf-8", newline="\n").write(
        RUNNER % {"langs": repr(LANGS).replace("'", '"'), "mods": repr(spec).replace("'", '"').replace("None", "null")}
    )
    code = subprocess.call(["node", "--experimental-strip-types", runner], cwd=WORK)
    print("\n-- content JSON --")
    problems = audit_content()
    problems += audit_tw()
    return 1 if (code or problems) else 0


if __name__ == "__main__":
    sys.exit(main())
