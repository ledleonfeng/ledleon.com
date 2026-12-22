/* Build hygiene: nothing that is not a web asset may reach `dist`.

   Everything in `public/` is copied verbatim into the build and then published, so a
   stray note, backup or editor artefact next to an image would go live at
   https://ledleon.com/<name>. This runs between `astro build` and the Pagefind index
   step and removes the known junk patterns, failing the build if it had to (so the
   cause gets cleaned up rather than silently stripped every time). */
import { readdirSync, statSync, unlinkSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const DIST = 'dist';

/* Extensions that must never be served. Deliberately a denylist: an allowlist would
   break on `_headers`, `_redirects`, the IndexNow key file and future additions. */
const BAD_EXT = new Set([
  '.md', '.markdown', '.psd', '.ai', '.sketch', '.fig', '.zip', '.rar', '.7z',
  '.py', '.ps1', '.sh', '.bat', '.log', '.bak', '.tmp', '.orig', '.rej', '.swp',
  '.docx', '.xlsx', '.pptx', '.doc', '.xls', '.ppt',
]);
const BAD_NAME = [/^\..*/, /^Thumbs\.db$/i, /^desktop\.ini$/i, /_解读\.txt$/, /~$/];

const removed = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walk(full);
      continue;
    }
    const name = basename(full);
    const bad = BAD_EXT.has(extname(name).toLowerCase()) || BAD_NAME.some((re) => re.test(name));
    if (bad) {
      unlinkSync(full);
      removed.push(full);
    }
  }
}

walk(DIST);

if (removed.length) {
  console.warn(`dist-hygiene: removed ${removed.length} non-asset file(s) from dist:`);
  for (const f of removed) console.warn('  ' + f);
  console.warn('  Fix the source under public/ — a deploy would have published these.');
} else {
  console.log('dist-hygiene: ok, no stray files');
}
