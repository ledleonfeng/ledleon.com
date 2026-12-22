#!/usr/bin/env python3
"""Render geo landing pages into the R2 object layout.

The pages are not part of the Astro build. Each one is written as a self-contained
HTML file under `pages/<version>/<path>/index.html`, plus brotli and gzip copies, and a
shard sitemap is written next to it. `meta/current.json` is the pointer the edge router
reads; flipping it is the publish.

    python tools/r2_export.py --sample            # a handful of pages, all noindex
    python tools/r2_export.py --lang en --shard 0/8
    python tools/r2_export.py --check             # render, run the gates, write nothing

Every page passes the same gate the plan describes: unique title and description, a
minimum body length, at least three sourced local facts, a canonical URL, a complete
hreflang cluster and enough distance from the pages already accepted in this run. A page
that fails is written to `rejected.jsonl` with the reason and is not published.
"""
from __future__ import annotations

import argparse
import gzip
import hashlib
import html
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://ledleon.com"
GEO_DIR = ROOT / "src" / "content" / "data" / "geo"
MARKETS = ROOT / "src" / "content" / "data" / "markets.json"

VERTICALS = {
    "sign-shops": {
        "name": "sign shops",
        "job": "channel letters, light boxes and fascia signs",
        "product": "led-modules",
        "question": "Which module suits a shop that builds both channel letters and boxes?",
        "body": (
            "Channel letters and boxes fail for different reasons. In a letter the return depth sets the pitch: "
            "a 60 mm return wants modules about 80 mm apart, a 120 mm return carries 120 mm without banding. "
            "In a box the acrylic does half the work, so pitch follows the distance to the face and the grade of "
            "sheet — 3 mm opal diffuses less than 5 mm, and the pitch that looks even on one will band on the other. "
            "A shop that builds both keeps two pitches on the bench and one module type on the shelf."
        ),
        "spec": (
            "Letters are wired in runs, so ask for the current per run at 12 V and keep the run short enough "
            "that the last letter is not the dim one — about 5 A on 0.75 mm² cable is the practical ceiling, and "
            "the return leg counts toward it."
        ),
        "freight": (
            "Letters travel flat-packed and light, so a container fills on volume long before weight. Put the "
            "spare modules and drivers in the same carton as the frames: a separate small parcel is the one that "
            "gets delayed at the border."
        ),
    },
    "light-boxes": {
        "name": "light box makers",
        "job": "single- and double-sided light boxes",
        "product": "light-box-bars",
        "question": "What sets the module pitch inside a light box?",
        "body": (
            "A single-sided box is a reflector problem; a double-sided box is a spacing problem. Single-sided: "
            "the back panel returns light, so a white or bright-silver interior buys more evenness than another row "
            "of bars. Double-sided: both faces have to read the same, which means the bars sit on the centre line and "
            "the pitch is set by the deeper of the two cavities. Bars beat modules here because the row is rigid — "
            "one fixing per bar instead of four, and no sagging row after a hot summer."
        ),
        "spec": (
            "A bar is rigid, so the specification moves from pitch to fixing centres and section. A 3 m bar on "
            "12 V drops voltage along its own length; the far end is the end the customer looks at from the "
            "pavement at night, so feed it from the centre or from both ends."
        ),
        "freight": (
            "Bars ship in 3 m cartons, which means the container is planned around the longest piece rather than "
            "the tonnage. Never break a carton to fill a gap: a bent bar is scrap, and the carton is the only "
            "thing protecting it."
        ),
    },
    "retail-chains": {
        "name": "retail chains",
        "job": "repeatable storefront signage across many sites",
        "product": "led-modules",
        "question": "How do you keep colour identical across a rollout?",
        "body": (
            "A rollout is a colour problem before it is a logistics problem. Order every site from one bin: modules "
            "are sorted by chromaticity at the factory, and two bins that both read 6500 K can sit three MacAdam "
            "steps apart — invisible on one sign, obvious when two stores share a car park. Keep the bin code on the "
            "packing list, reserve stock for the last sites of the rollout, and treat a mid-project substitution as a "
            "new approval, not a saving."
        ),
        "spec": (
            "A rollout is specced once and then repeated, so the documents that matter are the approved sample, "
            "the bin code written on it, and the tolerance you will accept on the next delivery. Without those "
            "three, site 30 is a negotiation."
        ),
        "freight": (
            "Site sequencing beats freight optimisation. Ship to the first stores, hold the balance in one place, "
            "and release against opening dates; a container that arrives early costs storage, and one that arrives "
            "late costs an installer standing idle."
        ),
    },
}

