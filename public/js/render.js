// Frame renderer used by scripts/render-videos.mjs to export MP4 files: render.html?v=<video id>&lang=<en|fr>
// mounts one video on a 1280×720 stage and exposes renderAt(t). Not linked from the app.
import { initI18n } from './i18n.js';
import { makeVideo } from './player.js';

const p = new URLSearchParams(location.search);
await initI18n(p.get('lang') || 'en');
const v = makeVideo(p.get('v'));
const host = document.getElementById('stage');
if (!v) host.textContent = 'Unknown video';
else { v.mount(host); v.renderAt(0); window.__video = { dur: v.dur, renderAt: (t) => v.renderAt(t) }; }
window.__renderReady = true;
