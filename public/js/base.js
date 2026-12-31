// Texts, data and marks of THIS version, and loading them over a weak connection.
// A published version lives in a folder of its own (server/version-folder.js), so a browser never mixes files of two versions.
export const asset = (p) => new URL('../' + p, import.meta.url).href;
/** Files in the folder of a version never change: the copy in the browser is always right. */
const FOLDER = (/\/(v[\w.]+-[0-9a-f]{7,})\/js\//.exec(import.meta.url) || [])[1];
export const FIXED = !!FOLDER;
/** Name of the store for work without a connection, the same as in sw.js. */
export const STORE = 'dlp-' + FOLDER;
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
/** Loads a file of this version. If the connection fails, it tries again after 0.5, 1.5 and 3.5 seconds before it gives up. */
export async function getJson(path, { low = false, pauses = [500, 1500, 3500] } = {}) {
  for (let k = 0; ; k++) {
    try { const r = await fetch(asset(path), { cache: FIXED ? 'force-cache' : 'no-cache', ...(low ? { priority: 'low' } : {}) }); if (r.ok) return await r.json(); throw Object.assign(new Error(`${path} ${r.status}`), { status: r.status }); } catch (e) {
      if ((e.status && e.status < 500 && e.status !== 408 && e.status !== 429) || k >= pauses.length) throw Object.assign(e, { net: !e.status || e.status >= 500 });
      await wait(pauses[k]);
    }
  }
}
