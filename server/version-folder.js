// One address for each version. Program, styles, marks, texts and data are published under v<version>-<id>/. So a browser never
// mixes files of two versions, and a file that was loaded once never has to be asked for again.
//   Node server:  does this by itself in production (server/index.js)
//   static pages: node server/version-folder.js public 1a2b3c4   (step in .github/workflows/pages.yml)
import { readFileSync, writeFileSync, readdirSync, cpSync, existsSync } from 'node:fs'; import { join } from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';

export const OWN = ['js', 'css', 'brand', 'locales', 'data'];
export const stampHtml = (s, tag) => s.replace(/((?:href|src)=")((?:js|css|brand)\/)/g, `$1${tag}/$2`);
export const stampSw = (s, tag) => { if (!s.includes("const BASE = '';")) throw new Error('sw.js has no BASE'); return s.replace("const BASE = '';", `const BASE = '${tag}/';`); };
const files = (d, p = '') => readdirSync(join(d, p), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(d, join(p, e.name)) : [join(p, e.name)])).sort();
export const versionOf = () => JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
/** Name of the folder: version and a short number made from the content of all its files. */
export function tagOf(pub, id) { if (id) return `v${versionOf()}-${String(id).toLowerCase().replace(/[^0-9a-f]/g, '').slice(0, 7).padEnd(7, '0')}`; const h = createHash('sha256'); for (const d of OWN) if (existsSync(join(pub, d))) for (const f of files(join(pub, d))) h.update(d + '/' + f + '\n').update(readFileSync(join(pub, d, f))); return `v${versionOf()}-${h.digest('hex').slice(0, 10)}`; }
/** Static pages: copies the files into the folder and points index.html and sw.js to it. The files at the old addresses stay for pages that are still open. */
export function makeFolder(pub, id) { const tag = tagOf(pub, id); for (const d of OWN) cpSync(join(pub, d), join(pub, tag, d), { recursive: true }); for (const [f, fn] of [['index.html', stampHtml], ['sw.js', stampSw]]) writeFileSync(join(pub, f), fn(readFileSync(join(pub, f), 'utf8'), tag)); return tag; }

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) console.log(makeFolder(process.argv[2] || 'public', process.argv[3]));
