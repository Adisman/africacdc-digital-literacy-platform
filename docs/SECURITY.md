# Security notes

## Controls

| Control | Implementation |
|---|---|
| Passwords | scrypt with a salt per user, at least 10 characters, check against common passwords, change enforced after an administrator sets one |
| Two-step verification | TOTP (RFC 6238) and eight recovery codes that work once. Required for all administrators, coordinators and course managers (`MFA_REQUIRED_ROLES`) |
| Sessions | Signed cookie `HttpOnly; SameSite=Strict; Secure`, at most 8 hours, 30 minutes without activity, invalid after a password change |
| Guessing passwords | Five failures lock an account for 15 minutes; limit of failures per address; same answer for an unknown person and a wrong password |
| Overload | Limits of requests per address and per account; limits for the size of a request |
| Forged requests, foreign scripts | Own header and origin check for every change; strict content security policy without inline scripts; all texts are escaped by the templates |
| Transport | TLS 1.3 only in the supplied Caddy configuration, HSTS |
| Data at rest | AES-256-GCM for names, email, telephone, certificate holders, notes, assignment texts, comments, contacts of institutions and uploaded files. Encrypt the disk as well |
| Rights | Checked on the server for every route. People see only their country, institution, facility or cohort |
| Audit | Log with a chain of hashes for sign-ins, administration, grading, publishing, answer keys and reports. *Audit & system* checks the chain |
| Privacy | Groups below five people are hidden in statistics; the public certificate check shows a shortened name |

## The academy

| Risk | Control |
|---|---|
| Learners get the answers | On the server, course files, exam pools and answer keys are never delivered as files. Learners receive questions without answers. After a failed final assessment they see the modules to revise, not the answers |
| Printed answer keys | Not in the public folder and not in the repository. Trainers and content staff only; every opening is logged |
| A course is changed without control | Drafts, checks, a second person for approval, archived versions, log |
| Dangerous text in a course | The text format has no HTML. Everything is escaped; links must be http, https or internal |
| Dangerous uploads | List of allowed types, 4 MB per file, delivery as download with `nosniff`. There is no virus scanner: add one on the server or in the firewall if your rules ask for it |
| Formulas in exported tables | Text that begins like a formula gets an apostrophe |
| Real patient data in assignments | Warning on the screen, rule for trainers, synthetic data everywhere |

**The demonstration site and the public repository contain the answers.** The site runs only in the browser, so the questions with their answers must be there, and anybody can read the course files on GitHub. This is fine for demonstrations. For certificates that count, use the server, and decide whether you keep an own private set of final questions: write them in the content studio of your server.

## Tests

- `test/security.test.js`: every route without a session, every staff route as a learner, limits between institutions and countries, and more than 20,000 requests with strange content. The server must never fail.
- `test/server.test.js`, `test/server-academy.test.js`: headers, cookies, forged requests, lockout, two-step verification, files with answers, disguised paths, encryption in the database file, backup and restore, migration.

## Not included: decide before real use

- **Web application firewall.** None is included. Use the one of your data centre.
- **Independent penetration test** and review of the configuration.
- **Data protection assessment** with the authority of each country, including where the server stands.
- **Storage of secrets.** `.env` is simple. A vault is better.
- **Email.** There is none; temporary passwords must be handed over safely.
- **Monitoring and alarms.** The server writes logs, somebody must read them.

Report a weakness to the people who run your server, not in a public issue.
