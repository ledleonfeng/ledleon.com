"""Build a labelled contact sheet so a batch of product shots can be reviewed at a glance.

    python tools/contact_sheet.py <srcDir> <out.png> [--cols 5] [--thumb 260] [--bg 255]
"""
import os
import sys

from PIL import Image, ImageDraw

def main():
    src, out = sys.argv[1], sys.argv[2]
    cols = 5
    if "--cols" in sys.argv:
        cols = int(sys.argv[sys.argv.index("--cols") + 1])
    thumb = 260
    if "--thumb" in sys.argv:
        thumb = int(sys.argv[sys.argv.index("--thumb") + 1])
    bg = 255
    if "--bg" in sys.argv:
        bg = int(sys.argv[sys.argv.index("--bg") + 1])

    files = sorted(
        f for f in os.listdir(src) if f.lower().endswith((".png", ".webp", ".jpg", ".jpeg"))
    )
    if not files:
        raise SystemExit("no images")
    label_h = 22
    cell_h = thumb + label_h
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * thumb, rows * cell_h), (bg, bg, bg))
    draw = ImageDraw.Draw(sheet)
    for i, name in enumerate(files):
        cx, cy = (i % cols) * thumb, (i // cols) * cell_h
        with Image.open(os.path.join(src, name)) as im:
            im = im.convert("RGBA")
            im.thumbnail((thumb - 8, thumb - 8), Image.LANCZOS)
            if bg == 255:
                flat = Image.new("RGB", im.size, (255, 255, 255))
            else:
                flat = Image.new("RGB", im.size, (24, 30, 38))
            flat.paste(im, (0, 0), im)
            sheet.paste(flat, (cx + (thumb - im.width) // 2, cy + (thumb - im.height) // 2))
            text = os.path.splitext(name)[0][:26]
            draw.text((cx + 6, cy + thumb + 4), text, fill=(0, 0, 0) if bg == 255 else (255, 255, 255))
    sheet.save(out)
    print(f"{len(files)} tiles -> {out} ({sheet.width}x{sheet.height})")


if __name__ == "__main__":
    main()
