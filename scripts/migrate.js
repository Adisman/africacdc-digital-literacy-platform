// Upgrades an existing database to the current schema. The server does the same at every start (with an automatic backup),
// so this script is only needed when you want to test an upgrade first. Usage:
//   DATA_DIR=./data-store node scripts/migrate.js [--check]     --check: report the version, change nothing
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createApp, loadConfig } from '../server/index.js';
import { SCHEMA_VERSION } from '../public/js/academy-core.js';
import { DatabaseSync } from 'node:sqlite';

const cfg = loadConfig({ ...process.env, PORT: '0' }), file = join(cfg.dataDir, 'dlp.sqlite');
if (!existsSync(file)) { console.error(`No database at ${file}`); process.exit(1); }
if (process.argv.includes('--check')) {
  const d = new DatabaseSync(file, { readOnly: true }), t = d.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((x) => x.name); d.close();
  console.log(`${file}: ${t.length} table(s). This release uses schema version ${SCHEMA_VERSION}; the server upgrades older data at its next start and writes pre-migration-*.sqlite first.`); process.exit(0);
}
const app = createApp(cfg); console.log(`Database is at schema version ${(app.db.get('meta', 'schema') || { version: 1 }).version}.`); await app.close();