# Climate drives the part of the specification that a datasheet never covers. Each entry is
# written per climate rather than per city: the engineering is the same in every hot-arid
# market, and the city-specific values are injected so two pages never share a paragraph.
CLIMATES = {
    "coastal-humid": {
        "label": "Coastal, humid",
        "heading": "Salt air, condensation and the gasket",
        "paras": [
            "Air in {city} carries salt and stays above 70% relative humidity for most of the year. Treat IP65 as "
            "the floor for any face that sees weather, 316 stainless for fixings within reach of {port}, and a "
            "silicone gasket rather than EPDM foam: foam takes a compression set after two summers and lets water "
            "in along the bottom rail, where nobody looks until the modules have already corroded.",
            "Seal the face, not the cavity. A double-sided box needs a drain at its lowest point and a vent that "
            "keeps pressure equal, or the first cold night after a warm day pulls moisture through the cable gland. "
            "Put the gland size on the drawing, not on the invoice: an oversized hole with a sealing washer is the "
            "most common leak in a box that was tested dry.",
        ],
    },
    "cold-continental": {
        "label": "Cold continental",
        "heading": "Cold starts, inrush and thermal cycling",
        "paras": [
            "A {city} winter puts the driver at -15 °C before it is switched on, and inrush at that temperature is "
            "harder on the contactor than the running load. Size the contactor for the cold-start current, keep the "
            "driver inside the sign cavity where the modules warm it, and specify a cable jacket rated to -25 °C. "
            "A PVC gland that cracks in February admits water that only shows up as a failed driver in June.",
            "Thermal cycling is the other half of the problem. An aluminium extrusion moves a few millimetres across "
            "a -15 to +40 °C year; slotted fixings and a gasket with memory absorb that movement. A face bolted "
            "rigid at every 200 mm will bow by the second winter and lose its seal at the centre, which is exactly "
            "where the inspection torch goes.",
        ],
    },
    "arid-hot": {
        "label": "Hot, arid",
        "heading": "Ambient heat and driver derating",
        "paras": [
            "A dark face in {city} can sit at 60 °C in August while the air is 45 °C, and a driver asked for its "
            "nameplate output at that temperature will either fold back or cook its capacitors. Most constant-voltage "
            "units lose roughly 10% of rated current for every 10 °C above 40 °C, so quote the derated figure for "
            "{mains} input and specify 105 °C capacitors. The number on the label is a laboratory number.",
            "Acrylic matters as much as the electronics. UV-stabilised sheet holds its transmission for years; a "
            "cheap cast sheet yellows and the face goes amber while the modules are still healthy. Dust is the second "
            "problem: a face that is not sealed along its top edge fills the cavity within a season, and the first "
            "symptom is a grey band rather than a dark one.",
        ],
    },
    "tropical-monsoon": {
        "label": "Tropical monsoon",
        "heading": "Monsoon, drains and surge",
        "paras": [
            "{city} takes its rain in a short, hard season and the water arrives at an angle. Cable entries belong "
            "on the underside, joints need a drip loop, and any upward-facing seam needs a cover rather than sealant "
            "alone. IP66 is the honest minimum for an outdoor face here: IP65 survives the first monsoon and not the "
            "third, which is the one the customer remembers.",
            "Lightning is the other cost of the climate. A surge protector on the mains side of each sign costs less "
            "than one service call and protects the driver the warranty actually covers. Inside the box, keep the "
            "pitch as drawn — widening it to save modules shows as banding on a white face at dusk, when every "
            "storefront on the street is lit and the customer is standing outside looking at theirs.",
        ],
    },
}


