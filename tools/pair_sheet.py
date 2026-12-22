"""Side-by-side pairs: a site product shot next to the reference cutout.

    python tools/pair_sheet.py <siteImg|dir> <refImg|dir> <out.png> [pairs...]

Each argument after <out.png> is `site-name=ref-name`; with no pairs the two
directories are matched by their file stems. Useful when judging whether a
product photo still shows the right housing, LED count and cable exits.
"""
import os
import sys

from PIL import Image, ImageDraw

THUMB = 420


def open_flat(path, size, bg):
    with Image.open(path) as im:
        im = im.convert("RGBA")
        im.thumbnail(size, Image.LANCZOS)
        flat = Image.new("RGB", size, bg)
        flat.paste(im, ((size[0] - im.width) // 2, (size[1] - im.height) // 2), im)
        return flat


def main():
    site_arg, ref_arg, out = sys.argv[1], sys.argv[2], sys.argv[3]
    pairs = []
    for spec in sys.argv[4:]:
        a, b = spec.split("=")
        pairs.append((a, b))
    if not pairs:
        stems = sorted(
            os.path.splitext(f)[0]
            for f in os.listdir(site_arg)
            if f.lower().endswith((".webp", ".png", ".jpg"))
        )
        pairs = [(s, s) for s in stems]

    def resolve(arg, name, exts):
        if os.path.isfile(arg):
            return arg
        for ext in exts:
            p = os.path.join(arg, name + ext)
            if os.path.exists(p):
                return p
        return None

    cell = (THUMB, THUMB + 24)
    sheet = Image.new("RGB", (cell[0] * 2, cell[1] * len(pairs)), (255, 255, 255))
    draw = ImageDraw.Draw(sheet)
    for i, (site_name, ref_name) in enumerate(pairs):
        s = resolve(site_arg, site_name, [".webp", ".png", ".jpg"])
        r = resolve(ref_arg, ref_name, [".png", ".webp", ".jpg"])
        y = i * cell[1]
        if s:
            sheet.paste(open_flat(s, (THUMB, THUMB), (16, 22, 30)), (0, y))
        if r:
            sheet.paste(open_flat(r, (THUMB, THUMB), (255, 255, 255)), (THUMB, y))
        draw.text((6, y + THUMB + 4), f"site: {site_name}", fill=(0, 0, 0))
        draw.text((THUMB + 6, y + THUMB + 4), f"ref: {ref_name}", fill=(0, 0, 0))
    sheet.save(out)
    print(f"{len(pairs)} pairs -> {out} ({sheet.width}x{sheet.height})")


if __name__ == "__main__":
    main()
