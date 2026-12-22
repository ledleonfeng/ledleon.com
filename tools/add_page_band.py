"""Drop the shared hero band into page components that have none.

    python tools/add_page_band.py CertificationsPage:certifications GlossaryPage:glossary ...

The band is inserted between the page hero and the first content block, which is
the one place every one of these components agrees on: each starts with a
`<section class="s-hero">` and closes it before its first list or table. The
script is idempotent — a component that already carries `page-band` is skipped.
"""
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', 'components', 'pages')

MARKUP = """
{{
  band && (
    <div class="wrap page-band">
      <img
        src={{band.src}}
        srcset={{band.srcset}}
        sizes="(max-width: 760px) 100vw, (max-width: 1200px) 92vw, 1120px"
        width={{band.width}}
        height={{band.height}}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}}
"""


def patch(name: str, art_id: str) -> str:
    path = os.path.join(ROOT, f'{name}.astro')
    src = open(path, encoding='utf-8').read()
    if 'page-band' in src:
        return f'{name}: already has a band'

    lines = src.split('\n')
    if not lines or lines[0].strip() != '---':
        return f'{name}: no frontmatter, skipped'

    close = next(i for i, ln in enumerate(lines[1:], start=1) if ln.strip() == '---')
    last_import = max(i for i in range(1, close) if lines[i].startswith('import '))

    body = '\n'.join(lines[close:])
    anchor = body.find('</section>')
    if anchor == -1:
        return f'{name}: no hero section, skipped'

    lines.insert(last_import + 1, "import { art } from '../../lib/artwork';")
    close += 1
    lines.insert(close, f"const band = art('pages', '{art_id}', 1600, 680);")

    src = '\n'.join(lines)
    head, tail = src[: src.index('</section>') + len('</section>')], src[src.index('</section>') + len('</section>'):]
    src = head + MARKUP.format() + tail
    open(path, 'w', encoding='utf-8', newline='\n').write(src)
    return f'{name}: band added'


def main():
    for spec in sys.argv[1:]:
        name, art_id = spec.split(':')
        print(patch(name, art_id))


if __name__ == '__main__':
    main()
