@course bahmni-301
academy: openmrs
code: BAH 301
level: 3
levelname: Level 3 · Deployment and operations
title: Deploying and Operating Bahmni
difficulty: Advanced
version: Bahmni Standard and Lite 1.x with Docker Compose (bahmni-docker repository, December 2026)
reviewed: December 2026
tags: Bahmni, Docker Compose, profiles, deployment, MySQL, PostgreSQL, security, backup, upgrade, troubleshooting
professions: ict, other
summary: Install Bahmni with Docker Compose, prepare it for production, look after its databases, secure it, upgrade it and repair it.
description: Bahmni connects several systems, so it needs more care than a single application. In this course you install Bahmni Lite or Standard with Docker Compose, choose the right profiles, prepare a production server, and look after MySQL and PostgreSQL databases. You learn to secure the services, to save all data and files, to upgrade in a safe order, and to find the reason when one of fifteen services does not answer.
audience: System administrators and technical implementers who install and operate Bahmni.
prereq: BAH 201 or a good understanding of the Bahmni services; Linux command line and Docker basics, or the course OMRS 301; A server or a computer with at least 16 GB of memory for the optional installation of Bahmni Standard
icon: ⚙️

@intro
With a single application the question is "Does it run?". With Bahmni the question is "Which part does not run, and what does the hospital notice?". When the billing service stops, clinicians can still work, but the pharmacy cannot sell. When the image archive is full, X-rays fail on Tuesday and the rest looks normal. An administrator of Bahmni needs a map, a routine and calm hands.

This course gives you the three. The installation uses the official Docker Compose files. The examples follow Mandi District Hospital, which begins with the medical record and adds laboratory, billing and imaging later. The general topics of a server, such as disk space, certificates or the 3-2-1 rule for backups, are explained in more detail in the course OMRS 301. Here you learn what is special when many systems share one hospital.

@outcomes
- Choose between Bahmni Lite and Standard and estimate the resources
- Install Bahmni with Docker Compose and select profiles
- Prepare a production server with own images, passwords and certificates
- Administer the MySQL and PostgreSQL databases of Bahmni
- Secure services, accounts and connections
- Back up and restore databases and file volumes together
- Upgrade Bahmni with a rehearsal and a way back
- Find and solve typical failures in a system of many services

@competencies
- Describes the effect of a stopped service on patient care
- Keeps all databases and files of one point in time together
- Works with fixed versions and documented settings
- Tests recovery and upgrades before they are needed
- Leads an incident with clear steps and clear messages

@module Install and deploy
From the first start on a test machine to a server that a hospital can trust.

@lesson Install Bahmni with Docker Compose | 50 | Installation
obj:
- Choose Lite or Standard and plan the hardware
- Start Bahmni with the script or with Docker Compose
- Select services with profiles

### Lite or Standard?

| Question | Lite | Standard |
|---|---|---|
| Size of the facility | Clinic or health centre | Hospital |
| Laboratory | Simple entry of results | OpenELIS with samples and validation |
| Billing and stock | Crater, billing only | Odoo with purchase and stock |
| Images | Upload of files | Archive dcm4chee |
| Memory, rough guide | 8 to 16 GB | 16 to 32 GB |

The numbers are a guide for planning. Measure with your own load. Many hospitals start with Standard but switch on only a part of the services.

### The repository
```bash
git clone https://github.com/Bahmni/bahmni-docker.git
cd bahmni-docker/bahmni-standard
cat .env
```
There are two folders, `bahmni-lite` and `bahmni-standard`. Each has a `docker-compose.yml`, a file `.env` with the settings, and the script `run-bahmni.sh`. The script shows a menu: start, stop, logs, status, update of images, restart of one service, and reset. **Be careful with reset. It deletes all volumes, and with them all data.**

The file `.env` contains the versions of all images, the names and passwords of the databases, and the mail settings. The file `.env.dev` uses the newest development images. Never use it for a hospital.

### Profiles
The variable `COMPOSE_PROFILES` decides which services start:

| Profile | Starts |
|---|---|
| `emr` | OpenMRS, clinical apps, appointments, documents, forms |
| `openelis` | Laboratory |
| `odoo` | Billing and stock |
| `pacs` | Image archive and its connection |
| `reports` | Reports service |
| `bahmni-standard` | All parts of Standard together |
| `metabase`, `bahmni-mart` | Analysis with flat tables and dashboards |

You can combine profiles, for example `COMPOSE_PROFILES=emr,reports`. This is useful when the hospital introduces the parts step by step.

### First start
```bash
docker compose up -d
docker compose ps
docker compose logs -f openmrs
```
The first start needs several minutes, because the databases are prepared. Open `https://localhost/bahmni/home`. The browser warns about the certificate, because the installation contains a certificate that was made only for tests. The example data has known passwords. This is correct for a test and dangerous for everything else.