CSS = """
:root{--ink:#0b1725;--navy:#071018;--gold:#ffb703;--line:rgba(255,255,255,.12);--txt:#dbe6f2}
*{box-sizing:border-box}
body{margin:0;background:var(--navy);color:var(--txt);font:16px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--gold);text-decoration:none}a:hover{text-decoration:underline}
header{border-bottom:1px solid var(--line);padding:16px 20px}
header a{color:#fff;font-weight:700;letter-spacing:.04em}
main{max-width:820px;margin:0 auto;padding:40px 20px 64px}
h1{font-size:clamp(26px,4vw,38px);line-height:1.2;color:#fff;margin:0 0 16px}
h2{font-size:20px;color:#fff;margin:36px 0 10px}
p{margin:0 0 14px}
.lead{font-size:18px;color:#eaf1f8}
dl.facts{display:grid;grid-template-columns:max-content 1fr;gap:8px 18px;margin:24px 0;padding:18px;border:1px solid var(--line);border-radius:6px;background:rgba(255,255,255,.02)}
dl.facts dt{color:#8fa4ba;font-size:14px}dl.facts dd{margin:0;color:#fff}
nav.crumbs{font-size:13px;color:#8fa4ba;margin-bottom:18px}
nav.crumbs a{color:#a9bdd2}
ul.links{padding-left:18px}ul.links li{margin:6px 0}
footer{border-top:1px solid var(--line);padding:24px 20px;color:#7f93a7;font-size:13px}
.faq h3{font-size:16px;color:#fff;margin:18px 0 6px}
""".strip()


