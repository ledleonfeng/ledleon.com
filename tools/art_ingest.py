"""Normalise generated artwork into the site's `public/art/<kind>/` folders.

    python tools/art_ingest.py <kind> <id>=<url> [<id>=<url> ...]
    python tools/art_ingest.py <kind> --from-json batch.json

Every plate is centre-cropped to the kind's aspect ratio, exported as WebP at
1600px and 800px wide, and written next to the page ids that use it. Centre
cropping keeps one visual language: every plate is the same ratio, so the
templates never need per-page geometry.
"""
import io
import json
import os
import sys
import urllib.request

from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'art')

# kind -> (width, height) of the full-size plate
RATIO = {
    'notes': (1600, 800),
    'markets': (1600, 680),
    'series': (1600, 680),
    'pages': (1600, 680),
}


def crop_to(src: Image.Image, size):
    tw, th = size
    scale = max(tw / src.width, th / src.height)
    resized = src.resize((round(src.width * scale), round(src.height * scale)), Image.LANCZOS)
    left = (resized.width - tw) // 2
    top = (resized.height - th) // 2
    return resized.crop((left, top, left + tw, top + th))


def main():
    kind = sys.argv[1]
    size = RATIO.get(kind, (1600, 800))
    pairs = []
    if sys.argv[2] == '--from-json':
        with open(sys.argv[3], encoding='utf-8') as fh:
            pairs = list(json.load(fh).items())
    else:
        for spec in sys.argv[2:]:
            name, url = spec.split('=', 1)
            pairs.append((name, url))

    out_dir = os.path.join(ROOT, kind)
    os.makedirs(out_dir, exist_ok=True)
    for name, url in pairs:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, timeout=90) as resp:
            data = resp.read()
        with Image.open(io.BytesIO(data)) as im:
            im = im.convert('RGB')
            full = crop_to(im, size)
            half = full.resize((size[0] // 2, size[1] // 2), Image.LANCZOS)
            full.save(os.path.join(out_dir, f'{name}.webp'), 'WEBP', quality=82, method=6)
            half.save(os.path.join(out_dir, f'{name}-800.webp'), 'WEBP', quality=80, method=6)
        kb = os.path.getsize(os.path.join(out_dir, f'{name}.webp')) // 1024
        print(f'{kind}/{name}.webp  {size[0]}x{size[1]}  {kb}KB')


if __name__ == '__main__':
    main()