::diagram flow | From the repository to the first sign-in
Clone the repository > Choose the folder: Lite or Standard
Choose the folder > Set the profile in .env
Set the profile in .env > Pull the images
Pull the images > Start: docker compose up -d
Start > Check the state: docker compose ps
Check the state > Open the home page
* Pull the images: Several gigabytes, so prepare them before a training.
* Check the state: Databases must be healthy before the applications answer.
::

::steps Install Bahmni for evaluation
1. Prepare a machine with enough memory and at least 60 GB of free disk space.
2. Install Docker Engine 20.10 or newer with the Compose plugin.
3. Clone the repository and change into the folder that you need.
4. Set `COMPOSE_PROFILES` in `.env`.
5. Get the images with `docker compose pull`.
6. Start with `docker compose up -d`, and watch the state with `docker compose ps`.
7. Open the home page and sign in with the account from the documentation.
8. Write down the versions from the `.env` file.
::

::lab bahmni-local-docker

::example Everything at once
A clinic with one doctor installs Bahmni Standard with all profiles on a computer with 8 GB of memory. The system needs 40 seconds for each page, and the image archive restarts again and again. The team thinks that Bahmni is slow. Then they compare their needs with the table: no image archive, no stock system, a small laboratory. With Bahmni Lite the same computer answers in less than two seconds.
::

::exercise Choose the profiles
A hospital with 80 beds starts in three phases. Phase 1: registration and outpatient clinic. Phase 2: laboratory. Phase 3: billing, stock and digital X-ray. Which profiles do you use in each phase? What do you check before each new phase?
::answer
Phase 1: `emr,reports`. Phase 2: `emr,reports,openelis`. Phase 3: `emr,reports,openelis,odoo,pacs`, or simply `bahmni-standard`. Before each phase check the free memory and the disk space, the master data (tests before phase 2, products and prices before phase 3), the accounts and training of the new users, the backup of the new databases and files, and the exchange with a training patient. Patients who were registered in phase 1 must also reach the new systems, so plan how the old events are read, and test this on a copy.
::

::check
? What does the profile decide?
* Which services are started
- Which patients are visible
- The colour of the home page
> Profiles select parts of the Compose file.

? Which menu entry of the script is dangerous in production?
* Reset, because it deletes the volumes
- Status
- Logs
> The volumes contain all databases and files.
::

::summary
- Lite is for clinics, and Standard is for hospitals.
- The settings and versions are in `.env`.
- Profiles start only the services that you need.
- The example passwords and the test certificate are not for production.
::

::read bahmni-docker, docker, bahmni-wiki

@lesson Prepare a production deployment | 50 | Deployment; Production Deployment
obj:
- Build and version the own configuration image
- Replace default passwords, certificates and settings
- Plan start, stop and monitoring of the services

### A production folder
Create a private repository for the installation of your hospital. It contains the Compose file of one fixed Bahmni release, a file `.env.example` without passwords, your scripts for backup, and the documentation. The real `.env` lies only on the server and in the secret store.

### Own configuration image
Your changes from the course BAH 201 are in a configuration repository. Build an image from it with a version, for example `registry.example/mandi-config:1.4.0`, and use this image for the service `bahmni-config`. In this way the server always has a defined version, and you can return to an earlier one.

### Settings that must change

| Setting | Why |
|---|---|
| All passwords in `.env`, also those for the exchange between systems | The default values are public |
| The accounts in OpenMRS, OpenELIS and Odoo that were delivered with the example data | Everybody knows them |
| The database images with example data | Start with a clean database, without demonstration patients |
| The certificate of the proxy | Browsers must trust it |
| `TZ` | Set the time zone of the hospital, for example `Africa/Nairobi` |
| `RESTART_POLICY` | Services should start again after a power failure |
| Java memory for OpenMRS | The default may be too small for a hospital |

The exchange accounts are used on both sides. If you change the password of the account for the feed in OpenMRS, change it in the settings of the reading service too. Otherwise the exchange stops without a message on the screen.

### Certificate
The proxy can use your own certificate. Mount the folder with the certificate and the key into the proxy container, as shown by the example line in the Compose file. Check the date of expiry and write it into the calendar.

### Test the restart
A hospital loses power. Test what happens. Restart the server on purpose, before the go-live, and measure the time until the first sign-in works. Check that all services came back, and in particular the databases before the applications.

### Watch the services
`docker compose ps` shows the state. For a hospital, add an automatic check of the most important addresses, the disk space, the memory, and the age of the last event that each system has read. The Compose file is prepared to send logs to Loki, so that you can search all logs in one place with Grafana.