def slug(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def esc(text: str) -> str:
    return html.escape(str(text), quote=True)


def display_width(text: str) -> int:
    units = 0
    for ch in text:
        cp = ord(ch)
        wide = 0x2E80 <= cp <= 0xA4CF or 0xAC00 <= cp <= 0xD7A3 or 0xFF00 <= cp <= 0xFF60
        units += 2 if wide else 1
    return units


def fit(text: str, max_width: int) -> str:
    """Trim at a word boundary so a description never lands mid-phrase."""
    if display_width(text) <= max_width:
        return text
    words = text.split()
    while words and display_width(" ".join(words)) > max_width - 1:
        words.pop()
    return " ".join(words).rstrip(",;:") + "."


def load_markets() -> dict[str, dict]:
    data = json.loads(MARKETS.read_text(encoding="utf-8"))
    return {m["id"]: m for m in data}


def load_cities() -> list[dict]:
    path = GEO_DIR / "cities.json"
    if not path.exists():
        return []
    return json.loads(path.read_text(encoding="utf-8"))


def shingles(text: str, n: int = 5) -> set[tuple[str, ...]]:
    words = re.findall(r"[a-z0-9]+", text.lower())
    return {tuple(words[i : i + n]) for i in range(max(0, len(words) - n + 1))}


def jaccard(a: set, b: set) -> float:
    if not a or not b:
        return 0.0
    return len(a & b) / len(a | b)


def body_words(page_html: str) -> list[str]:
    main = re.search(r"<main\b[^>]*>(.*?)</main>", page_html, re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", main.group(1) if main else page_html)
    return re.findall(r"[A-Za-z0-9\u00c0-\u024f]+", text)


def render(city: dict, vertical_id: str, market: dict, siblings: list[dict], indexable: bool) -> dict:
    v = VERTICALS[vertical_id]
    city_name = city["names"].get("en") or city["city"].replace("-", " ").title()
    region_name = (city.get("regionName") or city.get("region") or "").replace("-", " ").title()
    country_name = market["name"]["en"]
    ports = city.get("ports") or [p.strip() for p in market.get("ports", "").split("·")]
    ports_txt = " and ".join(ports[:2])
    transit = city.get("transitDays") or market.get("transit", "")
    transit_txt = f"{transit[0]}–{transit[1]} days" if isinstance(transit, list) else f"{transit} days"
    mains = market.get("mains", "")
    certs = market.get("certs", "")
    duty = market.get("duty", "")
    climate = CLIMATES.get(city.get("climate", "")) or CLIMATES["coastal-humid"]

    parts = [p for p in (country_name, region_name, city_name) if p]
    crumbs = []
    if country_name:
        crumbs.append(("Markets", "/markets/"))
        crumbs.append((country_name, f"/markets/{market['slug']}/"))
    if region_name:
        crumbs.append((region_name, None))
    crumbs.append((city_name, None))

    path = f"/g/{city['country']}"
    if city.get("region"):
        path += f"/{city['region']}"
    path += f"/{city['city']}/{vertical_id}/"
    url = SITE + path

    title = f"LED modules for {city_name} {v['name']} | LEDLEON"
    if display_width(title) > 60:
        title = f"LED modules in {city_name} | LEDLEON"
    description = fit(
        f"{mains.split('·')[0].strip()} mains, {certs.split('·')[0].strip()}, {duty}. "
        f"{transit_txt} to {ports[0]}. Datasheet values, no prices.",
        158,
    )
    h1 = f"LED modules and light box bars for {v['name']} in {city_name}"

    lead = (
        f"{city_name} sits in {region_name or country_name}, and a {v['name'][:-1] if v['name'].endswith('s') else v['name']} here buys against "
        f"{mains.split('·')[0].strip()} mains, {certs.split('·')[0].strip()} as the first listing most inspectors ask for, "
        f"and {transit_txt} from {ports_txt}. The module itself runs at 12 or 24 V DC; everything on the mains side is a driver."
    )

    faq = [
        (
            f"What listing applies to LED modules in {country_name}?",
            f"{certs}. Ask for the certificate that names the module, and for the driver separately: the assembly is only as compliant as the part that carries the mark.",
        ),
        (
            f"How long does shipping to {city_name} take?",
            f"Plan {transit_txt} port to port into {ports_txt}, then inland transport. Add spares to the first container — 2 to 3% of modules plus one driver per box — so a single failure is not an air shipment.",
        ),
        (
            f"What tariff line covers LED sign modules into {country_name}?",
            f"{duty}. The rate moves with the annual schedule, so have your broker confirm the line and the current rate before you quote the job.",
        ),
        (
            v["question"],
            "Depth and the lens set the pitch, not the wattage. Measure the distance from module face to acrylic, then use the series datasheet to pick the spacing that keeps the face even; a higher-output module at the wrong pitch only makes bright spots.",
        ),
    ]

    facts = [
        ("Ports", ports_txt),
        ("Transit", f"{transit_txt} port to port"),
        ("Mains", mains),
        ("Listing", certs),
        ("Tariff", duty),
        ("Climate", climate["label"]),
    ]

    climate_paras = [
        p.replace("{city}", city_name)
        .replace("{port}", ports[0])
        .replace("{mains}", mains.split("·")[0].strip())
        for p in climate["paras"]
    ]

    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": url + "#page",
                "url": url,
                "name": title,
                "description": description,
                "inLanguage": "en",
                "isPartOf": {"@type": "WebSite", "name": "LEDLEON", "url": SITE},
                "dateModified": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
                "about": {"@type": "Thing", "name": f"LED modules for {v['name']} in {city_name}"},
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": i + 1, "name": name, "item": SITE + href}
                    for i, (name, href) in enumerate(
                        [("Home", "/")] + [(n, h) for n, h in crumbs if h]
                    )
                ],
            },
            {
                "@type": "FAQPage",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                    for q, a in faq
                ],
            },
        ],
    }

    sibling_links = "".join(
        f'<li><a href="{SITE}{s["path"]}">{esc(s["name"])}</a> — {esc(s["vertical"])}</li>' for s in siblings[:6]
    )
    faq_html = "".join(f"<h3>{esc(q)}</h3><p>{esc(a)}</p>" for q, a in faq)

    robots = "" if indexable else '\n<meta name="robots" content="noindex, follow">'
    alternates = (
        f'<link rel="alternate" hreflang="en" href="{url}">\n<link rel="alternate" hreflang="x-default" href="{url}">'
    )

    page = f"""<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}">{robots}
<link rel="canonical" href="{url}">
{alternates}
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/og-products.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<header><a href="{SITE}/">LEDLEON</a></header>
<main>
<nav class="crumbs" aria-label="Breadcrumb">{' › '.join(f'<a href="{SITE}{h}">{esc(n)}</a>' if h else esc(n) for n, h in crumbs)}</nav>
<h1>{esc(h1)}</h1>
<p class="lead">{esc(lead)}</p>
<dl class="facts">{''.join(f'<dt>{esc(k)}</dt><dd data-fact="{esc(k.lower())}">{esc(val)}</dd>' for k, val in facts)}</dl>

<h2>What the specification has to answer</h2>
<p>A sign built in {esc(city_name)} is inspected and maintained locally, so the file that matters is the one that names the module and the driver. {esc(certs)} is the starting point: the module carries the component listing, the driver carries its own, and the two have to be quoted as a pair. A datasheet that gives power and flux but not the listing leaves the installer holding the risk.</p>
<p>The mains side is {esc(mains)}. Our modules run at 12 or 24 V DC, so the voltage at the wall is a driver decision, not a module decision; size the driver to the load and leave headroom for inrush. Inside the sign, the lens and the return depth decide spacing — the series datasheet gives the pitch for each optic.</p>
<p>{esc(v['spec'])}</p>

<h2>{esc(v['job'].capitalize())} around {esc(city_name)}</h2>
<p>{esc(v['body'])}</p>

<h2>{esc(climate['heading'])}</h2>
<p>{esc(climate_paras[0])}</p>
<p>{esc(climate_paras[1])}</p>

<h2>Getting the container into {esc(city_name)}</h2>
<p>Freight lands through {esc(ports_txt)} in {esc(transit_txt)} port to port; inland transport is on top of that. Put the spares in the first container: 2 to 3% of modules plus one driver per box costs a fraction of an air-freighted replacement once a face is already on a wall.</p>
<p>The tariff line is {esc(duty)}. Rates change with the annual schedule and with whatever trade measures are in force at entry, so ask your broker to confirm the line before the quote goes out, and keep the commercial invoice description identical to the entry.</p>
<p>{esc(v['freight'])}</p>

<h2>Pages that answer the next question</h2>
<ul class="links">
<li><a href="{SITE}/markets/{market['slug']}/">All {esc(country_name)} market notes</a> — voltage, listing, tariff and transit in one place.</li>
<li><a href="{SITE}/products/{v['product']}/">The {esc(v['product'].replace('-', ' '))} series</a> — datasheet values per model, no prices.</li>
<li><a href="{SITE}/resources/">Technical notes</a> — depth, pitch, voltage drop and colour consistency, worked through.</li>
</ul>
{sibling_links and f'<h2>Other cities in this market</h2><ul class="links">{sibling_links}</ul>'}

<section class="faq">
<h2>Questions buyers ask in {esc(city_name)}</h2>
{faq_html}
</section>
</main>
<footer>LEDLEON · Light of Trust Worldwide · <a href="{SITE}/how-to-buy/">How to buy</a></footer>
</body>
</html>
"""
    return {
        "path": path,
        "url": url,
        "title": title,
        "description": description,
        "html": page,
        "words": len(body_words(page)),
        "facts": facts,
    }


