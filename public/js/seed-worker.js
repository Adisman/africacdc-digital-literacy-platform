// Makes the synthetic people of the demonstration in a second thread, so that the first page can be used meanwhile (see api.js).
import { MemStore } from './store.js';
import { makeEnv } from './env.js';
import { lightStarter, newDemo } from './seed.js';
onmessage = (e) => { try { const { cur, catalog, env } = e.data; postMessage({ data: newDemo(new MemStore(), makeEnv(env), lightStarter(cur, catalog)).dump() }); } catch (x) { postMessage({ error: String(x && x.message) }); } };
