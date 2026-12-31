# Deployment guide

Two ways to run the platform:

| | Demonstration site | Server |
|---|---|---|
| For | Showing, evaluating, testing | Real training |
| Data | Synthetic, only in the browser of each visitor | Real, in one encrypted database |
| Answers of quizzes | Can be found by a visitor with technical knowledge | Never leave the server |
| Where | GitHub Pages or any web space | Data centre or cloud |

## 1. Demonstration site (GitHub Pages)

The workflow `pages.yml` builds and publishes the folder `public/` after every push to `main`. Once per repository: *Settings → Pages → Source: GitHub Actions*. The site has about 220 MB, most of it documents and videos. GitHub allows 1 GB.

Program, styles, texts and course data are published in a folder of their own for each version, for example `v2.3.0-1a2b3c4/`. So no browser mixes files of an old and a new version, and a file that was loaded once is never asked for again. The server does the same by itself in production. On another web space run `node server/version-folder.js public 1a2b3c4` before copying `public/`.

## 2. Server

### What you need

| | Pilot (up to 500 learners) | Up to 20,000 learners |
|---|---|---|
| Processor and memory | 1 CPU, 1 GB | 2 CPU, 4 GB |
| Disk | 10 GB | 50 GB, more if many files are uploaded |
| System | Linux with Docker, or Node.js 22.5 or newer | the same |
| Network | A domain name, ports 80 and 443 | the same |

There are no other packages and no external services. The server needs no internet connection for its work, except for the certificate of the domain.

### Installation with Docker

```bash
git clone https://github.com/Adisman/africacdc-digital-literacy-platform.git
cd africacdc-digital-literacy-platform
cp .env.example .env
openssl rand -hex 32        # run it twice: SESSION_SECRET and DB_ENCRYPTION_KEY
nano .env                   # secrets, ADMIN_EMAIL, ADMIN_PASSWORD, DOMAIN, BASE_URL
docker compose up -d --build
docker compose logs -f app  # "listening on …"
```

Caddy gets the certificate by itself and speaks TLS 1.3 only. Open the address, sign in as administrator, scan the QR code, store the recovery codes and choose a new password. Continue with the [administrator guide](ADMIN_GUIDE.md).

### Installation without Docker

```bash
NODE_ENV=production SESSION_SECRET=… DB_ENCRYPTION_KEY=… ADMIN_EMAIL=… ADMIN_PASSWORD=… \
TRUST_PROXY=1 DATA_DIR=/var/lib/academy node server/index.js
```

Run it as a service with its own user behind your proxy (Nginx, Caddy, Apache). The proxy must set `X-Forwarded-For` and `X-Forwarded-Proto` and must allow bodies of 20 MB for assignments with files.

The server does not start in production without both secrets, and it refuses `DEMO_DATA=1`.

### Settings

| Setting | Meaning | Default |
|---|---|---|
| `SESSION_SECRET`, `DB_ENCRYPTION_KEY` | Two secrets of 64 hexadecimal characters | none, required |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First administrator, used only for an empty database | none |
| `BASE_URL` | Public address, printed in the QR codes of certificates | |
| `PORT`, `HOST`, `DATA_DIR` | Where the server listens and stores | 8080, 0.0.0.0, `data-store` |
| `TRUST_PROXY` | Number of proxies in front of the server. A firewall in front of Caddy makes it 2 | 0 (compose: 1) |
| `MFA_REQUIRED_ROLES` | Roles that need two-step verification | all administrators, coordinators, course managers |
| `RESTRICTED_DIR` | Folder with the printed answer keys | `restricted/academy` |
| `REQUESTS_PER_MINUTE_PER_ADDRESS`, `REQUESTS_PER_MINUTE_PER_USER` | Limits against overload | 6000, 600 |
| `LOGIN_FAILURES_PER_ADDRESS` | Failed sign-ins in 15 minutes from one address. Per account it is always 5 | 100 |

The limits per address are high on purpose: a training centre often has one address for everybody.

### Printed answer keys

Trainers can always open the answer key on the screen. The PDF files are not in the public repository. Copy them to the server:

```bash
docker compose cp restricted/. app:/data/restricted
```

They are made by `scripts/build-docs.py` and written to `restricted/`.

## 3. Backup and restore