::diagram layers | The layers of a production installation
Entry: Proxy with a trusted certificate
Applications: OpenMRS | OpenELIS | Odoo | Reports | Images
Data: MySQL | PostgreSQL | File volumes
Configuration: Own image with a version | .env with secrets
Operation: Backup | Monitoring | Logs | Documentation
* Configuration: Without a version, nobody can say what is running.
::

::steps Turn a test installation into a production installation
1. Create a private repository with the Compose file of a fixed release.
2. Build the configuration image with a version number, and use it.
3. Write new passwords for all databases, applications and exchange accounts.
4. Start with a clean database, and load the master data.
5. Install the certificate and check it in two browsers.
6. Close all ports except 80 and 443.
7. Restart the server, and measure the time until the sign-in works.
8. Set up backup and monitoring, and test both.
::

::example The demonstration patients
A month after the go-live, a clinician finds a patient named "Test Patient Two" with a real blood group. A look into the database shows 38 demonstration patients from the example images. Some have been used for real entries, because their names were similar. The clean-up takes two weeks. The team now has one line in the checklist of the go-live: "Number of patients before the first day: 0".
::

::exercise Order the work
You have ten days until the go-live. Bring these tasks into an order: certificate, restore test, training accounts removed, passwords changed, configuration image built, restart test, monitoring, clean database, final backup.
::answer
A possible order: (1) configuration image built, because everything else is tested with it. (2) Clean database with master data. (3) Passwords changed in all places, then a test of the exchange. (4) Certificate. (5) Monitoring. (6) Restart test. (7) Backup and restore test. (8) Training accounts and training patients removed. (9) Final backup directly before the first day. Passwords come before the exchange test, because a wrong password is found there. The final backup is last, so that you can return to the clean state.
::

::check
? The password for the feed account was changed only in OpenMRS. What is the effect?
* The other systems can no longer read new patients and orders
- All users must sign in again
- Nothing
> The reading services need the same password.

? Why do you build your own configuration image?
* To know and repeat the exact version of the configuration
- To make the server faster
- To hide mistakes
> An image with a version can be installed again at any time.
::

::summary
- Use a fixed release and an own configuration image with a version.
- Change all default passwords on both sides of each connection.
- Start with a clean database and a trusted certificate.
- Test the restart before the first real day.
::

::read bahmni-docker, bahmni-wiki, letsencrypt, docker

@quiz
? A clinic needs registration, consultation, simple results and simple bills. Which choice is good?
* Bahmni Lite
- Bahmni Standard with all profiles
- Only the image archive
- Two separate Standard installations
> A smaller system is easier to operate.

? Which file contains the versions of the images?
* .env
- README.md
- dashboard.json
- The browser cache
> Fixed versions make the installation repeatable.

? Which things must be different in production and in a test installation?
* Passwords
* Certificate
* Demonstration data
- The names of the services
- The Docker commands
> Test values are public.

? Match the profile with the function.
emr == Medical record and clinical apps
openelis == Laboratory
odoo == Billing and stock
pacs == Images
> Combine them in COMPOSE_PROFILES.

? After a power failure all services should start again without a person.
= true
> The restart policy and a tested start order make this possible.

? The file .env.dev uses the newest development images. Where may you use it?
* On a development or test machine
- In a hospital, because newer is better
- On the server of the ministry
- Nowhere
> Development images change without warning.

@module Data and protection
Bahmni has several databases of two kinds, and files beside them. All of them need care and protection.

@lesson Database administration for Bahmni | 45 | Database Administration
obj:
- Name the databases and their content
- Do routine checks in MySQL and PostgreSQL
- Handle large tables and slow queries

### Five databases, two families

| Service | Family | Content |
|---|---|---|
| `openmrsdb` | MySQL | Patients, visits, observations, orders, roles, feed |
| `openelisdb` | PostgreSQL | Samples, tests, results |
| `odoodb` | PostgreSQL | Bills, products, stock |
| `reportsdb` | MySQL | Queued reports |
| `pacsdb` | PostgreSQL | Index of the images. The images themselves are files |

### Look into a database
```bash
docker compose exec openmrsdb mysql -u root -p openmrs
docker compose exec openelisdb psql -U clinlims -d clinlims
docker compose exec odoodb psql -U odoo -d odoo
```
Size of the largest tables in PostgreSQL:

```sql
SELECT relname, pg_size_pretty(pg_total_relation_size(relid)) AS size
FROM pg_catalog.pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC LIMIT 10;
```
In MySQL you use `information_schema.tables`, as in the course OMRS 301.

### What grows?
In OpenMRS, the tables `obs` and `orders` grow with the work. The tables of the event feed grow too, because every change is an event. In the image archive the files grow, not the database. One X-ray can have 10 to 30 MB, and a CT examination several hundred. Calculate: 40 images per day of 20 MB are about 290 GB per year.