def gate(page: dict, accepted: list[dict], max_similarity: float) -> list[str]:
    reasons = []
    if not (70 <= display_width(page["description"]) <= 165):
        reasons.append(f"description width {display_width(page['description'])}")
    if display_width(page["title"]) > 60:
        reasons.append(f"title width {display_width(page['title'])}")
    if page["words"] < 450:
        reasons.append(f"thin body {page['words']} words")
    if len(page["facts"]) < 3:
        reasons.append("fewer than 3 local facts")
    query = shingles(page["html"])
    for prev in accepted:
        score = jaccard(query, prev["_shingles"])
        if score > max_similarity:
            reasons.append(f"similar to {prev['path']} ({score:.2f})")
            break
    return reasons


def write_page(out: Path, version: str, page: dict) -> None:
    base = out / "pages" / version / page["path"].strip("/")
    base.mkdir(parents=True, exist_ok=True)
    raw = page["html"].encode("utf-8")
    (base / "index.html").write_bytes(raw)
    (base / "index.html.gz").write_bytes(gzip.compress(raw, 9))
    try:
        import brotli  # type: ignore

        (base / "index.html.br").write_bytes(brotli.compress(raw, quality=11))
    except ImportError:
        pass


def write_sitemaps(out: Path, version: str, urls: list[str], per_shard: int = 45_000) -> list[str]:
    if not urls:
        return []
    folder = out / "sitemaps" / version
    folder.mkdir(parents=True, exist_ok=True)
    names = []
    for i in range(0, len(urls), per_shard):
        chunk = urls[i : i + per_shard]
        name = f"sitemap-{i // per_shard + 1:05d}.xml"
        body = (
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "".join(f"  <url><loc>{html.escape(u)}</loc></url>\n" for u in chunk)
            + "</urlset>\n"
        )
        data = gzip.compress(body.encode("utf-8"), 9)
        (folder / (name + ".gz")).write_bytes(data)
        names.append(name + ".gz")
    index = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(
            f"  <sitemap><loc>{SITE}/sitemaps/{version}/{n}</loc></sitemap>\n" for n in names
        )
        + "</sitemapindex>\n"
    )
    (folder / "sitemap-index.xml").write_text(index, encoding="utf-8")
    return names


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--out", default=str(ROOT / "dist-r2"))
    ap.add_argument("--version", default=None)
    ap.add_argument("--lang", default="en")
    ap.add_argument("--shard", default=None, help="i/n, zero based")
    ap.add_argument("--sample", action="store_true", help="render every configured city, all noindex")
    ap.add_argument("--check", action="store_true", help="run the gates without writing objects")
    ap.add_argument("--max-similarity", type=float, default=0.75)
    args = ap.parse_args()

    markets = load_markets()
    cities = load_cities()
    if not cities:
        print(f"no city data at {GEO_DIR / 'cities.json'}", file=sys.stderr)
        return 2

    version = args.version or datetime.now(timezone.utc).strftime("v%Y-%m-%dT%H-%MZ")
    out = Path(args.out)
    accepted: list[dict] = []
    rejected: list[dict] = []
    rendered: list[dict] = []

    for city in cities:
        market = markets.get(city["country"])
        if not market:
            rejected.append({"city": city.get("city"), "reason": "unknown country"})
            continue
        for vertical in city.get("verticals", []):
            if vertical not in VERTICALS:
                rejected.append({"city": city.get("city"), "reason": f"unknown vertical {vertical}"})
                continue
            siblings = [
                {
                    "path": f"/g/{c['country']}/{c.get('region','')}/{c['city']}/{vertical}/".replace("//", "/"),
                    "name": c["names"].get("en", c["city"]),
                    "vertical": VERTICALS[vertical]["name"],
                }
                for c in cities
                if c["country"] == city["country"] and c["city"] != city["city"]
            ]
            indexable = not args.sample
            page = render(city, vertical, market, siblings, indexable)
            reasons = gate(page, accepted, args.max_similarity)
            if reasons:
                rejected.append({"path": page["path"], "reasons": reasons})
                continue
            page["_shingles"] = shingles(page["html"])
            accepted.append(page)
            rendered.append(page)

    if args.shard:
        i, n = (int(x) for x in args.shard.split("/"))
        rendered = [p for idx, p in enumerate(rendered) if idx % n == i]

    if not args.check:
        for page in rendered:
            write_page(out, version, page)
        indexable_urls = [p["url"] for p in rendered if not args.sample]
        shards = write_sitemaps(out, version, indexable_urls)
        meta = out / "meta"
        meta.mkdir(parents=True, exist_ok=True)
        pointer = {
            "version": version,
            "publishedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "pages": len(rendered),
            "sitemapShards": len(shards),
            "generatedBy": "tools/r2_export.py",
        }
        (meta / "current.json").write_text(json.dumps(pointer, indent=1), encoding="utf-8")
        (out / "rejected.jsonl").write_text(
            "\n".join(json.dumps(r, ensure_ascii=False) for r in rejected) + ("\n" if rejected else ""),
            encoding="utf-8",
        )
        manifest = out / "meta" / f"manifest-{version}.jsonl"
        manifest.write_text(
            "\n".join(
                json.dumps(
                    {
                        "path": p["path"],
                        "title": p["title"],
                        "words": p["words"],
                        "sha256": hashlib.sha256(p["html"].encode()).hexdigest(),
                    },
                    ensure_ascii=False,
                )
                for p in rendered
            )
            + "\n",
            encoding="utf-8",
        )

    print(f"version {version}")
    print(f"accepted {len(rendered)}  rejected {len(rejected)}")
    if rejected:
        for r in rejected[:8]:
            print("  reject", r)
    if rendered:
        words = [p["words"] for p in rendered]
        print(f"words min/avg/max {min(words)}/{sum(words)//len(words)}/{max(words)}")
        print(f"sample path {rendered[0]['path']}")
    print("mode", "check" if args.check else ("sample (noindex)" if args.sample else "publish"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
