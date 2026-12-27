// Renders the platform's animated training videos to MP4 files (English and French) with the same code the in-app
// player uses (public/render.html → js/render.js → player.js renderAt(t)), so a video and its MP4 never drift apart.
// Frames are 1280×720 at 30 fps, captured as JPEG (quality 92) only when the picture changes, and piped to ffmpeg
// (H.264, yuv420p, faststart). Each file is written under a temporary .part.mp4 name and renamed when ffmpeg succeeds.
//
// Usage:  NODE_PATH=$(npm root -g) node scripts/render-videos.mjs [--only v-d-entry,x-offline] [--lang en,fr] [--crf 27] [--jobs 2] [--missing]
//         --missing renders only files that do not exist yet (to resume an interrupted run).
// Needs:  Playwright with Chromium, and ffmpeg on the PATH.   Output: public/media/videos/<lang>/<id>.mp4 + manifest.json
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { readFile, readdir, mkdir, rename, stat, writeFile, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = fileURLToPath(new URL('../public/', import.meta.url));
const OUT = join(ROOT, 'media', 'videos');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const LANGS = arg('lang', 'en,fr').split(','), CRF = arg('crf', '27'), JOBS = +arg('jobs', '2'), ONLY = arg('only', '');
const FPS = 30, W = 1280, H = 720;

// minimal static server for public/ (the renderer page loads ES modules, CSS and locale files)
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const server = createServer(async (req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  if (p.includes('..')) { res.writeHead(400).end(); return; }
  try { const body = await readFile(join(ROOT, p || 'index.html')); res.writeHead(200, { 'content-type': MIME[extname(p)] || 'application/octet-stream' }).end(body); } catch { res.writeHead(404).end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
const probe = await browser.newPage();
await probe.goto(base + 'render.html?v=x-offline&lang=en'); await probe.waitForFunction(() => window.__renderReady);
const durs = await probe.evaluate(async () => { const m = await import('./js/player.js'); return Object.fromEntries([...m.VIDEOS, ...m.AVIDEOS].map((v) => [v.id, m.makeVideo(v.id).dur])); });
let ids = Object.keys(durs);
await probe.close();
if (ONLY) ids = ids.filter((id) => ONLY.split(',').includes(id));
const queue = LANGS.flatMap((lang) => ids.map((id) => ({ id, lang }))).filter(({ id, lang }) => !process.argv.includes('--missing') || !existsSync(join(OUT, lang, `${id}.mp4`)));
console.log(`Rendering ${queue.length} videos (${ids.length} × ${LANGS.join('+')}), crf ${CRF}, ${JOBS} at a time`);

async function render(page, { id, lang }) {
  const t0 = Date.now(); await mkdir(join(OUT, lang), { recursive: true });
  const final = join(OUT, lang, `${id}.mp4`), part = join(OUT, lang, `${id}.part.mp4`);
  await page.goto(`${base}render.html?v=${id}&lang=${lang}`); await page.waitForFunction(() => window.__renderReady);
  const dur = await page.evaluate(() => window.__video.dur), frames = Math.ceil(dur * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', CRF, '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-r', String(FPS), part], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, bad) => ff.on('close', (code) => (code === 0 ? ok() : bad(new Error(`ffmpeg exited ${code} for ${lang}/${id}`)))));
  const write = (buf) => new Promise((ok) => (ff.stdin.write(buf) ? ok() : ff.stdin.once('drain', ok)));
  let lastKey = null, jpeg = null, shots = 0;
  for (let f = 0; f < frames; f++) {
    const key = await page.evaluate((t) => window.__video.renderAt(t), f / FPS);
    if (key !== lastKey || !jpeg) { jpeg = await page.screenshot({ type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: W, height: H } }); lastKey = key; shots++; }
    await write(jpeg);
  }
  ff.stdin.end(); await done; await rename(part, final);
  const bytes = (await stat(final)).size;
  console.log(`  ${lang}/${id}.mp4  ${dur.toFixed(1)} s  ${(bytes / 1048576).toFixed(2)} MB  (${shots}/${frames} frames drawn, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  return { key: `${lang}/${id}.mp4`, bytes, dur: Math.round(dur * 10) / 10 };
}

const results = [];
await Promise.all(Array.from({ length: Math.min(JOBS, queue.length) }, async () => {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.error('page error:', e.message));
  for (let job = queue.shift(); job; job = queue.shift()) {
    try { results.push(await render(page, job)); } catch (e) { console.error(e.message); process.exitCode = 1; try { await unlink(join(OUT, job.lang, `${job.id}.part.mp4`)); } catch {} }
  }
  await page.close();
}));
await browser.close(); server.close();

// manifest: the player shows a download link only for files listed here — every finished MP4 on disk
const mpath = join(OUT, 'manifest.json'), manifest = { generated: new Date().toISOString(), fps: FPS, size: `${W}x${H}`, files: {} };
for (const lang of ['en', 'fr', 'pt', 'ar']) {
  let names = []; try { names = await readdir(join(OUT, lang)); } catch { continue; }
  for (const n of names.sort()) { if (n.endsWith('.part.mp4')) { await unlink(join(OUT, lang, n)); continue; } const id = n.replace(/\.mp4$/, ''); if (!n.endsWith('.mp4') || !durs[id]) continue; manifest.files[`${lang}/${n}`] = { bytes: (await stat(join(OUT, lang, n))).size, dur: Math.round(durs[id] * 10) / 10 }; }
}
await writeFile(mpath, JSON.stringify(manifest, null, 1) + '\n');
const total = Object.values(manifest.files).reduce((a, f) => a + f.bytes, 0);
console.log(`Done: ${results.length} rendered; manifest lists ${Object.keys(manifest.files).length} files, ${(total / 1048576).toFixed(1)} MB in total.`);