### Care
- **PostgreSQL** cleans old row versions with *autovacuum*. Do not switch it off. If a table is much larger than its content, look at its settings.
- **MySQL** profits from a large buffer pool. Look at the slow query log.
- Do not change data with SQL, in none of the systems. A changed stock in Odoo or a changed result in OpenELIS without a trace is worse than a wrong value, because nobody can explain it.
- Do not upgrade the main version of a database without the instructions of the Bahmni release. Data files of PostgreSQL 13 cannot be opened by version 16 without a conversion.

### Identifiers across systems
A patient has a UUID in OpenMRS, and the other systems keep it as an external reference. If you compare systems, compare by this identifier or by the patient identifier, not by the name.

::diagram layers | Databases and files of Bahmni Standard
MySQL: openmrsdb | reportsdb
PostgreSQL: openelisdb | odoodb | pacsdb
Files: Patient photos | Documents | Laboratory uploads | Images | Odoo files
* Files: They are not in the databases, so a database backup alone is not complete.
::

::steps Monthly check of the databases
1. Check the free space of the disk and of the image archive.
2. List the ten largest tables of `openmrsdb`, `openelisdb` and `odoodb`.
3. Compare the size with last month and calculate when the disk will be full.
4. Look at the slow queries in MySQL and at the running queries in PostgreSQL.
5. Count patients in OpenMRS, OpenELIS and Odoo, and explain differences.
6. Check that each service uses its own account and not the main administrator.
7. Write the numbers into the maintenance log.
::

::example The disk that filled with images
Mandi adds a digital X-ray machine. The disk of 500 GB was planned for the databases. After five months it is full, and OpenMRS cannot save. Nobody had calculated the images: 60 per day with 18 MB are about 1 GB per day. The images move to an own disk with 4 TB, and the monitoring now warns at 75% for each disk separately.
::

::exercise Calculate the space
A hospital makes 35 X-rays per day with 15 MB each, and works 300 days a year. How much space do the images need in one year, and in five years? The backup keeps two copies. What do you plan?
::answer
35 × 15 MB = 525 MB per day. 525 MB × 300 = 157,500 MB, about 158 GB per year. In five years this is about 790 GB. With the live data and two copies you need three times this amount, about 2.4 TB in five years, plus a reserve. Plan an own disk or storage for images, a second storage in another place, and a rule for how long images are kept. Ask the ministry for the legal time.
::

::check
? Where are the X-ray images stored?
* As files in the image archive, with an index in its database
- In the table obs
- In the browser of the clinician
> A database backup alone does not contain them.

? Why must you not open data files of PostgreSQL 13 with version 16?
* The format of the files differs between main versions
- The colours are different
- Version 16 has no passwords
> A main version needs a dump and restore or an upgrade tool.
::

::summary
- Bahmni Standard has MySQL and PostgreSQL databases and many files.
- Watch the growth, and plan extra space for images.
- Never correct data with SQL.
- Change main versions of databases only with the release instructions.
::

::read mysql, postgres, bahmni-docker

@lesson Security of a system with many services | 40 | Security
obj:
- Reduce the open ports and services
- Manage human and technical accounts in all systems
- Plan updates and access for support

### Few doors
Only the proxy needs to be reachable. All other services talk inside the Docker network. Check the Compose file for lines with `ports:`. For a developer, it is comfortable to open the port of the database. In a hospital it is a risk. Look from another computer at the open ports of the server, before the go-live and after each upgrade.

Switch off what you do not use. If the hospital has no image archive, do not start the profile. A service that does not run cannot be attacked and needs no memory.

### Accounts in many places
Write a table with all accounts:

| Where | Human accounts | Technical accounts |
|---|---|---|
| OpenMRS and Bahmni | Staff with roles | Exchange, reports |
| OpenELIS | Laboratory staff | Exchange |
| Odoo | Cashiers, pharmacy, store | Exchange |
| Image archive | Radiology, administrator | Machines, integration |
| Databases | Administrator only | One for each application |
| Server | Two administrators with SSH keys | Backup |

When a person leaves, go through all lines. When an administrator leaves, change the technical passwords too.

### Machines in the network
Laboratory machines, X-ray machines and old computers often run old operating systems without updates. Put them into a separate network that can reach only the archive or the laboratory service. DICOM connections often have no password. The archive should accept images only from known machines.

### Updates
Security corrections arrive as new images. Read the release notes and the security page of the project, test, and install. The operating system of the server and Docker need updates too. Plan one fixed evening each month. A fixed date is easier to keep than "when we have time".

### Remote support
A supplier needs access? Give a personal account, only for the time of the work, through a VPN, and with a log. Do not leave a remote control program running on the server.