| | How |
|---|---|
| Backup | `docker compose exec app node scripts/backup.js`, every night with cron. It works while the server runs. The file is in `/data/backups` |
| Also possible | *Audit & system → Create backup now* |
| Copy | Move the file to another place, better to another building |
| Keys | Store `SESSION_SECRET` and `DB_ENCRYPTION_KEY` separately from the backup. Without the key, personal data in the backup cannot be read |
| Restore | Stop the application, replace `/data/dlp.sqlite` with the backup, delete `dlp.sqlite-wal` and `dlp.sqlite-shm` if they exist, start again |
| Drill | Restore on a test machine every three months, sign in, open one submitted file |

Example for cron: `15 2 * * * cd /opt/academy && docker compose exec -T app node scripts/backup.js && docker compose cp app:/data/backups/. /mnt/backup/academy/`

## 4. Upgrade from version 1

1. Make a backup and copy it away.
2. `git fetch && git checkout main && git pull`
3. Optional test on a copy, with the two secrets of the server set: `DATA_DIR=/copy node scripts/migrate.js --check`, then without `--check`.
4. `docker compose up -d --build`

At the first start the server writes `pre-migration-v1-<time>.sqlite` and then upgrades the data to schema 2. The upgrade only adds: people, courses, results, credits and certificates stay as they are. It runs once.

**Back to version 1:** stop the application, `git checkout release-1.1.0`, put the pre-migration file back as `dlp.sqlite`, start. Work done after the upgrade is not in this file.

**From 2.0.0 to 2.1.0:** the same steps. There is no change of the database: the new courses appear in the catalogue, and progress, notes, credits and open sessions stay. This was tried with a server of version 2.0.0.

**Next upgrades:** the same steps. Courses that were changed in the studio are in the database and stay.

## 5. Watch the server

| What | How |
|---|---|
| Is it alive? | `GET /healthz` answers `ok`. Docker checks it every 30 seconds |
| Requests | One JSON line per request in the log: time, path, status, milliseconds. Send it to your log system |
| Errors | Status 500 or 429 in the log |
| Disk | Alarm at 80 % |
| Certificate | Caddy renews it by itself; watch the end date from outside |
| Audit | *Audit & system* checks the chain of the audit log |

## 6. Performance

Measured with `node test/load.mjs` on a machine with two processors (December 2026, version 2.1.0 with 45 courses), one process. No request failed; with 20,000 learners the slowest answer took 0.8 second:

| Learners in the database | Active at the same time | Requests per second | Median | 95 % | Memory |
|---|---|---|---|---|---|
| 500 | 100 | 261 | 1 to 2 ms | 5 ms | 150 MB |
| 5,000 | 200 | 516 | 1 to 3 ms | 9 ms | 172 MB |
| 20,000 | 400 | 1,014 | 1 to 3 ms | 55 ms | 220 MB |

One "active" test learner clicks about every second. Real people read for minutes, so these numbers stand for many more learners. The workforce dashboard needs about 0.5 second for 5,000 and 2 seconds for 20,000 learners. The measurement ran on one machine without a real network: repeat it on your server.

One process with one database file is the limit of this design. For more, put static files on a web space for the public (`public/downloads`, `public/media`) and replace `server/store-sqlite.js` by an adapter for PostgreSQL. This adapter is not written.

## 7. What must come from outside

| Need | Why it is not included | What to do |
|---|---|---|
| Web application firewall | Belongs to the data centre | Put it in front of Caddy and set `TRUST_PROXY=2` |
| Email or SMS | No mail server is assumed | Hand out temporary passwords safely. Sending mail needs a small addition and a mail account |
| Real DHIS2, OpenMRS, Bahmni, OpenSRP, CommCare or OpenClinic GA servers for training | Each one needs its own machine and care | The labs are simulated. Voluntary labs explain test installations on the own computer. For workshops, plan a training server per system |
| Video conferences | Outside the platform | Put the link into the training calendar |
| Penetration test, data protection assessment | Must be independent | Order them before real data |
| Learning record store | Optional | The activities can be read as xAPI statements |

## 8. Problems

| Sign | Cause and help |
|---|---|
| "Production requires SESSION_SECRET …" | The secrets are missing in `.env` |
| "DB contains encrypted data …" or the start stops with a decryption error | Wrong `DB_ENCRYPTION_KEY`. Use the key that belongs to this database |
| Everybody gets "too many requests" | `TRUST_PROXY` is wrong, so all people seem to have the address of the proxy |
| "bad_origin" after signing in | The proxy changes the host name. It must pass on `Host` |
| Uploads fail at 1 MB | Limit of the proxy (`client_max_body_size` in Nginx) |
| Old screens after an upgrade | Reload the page once. The offline copy renews itself at the next visit |