::diagram layers | Protection from outside to inside
Outside: Firewall | Only 80 and 443 | VPN for support
Network: Clinical computers | Separate network for machines
Proxy: Trusted certificate | HTTPS
Services: Only the needed profiles | Current images
Accounts: One person, one account | Technical accounts with own passwords
Data: Encrypted backup | Logs that somebody reads
* Separate network for machines: Old devices cannot be updated, so limit what they can reach.
::

::steps Review the security of a Bahmni server
1. Check from another computer which ports answer.
2. Compare the running services with the services that the hospital uses.
3. Try the public default passwords of all applications. None may work.
4. Go through the account table and close old accounts in all systems.
5. Check that the machines are in a separate network.
6. Look at the date of the last update of images, server and Docker.
7. Read the list of remote accesses of the last month.
8. Write the findings with a person and a date for each.
::

::example The forgotten billing account
A cashier leaves in March. Her account in the medical record is closed on the same day. In August an audit finds five refunds in the billing system with her name. The account in Odoo was still active, and a former colleague knew the password. The hospital now uses one form for leaving staff with four boxes: medical record, laboratory, billing, archive.
::

::exercise Judge the network plan
"All computers, the X-ray machine, the laboratory analyser with Windows 7, the guest wireless network and the server are in the same network. This is simple." Which three changes do you suggest first?
::answer
(1) Separate the guest wireless network completely. Visitors must not reach the server or any clinical computer. (2) Put the X-ray machine and the analyser into a network for devices, and allow only the connections that they need: to the image archive and to the laboratory service. (3) Put the server into its own network, and allow only the ports 80 and 443 from the clinical computers, and SSH only from the administrators. After that, plan the replacement of the old operating system with the supplier.
::

::check
? Which service should answer from outside of the Docker network?
* Only the proxy
- All databases
- The image archive with an open port for everybody
> Fewer doors mean fewer risks.

? A staff member leaves. What do you do?
* Close the accounts in all systems on the same day
- Close the account in the system with the most data
- Wait until the password expires
> Each system has its own users.
::

::summary
- Open only the proxy, and start only the services that you use.
- Keep one table for all accounts, human and technical.
- Separate old devices and guests from the clinical network.
- Install updates on a fixed day each month.
::

::read nist-csf, bahmni-docker, owasp, docker

@quiz
? Which data is missing if you save only the databases?
* Patient photos
* Scanned documents
* X-ray images
- The list of patients
- The laboratory results
> Files are stored outside the databases.

? 50 images per day with 20 MB each. How many GB is this in 30 days?
# 30 | 30 GB | 29.3
> 50 × 20 MB = 1,000 MB per day, about 30 GB in 30 days.

? The laboratory analyser cannot be updated. What is the best protection?
* A separate network with access only to the laboratory service
- A longer cable
- A new password on the monitor
- A direct connection to the internet for support
> Limit what an old device can reach.

? Match the service with the database family.
openmrsdb == MySQL
odoodb == PostgreSQL
openelisdb == PostgreSQL, laboratory
reportsdb == MySQL, queued reports
> The commands for backup differ between the two families.

? A wrong stock number in Odoo should be corrected with an UPDATE in the database.
= false
> Use a stock adjustment with a reason, so that the history is complete.

? When do you change the passwords of technical accounts?
* When an administrator leaves or a password may be known
- Never
- Only when the server is new
- When the logo changes
> Change them on both sides of the connection.

@module Maintain and repair
The routine work, the upgrade, and the day on which something fails.

@lesson Backup, restore and upgrade | 50 | Maintenance
obj:
- Save databases and files of one point in time
- Restore Bahmni on another server
- Plan an upgrade of a system with many parts

### One backup for all systems
A patient, the sample, the bill and the image belong together. If you restore the medical record of 02:00 and the laboratory of 14:00, results point to orders that do not exist. Save all parts at nearly the same time, and keep them in one folder with a date.

The repository contains scripts: `backup_bahmni_standard.sh` and `restore_bahmni_standard.sh`, and the same for Lite. They write into the folder `backup-artifacts` with a subfolder for the databases of each date and with the files. The backup covers the databases, patient photos, documents, uploaded results, clinical forms, configuration checksums, the files of Odoo and the image archive.

```bash
cd /opt/bahmni/bahmni-standard
./backup_bahmni_standard.sh
ls -lh backup-artifacts/
```
Run the script at night with a timer, copy the result to another machine and another place, and encrypt it. Check the sizes automatically. A database dump that is suddenly much smaller than yesterday is an alarm.

### The restore
Test the restore on another machine at least every three months: same Bahmni version, own `.env`, backup copied, restore script, start, check. Check in each system: one patient of yesterday in the medical record, the same patient with a result in the laboratory, the bill, and one image. Then check the exchange with a new training patient.

### Upgrade
Bahmni releases describe a set of versions that fit together. Do not raise the version of one image alone.

1. Read the release notes of all versions between yours and the target.
2. Compare your Compose file and `.env` with the new ones. New variables are a frequent reason for a failed start.
3. Compare the standard configuration with yours and take over what is new.
4. Restore the backup of production on the staging server and do the upgrade there. Measure the time.
5. Test one path through all systems.
6. Plan the evening with a decision point, and take a backup before.

::diagram flow | One night, one complete backup
Timer at 01:00 > Databases: MySQL and PostgreSQL
Databases > Files: photos, documents, images
Files > Folder with the date
Folder with the date > Check sizes: compare with yesterday
Check sizes > Encrypt and copy: other machine
Encrypt and copy > Other place
Check sizes > Alarm: too small or missing
* Folder with the date: All parts of one night stay together.
::

::video y-backup

::steps Test the restore of Bahmni Standard
1. Prepare a server with the same release and enough disk space.
2. Copy one complete folder of the backup, and check its date and sizes.
3. Write the `.env` file with the passwords of the test server.
4. Run the restore script as described in the documentation of the release.
5. Start the services and wait until all are healthy.
6. Find one patient of the previous day in all systems, with result, bill and image.
7. Register a training patient and check the exchange.
8. Write down the time, delete the data, and record the result.
::

::example The restored hospital without photos
After a disk failure, a hospital restores the databases in 50 minutes. The team is proud. Then the ward asks for the consent forms and the photos of the wounds. They were files, and the own backup script saved only the databases. 11,000 documents are lost. The official script would have saved them. An own script needs the same list of parts, and a test that opens a document.
::

::exercise Why does the start fail?
After an upgrade the service `openmrs` does not start. The log says that the variable `OPENMRS_DB_TYPE` is not set. What happened, and how do you avoid it next time?
::answer
The new Compose file uses a variable that your old `.env` file does not have. Compare the new example file with your file, line by line, for example with `diff`, and add the missing variable with the correct value. Next time do this comparison before the upgrade, on the staging server, and write new variables into your documentation. Do not copy the new example file over your own, because then your passwords and settings are lost.
::

::check
? Why must all databases be saved at nearly the same time?
* The records of the systems refer to each other
- It saves electricity
- MySQL and PostgreSQL demand it
> Different points in time create results without orders and bills without patients.

? What is a sign of a bad backup?
* The file is much smaller than yesterday
- The file has today's date
- The file is encrypted
> Compare the sizes automatically.
::

::summary
- One backup contains all databases and all files of one night.
- Test the restore with a patient who exists in all systems.
- Upgrade the complete release, not single images.
- Compare the new settings with your own before the upgrade.
::

::read bahmni-docker, bahmni-wiki, postgres, mysql

@lesson Troubleshooting and production readiness | 45 | Troubleshooting; Production Deployment
obj:
- Find the failing service with a short sequence of commands
- Judge the effect on patient care and choose the emergency plan
- Judge whether an installation is ready for production

### From the symptom to the service

| Symptom | Look at |
|---|---|
| Nothing opens | `proxy`, server, network |
| Sign-in page opens, but the sign-in fails | `openmrs`, `openmrsdb` |
| Everything works, but orders do not reach the laboratory | Feed, `openelis`, failed events |
| No bills for new prescriptions | `odoo-connect`, `odoo` |
| Images do not open | `dcm4chee`, disk of the archive, viewer |
| Reports never finish | `reports`, `reportsdb`, the SQL of the report |
| A new form is missing | Configuration version, Initializer log |

### Five commands
```bash
docker compose ps
docker compose logs --tail=200 openmrs
docker compose restart odoo-connect
docker stats --no-stream
df -h
```
A restart of one service is often enough. Read the log **before** the restart and save it, because it contains the reason. If the same service needs a restart every week, you do not have a solution but a habit.

### Effect and emergency plan
Not every failure needs paper for the whole hospital. Write a table: if the laboratory system is down, the laboratory uses its paper register, and critical results are called. If billing is down, medicines are given with a paper receipt. If the medical record is down, everybody changes to paper. The table tells each department what to do.

### Ready for production?
Check these points before the first day, and again every six months:

1. Fixed versions, own configuration image, documented settings.
2. All default passwords changed, only the proxy reachable, trusted certificate.
3. Backup of all parts, copied to another place, with a restore test.
4. Monitoring of services, disk, certificate and exchange, with a person who gets the message.
5. A test system with the same version.
6. Two trained administrators and a contact for difficult problems.
7. Paper forms for each department, and an exercise with them.
8. A clean database, trained users and personal accounts.

::diagram flow | From the message to the solution
Message of a user > Which departments are affected?
Which departments are affected? > Emergency plan: start if needed
Emergency plan > Find the service: ps and logs
Find the service > Save the log
Save the log > Restart or correct: one change
Restart or correct > Test with a training patient
Test with a training patient > Inform and write down
* Save the log: After a restart, the reason may be gone.
* Test with a training patient: Through all systems, not only the one that failed.
::

::steps Handle a failure in Bahmni
1. Write down the time, the department and the exact symptom.
2. Decide which departments need the emergency plan, and inform them.
3. Run `docker compose ps`, and look for services that are stopped, unhealthy or restarting.
4. Save the last 500 lines of the log of this service.
5. Check disk and memory.
6. Correct one thing, or restart one service.
7. Test the path of a training patient through all systems.
8. Inform the departments, enter the paper data, and complete the incident record.
::

::lab bahmni-incident

::example The certificate that stopped the laboratory
On Sunday at midnight the certificate expires. On Monday morning all browsers show a warning, and the staff cannot sign in. The administrator restarts all services twice, and nothing changes. A look at the date in the browser gives the answer after 25 minutes. A new certificate is ready in ten minutes. The monitoring now sends a message 30 days, 14 days and 3 days before the date.
::

::exercise Effect and first step
For each case, name the affected departments and your first step: (a) `openelis` is restarting again and again. (b) `odoodb` is unhealthy. (c) The disk of the image archive is full. (d) `openmrs` answers after 40 seconds since this morning.
::answer
(a) Laboratory, and clinicians who wait for results. The laboratory uses the paper register and calls critical results. First step: read the log of `openelis` and check its database. (b) Cashier, pharmacy store and dispensing. Give medicines with paper receipts. First step: log of `odoodb` and disk space. (c) Radiology. Images cannot be stored, but old ones may still open. First step: free or add space, do not delete images without a rule. (d) Everybody, but the work is possible. First step: `docker stats`, running queries and reports, then memory and disk. Decide after 15 minutes whether to change to paper.
::

::check
? What do you save before you restart a service?
* The log
- The logo
- The browser history
> It contains the reason of the failure.

? The billing service is down, but the medical record works. Must the whole hospital change to paper?
* No, only the departments that depend on billing
- Yes, always
- No department needs to do anything
> The emergency plan names the effect for each service.
::

::summary
- Use a table from the symptom to the service.
- Save the log, change one thing, and test through all systems.
- The emergency plan depends on the service that failed.
- Check the readiness before the first day and every six months.
::

::read bahmni-docker, bahmni-wiki, docker, prometheus

@quiz
? Orders do not reach the laboratory, and everything else works. Which services do you check?
* openelis
* The exchange of events between openmrs and openelis
- dcm4chee
- The certificate of the proxy
> The symptom points to one connection.

? A service needs a restart every Monday. What do you do?
* Look for the reason in the saved logs
- Set an alarm for each Monday
- Remove the service from the hospital
- Tell the users to be patient
> A regular restart hides the real problem.

? Which parts belong to a complete backup of Bahmni Standard?
* All databases
* Documents, photos and images
* The .env file and the configuration version
- The monitors of the clinic
- The training videos
> Without the settings and the version, a restore is difficult.

? You raise the version of the image openmrs alone, because a colleague recommends it. What is the risk?
* It may not fit to the other services of the release
- The users will notice a new colour
- The database becomes smaller
- There is no risk
> A release is a tested combination.

? A restore test is successful when the services start without an error.
= false
> It is successful when a real patient of the previous day is found in all systems, with result, bill and image.

? Match the failure with the emergency measure.
Medical record down == All departments change to paper
Laboratory system down == Laboratory register on paper, critical results by phone
Billing down == Paper receipts at the cashier and pharmacy
Image archive full == Radiology stops new images or uses film until space is free
> Prepare the measure before it is needed.

@exam
? Which variable selects the services that start?
* COMPOSE_PROFILES
- TZ
- MAIL_USER
- RESTART_POLICY
> Several profiles can be combined with commas.

? What is the difference between .env and .env.dev in the repository?
* .env uses fixed released images, and .env.dev uses the newest development images
- .env is for Windows
- .env.dev contains patient data
- There is no difference
> Use released images for a hospital.

? A hospital wants to start with registration and consultation only. What do you do?
* Start the profile emr and add others later
- Start everything and tell the staff not to use it
- Install three servers
- Wait until all departments are ready
> Fewer services mean fewer problems in the first weeks.

? Which numbers do you compare to find a problem in the exchange?
* Orders in the medical record and samples in the laboratory
* Validated results and results on the dashboards
- Beds and windows
- Users and printers
> Large differences show where events are missing.

? The database of the laboratory uses PostgreSQL. Which program opens it on the command line?
* psql
- mysql
- git
- nginx
> MySQL databases are opened with the program mysql.

? 60 images per day with 25 MB each are stored on 250 days a year. How many GB is this per year?
# 375 | 375 GB | 366
> 60 × 25 = 1,500 MB per day, and 1.5 GB × 250 = 375 GB.

? Docker Compose shows openmrsdb as unhealthy. What will users notice?
* They cannot sign in or save in the medical record
- Only the X-ray images are missing
- Only the bills are missing
- Nothing
> The medical record depends on this database.

? The menu entry reset of run-bahmni.sh is a good way to solve a slow system in production.
= false
> It deletes all volumes, and with them all data.

? Which steps come before an upgrade of production?
* Rehearsal on staging with a full copy
* Comparison of the new settings with the own .env file
* Complete backup
- Deletion of the old configuration
- Change of all patient identifiers
> The rehearsal shows the time and the problems.

? Match the part with its database or storage.
Stock of medicines == odoodb
Laboratory samples == openelisdb
Blood pressure values == openmrsdb
X-ray images == Files of the archive
> Each system keeps its own data.

? A supplier asks for permanent remote access with a shared account. What do you offer?
* A personal account through a VPN for the time of the work, with a log
- The shared account, because it is easier
- The root password by e-mail
- No support at all
> Access must be personal, limited and visible.

? What is the first question in an incident?
* Which departments and patients are affected?
- Who made the mistake?
- When does the contract end?
- Which colour has the error message?
> The effect decides about the emergency plan.

@assignment Operations handbook for Bahmni | 100 | 10
Write the operations handbook for a hospital with 100 beds that uses Bahmni Standard with laboratory, billing and digital X-ray. The handbook must work for a colleague who has never seen your server.

It contains: (1) a map of all services with profile, database, files and the departments that depend on them, (2) the calculation of memory and disk space for three years, including images, (3) the installation from fixed versions with a list of all settings that differ from the default, without real passwords, (4) the account table for human and technical accounts and the form for leaving staff, (5) the backup plan for databases and files and a protocol of a restore test, or of the simulated incident in the lab if you have no server, (6) the monthly routine with checks and limits, (7) an upgrade plan with rehearsal and decision point, (8) a table with the emergency measure for each service, and (9) three worked incidents with commands.

@rubric
- Service map and capacity | 20 | Services, dependencies and departments are correct, and the disk calculation includes images and copies
- Installation and settings | 20 | Versions are fixed, defaults are changed, and another person can repeat the installation
- Security and accounts | 15 | Only necessary doors are open, and all systems are in the account table
- Backup, restore and upgrade | 25 | Databases and files belong to one point in time, and the restore was tested through all systems
- Incidents and emergency measures | 20 | The steps are safe and in order, and each department knows what to do

@checklist Production readiness of a Bahmni server
- All image versions and the configuration version are fixed and documented
- Only the needed profiles are started
- Default passwords are changed in every system and on both sides of the exchange
- Only the ports 80 and 443 answer from the clinical network
- The certificate is trusted and its date is monitored
- The database was clean before the first real patient
- The backup contains all databases and all files of the same night
- A restore was tested with a patient who exists in all systems
- Images have an own disk with a warning limit
- The exchange between the systems is checked every morning
- Every department has an emergency measure for each service
- Two administrators are trained and can reach the secrets

@trainer
Bahmni Standard needs strong machines. Plan at least 16 GB of memory for each group, and copy the images from a local registry or from prepared disks. If you have only small computers, let all groups install Bahmni Lite, and demonstrate Standard on one server with the projector.

The central exercise is the restore. Give each group the backup folder of a prepared hospital with 200 training patients. The groups must find one patient in all systems, with a result, a bill and an image. In the second round, one part of the backup is missing on purpose, and the groups must find out which one.

For the incident session, prepare five failures: a wrong password of the exchange account, a full disk, a stopped `odoo-connect`, an expired certificate and a missing variable in the `.env` file. Rotate the groups, and let each write a message to the hospital staff before they start to repair. Assess the handbook by giving it to another group. Remind everybody that backups of real hospitals must never be used in a training.

@glossary
- Profile: A name in Docker Compose that selects a group of services
- Compose file: The description of all services, networks and volumes
- .env file: The file with versions, passwords and settings of the installation
- Proxy: The service that receives all web requests
- Health check: An automatic test that shows whether a service works
- openmrsdb: The MySQL database of the medical record
- openelisdb: The PostgreSQL database of the laboratory system
- odoodb: The PostgreSQL database for billing and stock
- dcm4chee: The archive for medical images
- Restart policy: The rule that decides whether a service starts again after a stop
- Autovacuum: The automatic cleaning of old rows in PostgreSQL
- Staging: A test server with the same versions and settings as production
- Decision point: The fixed time at which the team decides to continue or to go back
