@course omrs-301
academy: openmrs
code: OMRS 301
level: 3
levelname: Level 3 · System administrator
title: Installing and Operating OpenMRS 3 in Production
difficulty: Advanced
version: OpenMRS 3 Reference Application 3.x with Docker Compose, MariaDB 10.11, Ubuntu LTS
reviewed: December 2026
tags: installation, Docker, distribution, MariaDB, backup, security, HTTPS, monitoring, troubleshooting, go-live
professions: ict, other
summary: Install OpenMRS 3 with containers, protect and back up the database, monitor and repair the system, and take a facility live.
description: This course is for the person who gets the call when the electronic record does not open. You plan a server, install OpenMRS 3 with Docker Compose, release your own distribution, look after the MariaDB database, and prove that a backup can be restored. You learn to secure the system, to read logs, to solve typical incidents in a calm order, and to prepare a facility for the first day of real use.
audience: System administrators, ICT officers and technical implementers who are responsible for an OpenMRS 3 installation.
prereq: Basic Linux command line (files, permissions, services); OMRS 201 or a good understanding of the OpenMRS parts; A computer with at least 8 GB of memory for the optional local installation
icon: 🖥️

@intro
A clinic that works on paper continues when the electricity fails. A clinic that depends on an electronic record needs a system that is there every morning. This is the work of the administrator. It is mostly invisible, and it becomes visible only when something was forgotten: the backup that was never tested, the disk that filled up on a Friday night, the certificate that expired on a holiday.

In this course you build a production system for Tamba District Hospital step by step. You install it, protect it, watch it, break it on purpose and repair it. The commands are short and are explained. All of them can be tried in the simulated terminals of the labs, and most of them on your own computer with Docker. The aim is not that you know every command by heart. The aim is that you know the order of the steps, and that your runbook contains the rest.

@outcomes
- Plan server, network, power and people for an OpenMRS installation
- Install the OpenMRS 3 Reference Application with Docker Compose
- Build, version and release a distribution
- Administer the MariaDB database of OpenMRS safely
- Make, store and test backups, and calculate how much data can be lost
- Secure accounts, network, secrets and web traffic
- Monitor the system and find the cause of an incident with logs
- Plan upgrades, go-live and support

@competencies
- Installs and documents a system that another administrator can rebuild
- Restores a backup within the agreed time
- Works in a safe order: look, save, change one thing, check
- Handles secrets and patient data according to the policy
- Communicates clearly with clinical staff during an incident

@module Install and release
You start with a plan, install the reference distribution, and then learn how a facility gets its own version.

@lesson Plan and install OpenMRS 3 with containers | 50 | Installation and Deployment
obj:
- Estimate the hardware, network and power that a facility needs
- Start OpenMRS 3 with Docker Compose and check that it is ready
- Explain the most important settings in the environment file

### Plan before you type
Ask five questions first.

1. **How many people work at the same time?** Count the desks, not the staff.
2. **Where will the server stand?** In the facility, in a national data centre, or in a cloud. A local server continues when the internet fails. A central server is easier to maintain.
3. **What happens without electricity?** The server, the switch and the wireless access points need a battery or a solar system.
4. **Who has the keys?** Two people must be able to manage the system.
5. **How long may it be down, and how much data may be lost?** The answers decide the backup plan.

As a starting point for one hospital, the O3 documentation names 4 processor cores, 8 GB of memory and 100 GB of fast disk as a minimum, and recommends 8 cores and 16 GB or more. Images, scanned documents and backups need additional space.

### The parts as containers
A **container** packs a program with everything that it needs. **Docker Compose** starts several containers together from one file.

| Service | Task |
|---|---|
| `gateway` | Nginx. Receives the requests and sends them to the right service |
| `frontend` | Serves the O3 application |
| `backend` | OpenMRS core and modules on Java |
| `db` | MariaDB with all data |

Data that must survive is kept in **volumes**: one for the database and one for the OpenMRS data directory. If you delete a container, the data stays. If you delete the volume, the data is gone.

### The environment file
Passwords and versions belong in a file called `.env` beside the Compose file:

```bash
TAG=3.8.0
OMRS_DB_USER=openmrs
OMRS_DB_PASSWORD=<long random password>
MYSQL_ROOT_PASSWORD=<another long password>
OMRS_ADMIN_USER_PASSWORD=<first password of the admin user>
```

- Use a fixed release number as `TAG`. The value `qa` or `latest` changes without your decision. The number above is an example. Take a release that you have tested.
- Set the administrator password **before the first start**. Without it, the system uses a well-known default.
- Never put the `.env` file into a public repository.

### Is it ready?
The first start takes several minutes, because the backend creates the tables and loads the metadata. The address `/openmrs/health/started` answers with status 200 when the backend is ready. After that you open `/openmrs/spa`.

::diagram flow | The services of an O3 installation
Browser > Gateway: HTTPS, port 443
Gateway > Frontend: /openmrs/spa
Gateway > Backend: /openmrs
Backend > Database: port 3306, internal
Backend > Data volume: files, search index
Database > Database volume: all records
* Gateway: The only service that is reachable from outside.
* Database: Must never be reachable from the internet.
::

::steps Install the reference application for evaluation
1. Install Docker Engine with the Compose plugin on Ubuntu, and check it with `docker compose version`.
2. Get the files of the reference distribution: `git clone https://github.com/openmrs/openmrs-distro-referenceapplication.git`.
3. Choose a release tag and check it out, so that files and images have the same version.
4. Create the `.env` file with the version and strong passwords, and protect it with `chmod 600 .env`.
5. Start the services: `docker compose -f docker-compose.yml up -d`.
6. Watch the backend: `docker compose logs -f backend`.
7. Check the health address: `curl -f http://localhost/openmrs/health/started`.
8. Open `http://localhost/openmrs/spa` and sign in.
::

::lab omrs-local-docker

::example The server under the desk
A health centre buys a good server and places it under the desk in the registration office. It works for five weeks. Then somebody needs a socket for a fan. The database is damaged, because the machine lost its power during a write. The repair takes a day. The new plan contains a small lockable cabinet, a battery that gives 40 minutes, and an automatic shutdown when the battery is low. All three together cost less than one day without the system.
::

::exercise Size the installation
A district hospital has 22 desks with computers, 9 tablets on the wards, an unreliable internet connection and electricity for 16 hours a day. Where do you place the server, and what else do you need?
::answer
A local server is the better choice, because the hospital must work when the internet fails. Use 8 cores, 16 to 32 GB of memory and two mirrored SSD disks of at least 500 GB, so that one disk can fail. Add a battery (UPS) with automatic shutdown, and connect the network switch and the access points to a second one or to the solar system. Store encrypted backups on another machine in another building, and send them to the national data centre when the connection works. Plan a second administrator, and keep one prepared spare computer that can take over from the backup.
::

::check
? Which address tells you that the backend is ready?
* /openmrs/health/started
- /openmrs/spa/login
- /etc/hosts
> The frontend can already be served while the backend is still starting.

? What happens to the data if you remove the database container but keep the volume?
* The data stays in the volume
- The data is deleted
- The data moves to the browser
> Containers can be replaced. Volumes hold the data.
::

::summary
- Plan people, power and network before the hardware.
- Docker Compose starts gateway, frontend, backend and database together.
- Use a fixed release and set strong passwords before the first start.
- Data lives in volumes, so protect the volumes.
::

::read o3-docs, docker, ubuntu, openmrs-wiki

@lesson Build and release your own distribution | 40 | Installation and Deployment; OpenMRS Configuration
obj:
- Describe the files that define a distribution
- Explain a release process with test, staging and production
- Roll back to an earlier version

### Why you need your own version
The Reference Application is a demonstration of what is possible. Your facility needs its own metadata, forms, logo and selection of modules. Keep these in a **distribution repository**. Then everybody can see what is installed, and a server can be rebuilt from the files.

### The files

| File or folder | Defines |
|---|---|
| `distro.properties` | Version of the core, the backend modules and the content packages |
| `configuration/` | Your metadata for Initializer |
| `frontend/spa-assemble-config.json` | The frontend modules and their versions |
| `frontend/spa-build-config.json` | Paths, language and the addresses of the configuration files |
| `docker-compose.yml` and `.env.example` | How the services run. The example has no real passwords |
| `CHANGELOG.md` | What changed in each release, in words that users understand |

The command line tool of O3 collects the frontend modules (`openmrs assemble`) and builds the app shell (`openmrs build`). A build server, for example GitHub Actions, then creates the container images and gives them a version.

### Three environments
- **Development or test**: changes every day, only training patients.
- **Staging**: the same versions and settings as production, with training data. Here the release is tested, and the upgrade is rehearsed.
- **Production**: real patients. Only released versions, at a planned time.

If you can afford only two, combine test and staging. Never test on production.

### Versions and the way back
Give each release a number, such as `tamba-2.4.0`. Never build again with the same number. A **rollback** means that you return to the earlier images. This is easy when only the frontend changed. It is difficult when the new backend changed the database, because an older backend may not understand the new tables. In this case you need the backup from before the update. Write in each release note which of the two cases it is.

::diagram flow | A release on its way to production
Change in Git > Automatic build: tests run
Automatic build > Test server: every change
Test server > Staging: release candidate
Staging > Users test: ten real tasks
Users test > Change in Git: problem found
Users test > Production: accepted, backup taken
Production > Watch for two days: logs and feedback
* Staging: Same versions and settings as production.
* Production: The backup before the update is part of the release.
::

::steps Prepare a release
1. Collect the approved changes and write the change log.
2. Set fixed versions for all modules and give the release a number.
3. Build the images, and push them to the registry with this number.
4. Install the release on staging, starting from a recent copy without real patient data.
5. Let two users do the ten most important tasks.
6. Write the rollback plan and name the person who decides.
7. Take a backup of production, change the `TAG`, and start the services.
8. Do the short check of the ten tasks, and inform the users.
::

::example The word "latest"
A hospital uses the tag `latest`, because "we always want the newest version". After a power failure the server starts again and downloads a new image during the night. In the morning the laboratory page looks different, and one form does not open. Nobody made a decision, and nobody was informed. Since then the file contains a number, and a new number needs two signatures: one from ICT and one from the clinical lead.
::

::exercise Is a rollback possible?
Release 2.5.0 contains a new logo, a changed form and a newer version of the queue module that adds a column to the database. After two hours the queue page fails. What do you do?
::answer
First decide with the clinical lead whether the work can continue without the queue page. If the error is only in the frontend, you can return to the earlier frontend image and keep the backend. If you must go back with the backend too, the added column may be harmless, but you cannot be sure without a test. The safe way is the backup from before the update, and then the data of the last two hours must be entered again from the paper forms. For this reason the update should happen in a quiet hour, with paper forms ready and with a time limit for the decision, for example 60 minutes.
::

::check
? Why should production never use the tag `latest`?
* The version can change without your decision
- It is slower
- It costs money
> A fixed number makes the installation repeatable.

? When is a rollback difficult?
* When the new version changed the structure of the database
- When only the logo changed
- When it is Monday
> The old backend may not work with the new structure, so you need the backup.
::

::summary
- A distribution repository describes the complete installation.
- Releases have numbers and a change log.
- Staging has the same versions and settings as production.
- The rollback plan is written before the update.
::

::read o3-docs, github-actions, docker

@quiz
? A hospital has electricity for only part of the day. Which measures protect the database?
* A battery with automatic shutdown
* A server in a locked cabinet with its own socket
- Switching the server off by pulling the plug each evening
- A larger monitor
> A clean shutdown before the battery is empty prevents damaged files.

? Which service of the installation should be reachable from outside?
* The gateway only
- The database
- The backend on its own port
- All services
> The gateway handles HTTPS and hides the other services.

? What does `docker compose up -d` do?
* It starts the services of the Compose file in the background
- It deletes all data
- It updates the operating system
- It creates a backup
> The option -d means detached, so the services run in the background.

? The first start of the backend takes several minutes. What is the usual reason?
* It creates the tables and loads the metadata
- The network cable is too short
- The browser is out of date
- The database has too many patients
> Later starts are faster.

? A frontend-only release can normally be rolled back by starting the earlier image.
= true
> The database was not changed.

? Match the file with its content.
.env == Passwords and version of the installation
distro.properties == Versions of the core and backend modules
spa-assemble-config.json == Frontend modules and versions
CHANGELOG.md == What changed in each release
> Everything except the real .env file belongs into the repository.

@module Protect the data
The database holds the history of every patient. This module covers its care, its copies and its protection.

@lesson Database administration | 45 | Database Administration
obj:
- Look at the state and size of the OpenMRS database
- Create accounts with limited rights
- Explain why data is not changed with SQL

### The database in one view
OpenMRS uses MariaDB or MySQL. The largest tables are usually `obs`, `encounter` and `person`-related tables, and some log tables. You can open a client inside the container:

```bash
docker compose exec db mysql -u root -p openmrs
```

Useful questions for a first check:

```sql
SELECT VERSION();
SELECT table_name, ROUND((data_length + index_length)/1024/1024) AS mb
FROM information_schema.tables
WHERE table_schema = 'openmrs' ORDER BY mb DESC LIMIT 10;
SHOW FULL PROCESSLIST;
```
The first shows the version, the second the ten largest tables, and the third what the database is doing now.

### Accounts with limited rights
- `root` is only for administration, never for the application.
- The application uses its own account, which can only use the database `openmrs`.
- Reports use a third account that can only read.

```sql
CREATE USER 'report_ro'@'%' IDENTIFIED BY '<strong password>';
GRANT SELECT ON openmrs.* TO 'report_ro'@'%';
```
Give this account only access to a copy, if you have one. A read-only account still sees all patients.

### Memory and speed
The most important setting is the **InnoDB buffer pool**. It keeps data in memory. On a server that is used only for the database, 60 to 70% of the memory is a usual value. If backend and database share one machine, give the database less, for example 4 of 16 GB. The **slow query log** shows queries that need too long. Look there before you buy hardware.

### Never repair data with SQL
A direct `UPDATE` or `DELETE` in a table does not check rules, does not write the history, and leaves the search index with the old values. It can also break the link between tables. Use the application or the REST API. If a correction with SQL is really unavoidable, for example after a mistake by a program, then a developer writes it, a second person reads it, a backup is taken first, it is tried on a copy, and it is written into the log of the system.

### The search index
The backend keeps a separate index for the search of patients and concepts. After a restore, or when a patient cannot be found although the data is there, the index must be rebuilt. The administration pages offer this function. It takes some minutes, so do it in a quiet hour.

::diagram layers | Who may use the database, and how
Application account: Read and write in openmrs | Used by the backend
Report account: Read only | Best on a copy
Administrator: All rights | Two persons | Every use is logged
Nobody: Direct access from the internet
* Report account: Can read all patients, so protect it like the application account.
* Administrator: A named person opens the client for a reason, and writes it down.
::

::steps Do the monthly database check
1. Check the free disk space with `df -h`.
2. List the ten largest tables, and compare with last month.
3. Open the slow query log and note the three slowest queries.
4. Check the date and the size of the last backup.
5. List the database accounts and remove those that nobody needs.
6. Check the version against the support dates of the database.
7. Write the results into the maintenance log with your name.
::

::example Twelve gigabytes of nothing
The database at Wote grows by 2 GB per week, but only 60 patients come each day. The list of the largest tables shows that a log table has 12 GB. A module was set to a very detailed log level during a test in March and was never set back. After the change, the growth is 40 MB per week. The patient tables were never the problem.
::

::exercise The unusual request
The manager writes: "Please delete the visit of Mrs. K. from yesterday directly in the database. It was a mistake and we need the report in ten minutes." What do you answer?
::answer
Do not do it. A direct deletion would leave observations and orders without a visit, would not be recorded in the history, and cannot be explained later. Offer the correct way: a person with the right role voids the visit in O3 with the reason, which takes one minute, and the report does not count voided entries. If the report still shows the visit, run it again after the change. If several visits are wrong, prepare a list and ask the records manager. Write the request and the result into the log.
::

::check
? Which account should a reporting tool use?
* An account that can only read, best on a copy of the database
- The root account
- The account of the administrator of O3
> Limit the rights to what the tool needs.

? A patient exists in the database but is not found by the search after a restore. What helps?
* Rebuild the search index
- Register the patient again
- Restart the browser
> The index is separate from the tables and must match them.
::

::summary
- Know the size, the growth and the slow queries of your database.
- Use separate accounts for application, reports and administration.
- Correct data through the application, not with SQL.
- Rebuild the search index after a restore.
::

::read mariadb, mysql, openmrs-wiki, docker

@lesson Backup and recovery | 50 | Backup and Recovery
obj:
- Define how much data and time may be lost
- Create complete, encrypted and separate backups
- Restore a backup on another machine and measure the time

### Two numbers decide everything
- **RPO** (recovery point objective): how much data may be lost? If the backup runs every night, you can lose one day.
- **RTO** (recovery time objective): how long may the restore take?

Ask the hospital, not the ICT team. If the answer is "we can enter four hours of paper again", you need a backup every four hours, or a replica of the database.

### What must be saved
1. **The database.** It contains patients, observations and metadata.
2. **The OpenMRS data directory.** It contains files, for example attached images, and the configuration of the runtime.
3. **The distribution and the `.env` file.** Without the right version and passwords, the dump is hard to use. Keep the secrets in a protected place.

### The 3-2-1 rule
Keep **three** copies, on **two** different media, with **one** in another place. A backup on the same disk is not a backup. Fire, theft and malware reach it too.

### Make a dump
```bash
docker compose exec -T db sh -c \
  'exec mysqldump --single-transaction --routines -u root -p"$MYSQL_ROOT_PASSWORD" openmrs' \
  | gzip > /backup/openmrs-$(date +%F-%H%M).sql.gz
```
The option `--single-transaction` gives a consistent picture while users continue to work. The password is read inside the container and does not appear in the list of processes of the host.

Encrypt the file before it leaves the building, for example with `gpg`. Keep the key separate from the backup, and make sure that two persons can use it.

### A backup that was not restored is only a hope
Test it every month: take a file by chance, restore it on another machine, start OpenMRS with the same version, and look for three patients of the previous day. Measure the time. The result goes into the log.

```bash
gunzip < /backup/openmrs-2026-12-14-0200.sql.gz \
  | docker compose exec -T db sh -c 'exec mysql -u root -p"$MYSQL_ROOT_PASSWORD" openmrs'
```
Run the restore only on the test machine, or on production after a clear decision. It overwrites the existing tables.

::diagram flow | From production to a tested backup
Production database > Dump every night: consistent
Dump every night > Encrypted file: key kept apart
Encrypted file > Second machine: same building
Encrypted file > Other site: when connected
Second machine > Monthly restore test: another server
Monthly restore test > Log: time and result
* Monthly restore test: Search three patients of the previous day and open an attachment.
* Other site: Protects against fire, theft and flood.
::

::video y-backup

::steps Restore test in one hour
1. Prepare a test machine with Docker and the same release as production.
2. Copy the newest backup of the database and of the data directory from the second machine.
3. Decrypt the file and check its size and its date.
4. Load the database, and copy the data directory into its volume.
5. Start the services and rebuild the search index.
6. Search three patients who were seen on the day before the backup.
7. Open one attached file and one result.
8. Write down the time that you needed, and delete the test data in a secure way.
::

::lab omrs-server-terminal

::example 180 green messages
A script writes "backup successful" every night for six months. Then the disk fails. The files are there, 180 of them, and each has a size of 0 bytes. The password of the database was changed in July, and the script never checked the result of the command. The hospital lost six months of data and spent four months entering paper forms. A look at the size of one file would have taken ten seconds.
::

::exercise Calculate RPO and RTO
A backup starts every night at 02:00. At 15:30 the disk fails. The replacement server needs 2 hours to prepare, and the restore needs 50 minutes. How much data is lost, and when can people work again? How could the hospital lose less than one hour of data?
::answer
All entries from 02:00 to 15:30 are lost, that is 13.5 hours including the complete working day. Work can start again after about 2 hours 50 minutes, at 18:20, plus the check. To lose less than one hour, the hospital can use a replica: a second database server that receives each change within seconds. Another way is a full dump at night plus the binary logs, copied every 15 minutes, which allow a recovery to a point in time. A prepared spare machine reduces the 2 hours. A replica does not replace the backup, because a deletion is copied too.
::

::check
? What does RPO describe?
* The largest amount of data, measured in time, that may be lost
- The time for the restore
- The price of the server
> RTO is the time until the system works again.

? How do you know that a backup is good?
* Restore it on another machine and look for real entries
- Read the message of the script
- Check that a file with the right name exists
> Only a restore proves the content.
::

::summary
- RPO and RTO come from the hospital and decide the plan.
- Save the database, the data directory, the distribution and the secrets.
- Use three copies, two media and one other place.
- Restore a random backup every month and write down the time.
::

::read o3-docs, mariadb, docker, nist-csf

@lesson Security for OpenMRS | 45 | Security
obj:
- Reduce the attack surface of the server
- Configure HTTPS and handle secrets
- Prepare for a security incident

### Layers of protection
No single measure is enough. Work from outside to inside.

**Network.** Open only the ports 80 and 443 to the users, and SSH only for the administrators, through a VPN if possible. The database port must not be published. Check it from another computer, not from the server itself.

**Web traffic.** Use HTTPS always, also inside the hospital. Passwords and patient data can be read in a normal network without it. The reference distribution can get certificates from Let's Encrypt when the server has a public name. For an internal server, use a certificate from the certificate authority of your ministry or organisation. Watch the date of expiry.

**Server.** Install security updates of the operating system. Use SSH keys instead of passwords, and no direct sign-in as `root`. Remove software that nobody needs.

**Application.** Change all default passwords. Give roles with the least access. Turn on the second factor for administrators, if your release offers it. Set `OMRS_CONFIG_MODULE_WEB_ADMIN` to `false`, so that nobody can install a module through the web page.

**Secrets.** Keep passwords in the `.env` file with restricted rights or in a secret store. Not in Git, not in a chat, not in the documentation. Change them when a person leaves.

**People.** Most incidents begin with a message that asks for a password. Train the staff, and make reporting easy and without punishment.

### Audit
OpenMRS stores who created and changed clinical data. The web server and the backend write logs. Check the unusual: sign-ins at night, one user from many addresses, a large export, repeated attempts for one account. Keep the logs for the time that your policy demands, and protect them, because they can contain personal data.

### When something happens
Prepare one page with these steps: **stop** the damage (block the account, cut the connection), **keep** the evidence (do not delete logs, do not reinstall at once), **inform** the responsible persons, **restore** from a clean backup, and **learn**. Many countries demand a report to the data protection authority within a short time, sometimes 72 hours. Know your law before the incident.

::diagram layers | Defence in layers
Network: Firewall | VPN for administrators | No open database port
Traffic: HTTPS | Valid certificate
Server: Updates | SSH keys | No unused services
Application: Roles | Strong passwords | Second factor
Data: Encrypted backups | Audit logs
People: Training | Reporting without fear
* HTTPS: Also inside the hospital network.
* Audit logs: Useful only if somebody reads them.
::

::steps Security check before go-live
1. From another computer, test which ports are open: only 80, 443 and SSH for administrators should answer.
2. Open the address and check that `http` leads to `https` and that the certificate is valid.
3. Try the well-known default passwords for the application and the database. None may work.
4. Check that the `.env` file can only be read by the administrator.
5. List all users with administrator rights and ask for the reason of each one.
6. Check that the operating system installs security updates.
7. Restore a backup and confirm that the files are encrypted.
8. Put the incident page with phone numbers beside the server and in the office.
::

::example The open port
A test shows that the port 3306 of a hospital server answers from the internet. The Compose file contained two lines to publish the port, from the days when a developer connected from home. The account `root` had the password from the example in the documentation. Nobody can say whether somebody has read the data. The hospital informs the ministry, changes all passwords, removes the two lines, and adds the test of the ports to the check of each release.
::

::exercise Put the measures in order
You have one day before the go-live. Which five of these do you do first? (a) New background picture. (b) Change default passwords. (c) Close the database port. (d) HTTPS. (e) Test the restore. (f) Buy a second server. (g) Remove shared accounts. (h) Write a policy of 40 pages.
::answer
First (b), (c), (d), (e) and (g). Default passwords and an open database port are the fastest ways in. Without HTTPS, every password travels in readable form. Without a tested restore, each incident can become a loss of all data. Shared accounts make it impossible to find out who did what. The second server is useful but needs planning. A long policy that nobody reads helps less than one page with clear rules and phone numbers.
::

::check
? Which port must never be reachable from the internet?
* The database port 3306
- Port 443
- Port 80, when it only leads to HTTPS
> The database is only for the backend.

? What do you do first when an account was probably stolen?
* Block the account and keep the logs
- Delete the logs
- Wait until the next meeting
> Stop the damage, and keep the evidence.
::

::summary
- Protect network, traffic, server, application, data and people.
- Open only the ports that users need, and test from outside.
- Keep secrets out of Git, chats and documents.
- Prepare a one-page plan for incidents.
::

::read nist-csf, owasp, letsencrypt, nginx, o3-docs

@quiz
? What is the danger of an UPDATE command directly in the patient tables?
* No rules are checked and no history is written
* The search index keeps old values
- The command is always too slow
- The browser must be installed again
> Use the application, so that rules, history and index stay correct.

? A backup is made every six hours. What is the largest possible loss of data?
* Six hours
- One hour
- Twenty-four hours
- Nothing
> The RPO is the time between two backups, if the last one was good.

? Which copies follow the 3-2-1 rule?
* The live data, a copy on another machine and an encrypted copy in another town
- Three copies on the same disk
- One copy on a USB stick in the server
- Two copies in the same room
> Three copies, two media, one other place.

? The option --single-transaction gives a consistent dump while users continue to work.
= true
> It reads the InnoDB tables in one consistent state.

? Where do you store the passwords of the installation?
* In a protected .env file or in a secret store
- In the public repository
- In the group chat of the team
- On a paper on the monitor
> Limit who can read them, and change them when people leave.

? Match the term with the question that it answers.
RPO == How much data may be lost?
RTO == How long may the restore take?
Rollback == How do we return to the earlier version?
Audit log == Who did what, and when?
> Write the answers of your hospital into the runbook.

@module Operate and repair
Now the system runs. You learn to see problems before the users do, and to repair them in a safe order.

@lesson Monitoring, logs and performance | 45 | Production Implementation; Troubleshooting
obj:
- Choose a small set of measurements with limits
- Read container, backend and database logs
- Find the reason for a slow system

### What to watch
You do not need a large tool at the beginning. Watch a few numbers, and define a limit and an action for each one.

| Measurement | Warning limit (example) | First action |
|---|---|---|
| Free disk space | below 20% | Find the largest folders |
| Health address of the backend | no answer for 2 minutes | Look at the backend log |
| Memory of the backend container | above 85% for 15 minutes | Look for a report or an export |
| Age of the last good backup | more than 26 hours | Run the backup by hand and read the message |
| Days until the certificate expires | below 21 | Check the renewal |
| Response time of the patient search | above 3 seconds | Check database and index |

A script that sends a message is a good beginning. Larger installations use tools such as Prometheus and Grafana. A limit without a receiver is useless. Write down who gets the message at night.

### Logs
```bash
docker compose ps
docker compose logs --tail=200 --timestamps backend
docker compose logs --since=30m gateway
docker stats --no-stream
```
`ps` shows which containers run and whether they are healthy. `logs` shows the messages. `stats` shows processor and memory for each container.

Read a long Java error from the first line, which names the problem, and then look for the words **Caused by**. The last *Caused by* often names the real reason, for example "Too many connections" or "No space left on device".

Limit the size of the logs in the Compose file with the options `max-size` and `max-file`. Otherwise the logs can fill the disk and stop the database.

### Slow system: find the place first
Ask: is it slow for one person, one room, one page or everybody?

- **One room**: the wireless network or the switch.
- **One page**: a query or a widget that loads too much.
- **Everybody, always**: memory, disk or database settings.
- **Everybody, at certain times**: a report, a backup or an update that runs in the working hours.

Change one thing at a time and measure again. If you change three settings together, you never learn which one helped.

::diagram flow | Where does the time go?
Slow for one computer > Check browser and network
Slow for one room > Check the access point
Slow for one page > Check the query behind it
Slow for everybody > Check disk, memory, database
Slow at certain times > Check planned jobs
* Check planned jobs: Move reports and backups to the night.
::

::steps Find out why the system is slow
1. Ask who has the problem, since when, and on which page.
2. Open the same page from the server room and measure the time.
3. Run `docker stats --no-stream` and look at processor and memory.
4. Check the free disk space.
5. Look at the running queries of the database.
6. Check whether a report, an export or a backup is running.
7. Change one thing, measure again, and write down the result.
::

::example Every Friday at eleven
On Fridays between 11:00 and 11:30 the patient search needs 25 seconds. The ICT officer looks at the running queries at 11:10 and finds one that counts all observations since 2019. A programme officer has a report that starts each Friday at 11:00. It now runs at 03:00 on the copy of the database, and the result waits in the mailbox at 08:00. No hardware was bought.
::

::exercise Read the message
The backend does not start. The log ends with: `Caused by: java.sql.SQLNonTransientConnectionException: Could not connect to address=(host=db)(port=3306) : Connection refused`. What do you check, and in which order?
::answer
The backend cannot reach the database. (1) `docker compose ps`: is the service `db` running and healthy? (2) `docker compose logs --tail=100 db`: did it stop with an error, for example a full disk or a wrong password for the root user? (3) `df -h`: is there free space? (4) Were the names or passwords in `.env` changed? (5) If the database is still starting, wait and restart the backend afterwards. Do not delete the database volume to "start clean". It contains all patient data.
::

::check
? Where do you often find the real reason in a long Java error?
* In the last line that begins with "Caused by"
- In the middle of the list of classes
- In the title of the web page
> The first line names the problem, and the last cause explains it.

? The system is slow only in one ward. What do you check first?
* The wireless network of the ward
- The version of the database
- The memory of the server
> A problem in one place has a local reason.
::

::summary
- Watch a few numbers with a limit, an action and a receiver.
- Use ps, logs and stats before you change anything.
- Limit the size of the logs.
- Ask who, where and when, and change one thing at a time.
::

::read docker, prometheus, o3-docs, mariadb

@lesson Troubleshooting in a safe order | 45 | Troubleshooting
obj:
- Apply a fixed order of steps to any incident
- Solve seven typical OpenMRS problems
- Communicate with users during an incident

### The order
Under pressure people try many things quickly. A fixed order is faster.

1. **Define.** What exactly does not work, for whom, since when? What changed before?
2. **Protect.** If patient care is affected, start the downtime plan now. Do not wait for the solution.
3. **Look.** Containers, health, logs, disk. Change nothing yet.
4. **Decide.** Write one possible reason, and one test for it.
5. **Change one thing.** If it can destroy data, take a backup first.
6. **Check.** Let a user confirm.
7. **Write.** Cause, solution and prevention, in five lines.

### Seven typical problems

| Symptom | Frequent reason | First step |
|---|---|---|
| White page after an update | Browser keeps old files, or a module is missing | Hard reload, then the browser console |
| "Service unavailable" (502 or 503) | Backend is starting or stopped | `docker compose ps`, backend log |
| Login fails for everybody | Database not reachable | Database container and log |
| Empty list in O3 | Metadata missing or without tag | Initializer log, metadata |
| 403 for one role | Missing privilege | Compare with the role table |
| Patient not found, but exists | Search index | Rebuild the index |
| Everything slow, then errors | Disk full | `df -h`, logs and old dumps |

### Dangerous shortcuts
- `docker compose down -v` deletes the volumes, and with them the database.
- `docker system prune --volumes` can delete data of stopped services.
- Restarting again and again destroys the traces of the reason.
- Deleting "large files" without knowing them can stop the database.

### Talk to the users
Send a first message within ten minutes, even if you know little: "The electronic record is not available since 10:20. Please use the paper forms in the blue box. Next information at 11:00." Give the next information at the promised time. People accept a failure. They do not accept silence.

::diagram cycle | The safe order in an incident
Define > Protect patients > Look > Decide on one reason > Change one thing > Check with a user > Write it down
* Protect patients: Start the downtime plan before you look for the cause.
* Change one thing: With a backup, if data can be lost.
::

::steps Work through an incident
1. Write down the time and the exact words of the user.
2. Check from your own computer whether you see the same.
3. Decide with the clinical lead whether the downtime plan starts.
4. Run `docker compose ps`, look at the last 200 lines of the log, and check the disk.
5. Write one possible reason and test it.
6. Correct it, and let a user confirm.
7. Send the final message, and complete the incident record the same day.
::

::lab omrs-incident

::example Two minutes and one letter
After a change of the password for the database, the backend does not start. The administrator suspects a damaged database and prepares a restore of three hours. A colleague asks: "What changed before?". They compare the `.env` file with the version in the secret store. One letter is wrong. After the correction the system starts in two minutes. The question "What changed?" belongs at the beginning.
::

::exercise Write the first message
At 09:15 the disk of the server is full, and nobody can save. You expect one hour of work. Write the message to the wards and to the outpatient clinic in at most 60 words.
::answer
Example: "09:20: OpenMRS cannot save data since 09:15. Please stop entering data now and use the paper forms from the blue box. Write the time on each form, and ask every patient about allergies. What you saved before 09:15 is safe. We expect that the system works again at about 10:30. Next message at 10:00. Questions: Daniel, phone 214." It says what, since when, what to do, what is safe, when it ends and whom to ask.
::

::check
? Which command would delete the database volume?
* docker compose down -v
- docker compose ps
- docker compose logs backend
> The option -v removes the volumes.

? What should you do before you look for the cause of a complete failure?
* Make sure that patient care continues with the downtime plan
- Restart the server five times
- Delete the logs
> Patients come first, and the search for the cause comes second.
::

::summary
- Define, protect, look, decide, change one thing, check, write.
- Know the typical symptoms and their first step.
- Never delete volumes or unknown files in a hurry.
- Inform the users early and at the promised time.
::

::read o3-docs, docker, openmrs-talk

@quiz
? A user reports a white page after an update. Other users have no problem. What do you try first?
* A hard reload of the page in the browser of this user
- A restore of the database
- A new installation of the server
- A new account for the user
> The browser may still use old files.

? The disk is 100% full. Which statements are correct?
* The database may not be able to write
* Large logs and old dumps are frequent reasons
- It has no effect on OpenMRS
- The best solution is to delete the database volume
> Find the largest folders, and move or delete only what you know.

? What belongs in the first message to the users?
* What does not work, what they should do, and when they get the next information
- A list of all containers
- The name of the person who made the mistake
- Nothing, until the problem is solved
> Clear instructions keep patient care safe.

? You restart the backend, change the memory and update a module at the same time. The problem is gone. What is wrong with this method?
* You do not know which change helped
- Nothing, the problem is gone
- The users will notice it
- The logs become too short
> One change at a time gives knowledge for the next incident.

? The log says "No space left on device". What is the next command?
* df -h
- docker compose down -v
- ls -la /home
- reboot
> First see which disk is full.

? The health address of the backend is a good target for monitoring.
= true
> It shows whether the backend has started and answers.

@module Take a facility live
The technical work is only one half of a successful start. The last module connects it with people and with time.

@lesson Upgrades and change management | 40 | Production Implementation; Installation and Deployment
obj:
- Decide when an upgrade is necessary
- Plan an upgrade with rehearsal, time window and decision point
- Keep a record of changes

### Why upgrade at all?
"Never change a running system" sounds wise, but it is dangerous for software that holds patient data. Old versions do not get security corrections, and after three years the step to the new version is so large that nobody dares to take it. Plan small and regular upgrades, for example twice a year, and security corrections at once.

### Read before you start
Read the release notes of every version between yours and the new one. Look for changed settings, removed functions, a new minimum version of Java or of the database, and changes of the database structure. Check your own modules and forms, because they are not tested by the community.

### Rehearse
Copy production to the staging server. If the copy contains real patients, staging needs the same protection as production. Better, remove names and contact data first. Do the complete upgrade there, with a clock. You learn three things: how long it takes, what breaks, and how to go back.

### The day of the change
Choose a quiet time, but not Friday evening, because then nobody is available if a problem appears on Saturday. Write a plan with times:

| Time | Step | Who |
|---|---|---|
| 19:00 | Inform users, start paper forms | Clinical lead |
| 19:10 | Final backup, and check of its size | Administrator |
| 19:30 | Start the new version | Administrator |
| 20:15 | Ten test tasks | Two users |
| 20:40 | **Decision**: continue or go back | Clinical lead and administrator |
| 21:00 | Inform users, enter paper forms | Everybody |

The decision point is important. Without it, people continue to repair until midnight, and the way back becomes longer and longer.

### Change record
Keep a simple list: date, change, reason, person, result. When something fails, this list answers the question "What changed?" in one minute.

::diagram flow | An upgrade with a decision point
Read release notes > Rehearse on staging: with a clock
Rehearse on staging > Plan the evening: times and names
Plan the evening > Backup: checked
Backup > Upgrade
Upgrade > Test ten tasks
Test ten tasks > Decision point
Decision point > Go live: all tasks work
Decision point > Go back: a critical task fails
* Decision point: A fixed time and two named persons.
* Go back: Restore the backup and the earlier version.
::

::steps Plan an upgrade
1. Write down the present versions of all parts and the target versions.
2. Read all release notes, and list the changes that affect you.
3. Check your forms, reports and own modules on staging.
4. Rehearse the upgrade and the way back, and measure both.
5. Agree on the date with the hospital and prepare the paper forms.
6. Write the plan with times, names and the decision point.
7. After the upgrade, watch the system closely for two days.
8. Update the documentation and the change record.
::

::example Three years in one night
A hospital did not update for three years. The upgrade needs changes in the database that take five hours, although the test with a small database took ten minutes. At four in the morning the team has to decide without a plan. They wait, and the system opens at 09:40 while 70 patients stand in the corridor. The next time they rehearse with a full copy, and they know the real duration.
::

::exercise Continue or go back?
At the decision point, nine of ten tasks work. The label printer of the laboratory does not print. The next possible time for the upgrade is in five weeks. What do you decide?
::answer
Ask what the failure means for patients. If labels can be written by hand or printed from another computer for two days, the risk is small, and you can continue with a named person who solves the problem and with a clear instruction for the laboratory. If the hospital processes 400 samples per day and handwritten labels lead to exchanged samples, the task is critical, and you go back. The decision belongs to the clinical lead together with the administrator, and the reason is written down. The best way is to define before the evening which of the ten tasks are critical.
::

::check
? What is the purpose of a decision point?
* To decide at a fixed time whether to continue or to go back
- To choose the colour of the new version
- To give the team a break
> It prevents endless repairs and keeps the way back possible.

? Why should you rehearse with a full copy of the data?
* The duration depends on the amount of data
- A small database gives better results
- The licence demands it
> Changes of large tables can take hours.
::

::summary
- Small and regular upgrades are safer than large and rare ones.
- Rehearse with realistic data and a clock.
- Plan the evening with names, times and a decision point.
- Keep a change record.
::

::read o3-docs, openmrs-wiki, github-actions

@lesson Production implementation and go-live | 50 | Production Implementation
obj:
- Check whether a facility is ready
- Plan the go-live, the support and the first weeks
- Measure whether the system is really used

### Readiness is more than a server
A facility is ready when six areas are green:

1. **Leadership.** The head of the facility wants the system and says so in public.
2. **Workflow.** Everybody knows who does what in the new way.
3. **Technology.** Server, network, power, computers, printers and backup are tested.
4. **Content.** Forms, medicines, tests, locations and roles are complete and correct.
5. **People.** Every user has practised with training patients and has an own account.
6. **Support.** There is a person on site in the first weeks and a phone number later.

Write each area on one page with green, yellow or red. If one area is red, move the date. A postponed start is a small problem. A failed start destroys the trust of the staff for years.

### How to start
There are three ways:

- **Everything at once.** Short and clear, but with a high risk.
- **Department by department.** The team learns, but for some weeks patients move between paper and computer.
- **New patients first.** Old patients stay on paper until their next visit.

Most hospitals begin with registration and the outpatient clinic, add laboratory and pharmacy, and then the wards. Reduce the number of appointments in the first week, because every step takes longer at the beginning.

### Old data
Do not enter all old files. Decide what is needed for care: allergies, chronic conditions, current medicines and the last important results. A nurse enters these at the first visit. A mass transfer of old data costs months and is often full of errors.

### The first weeks
A **super-user** in each department helps colleagues. The team meets every day for fifteen minutes: what was difficult, what do we change, who does it by when. After two weeks the meeting is once a week.

### Is it used?
Measure from the first day: percentage of patients with a visit in the system, percentage of visits that were ended, percentage of consultations with a coded diagnosis, time from laboratory order to result. Compare with the paper register for some days. Show the numbers to the departments, and celebrate progress.

::diagram flow | From readiness to normal operation
Readiness check > Fix red areas: move the date if needed
Readiness check > Training with practice: all areas green
Training with practice > Go-live day: support on site
Go-live day > Daily meeting: two weeks
Daily meeting > Weekly meeting: numbers improve
Weekly meeting > Normal support: handover signed
* Go-live day: Fewer appointments, more staff, paper forms ready.
* Normal support: One phone number, one list of requests, clear response times.
::

::steps Prepare the go-live
1. Do the readiness check with the head of the facility four weeks before the date.
2. Correct the red areas, and decide on the date two weeks before.
3. Let each user complete the checklist of the course OMRS 101.
4. Do a rehearsal of half a day with staff who play patients.
5. Print the downtime forms and the list of phone numbers.
6. Take a backup of the prepared system, and delete all training patients.
7. Reduce the appointments in the first week, and plan additional staff.
8. Hold the daily meeting and publish the four measurements each week.
::

::example The rehearsal that saved the Monday
Two weeks before the go-live, Tamba does a rehearsal with 20 staff members as patients. After 40 minutes the laboratory stands still. The orders arrive, but the label printer is connected to a computer that nobody can use without the password of a colleague. The pharmacy finds that 30 medicines are missing in the list. Both problems are solved in a week. On the real Monday the hospital registers 143 patients and loses nobody.
::

::exercise Green, yellow or red?
Judge this facility: the server works, the backup has not been restored yet, 34 of 52 users were trained, the doctor in charge says "we will see", forms and medicines are complete, and the ICT officer is alone and goes on leave in the second week.
::answer
Technology is yellow until a restore test was successful. People is red or yellow, because 18 users were not trained, and it depends on whether they work in the first departments. Leadership is red. "We will see" means that nobody will solve conflicts when the work becomes difficult. Content is green. Support is red, because nobody can help in the second week. The date should move. Before a new date, the doctor in charge must take the leadership, the restore test must be done, the remaining users must be trained, and a second person must be prepared for support.
::

::check
? One of the six areas is red two weeks before the date. What is the best decision?
* Move the date and solve the problem
- Start anyway, because the date was announced
- Hide the result
> A failed start costs much more than a delay.

? Which old data should be entered at the first visit?
* Allergies, chronic conditions, current medicines and important results
- Every paper since the birth of the patient
- Nothing at all
> Enter what is needed for safe care.
::

::summary
- Check leadership, workflow, technology, content, people and support.
- Start step by step, with fewer patients and support on site.
- Enter only the old data that is needed for care.
- Measure the use from the first day.
::

::read who-diig, digital-principles, openmrs-wiki, ehealth-toolkit

@quiz
? Which facts should you know after an upgrade rehearsal?
* How long the upgrade takes
* What breaks
* How long the way back takes
- The names of all patients
- The colour of the new login page
> Use a full copy, so that the times are realistic.

? Why is Friday evening a bad time for an upgrade?
* If a problem appears on Saturday, few people are available
- The internet is closed
- The database cannot be saved on Fridays
- The users like Fridays
> Choose a quiet time with support on the next working day.

? What do you do with the training patients before the go-live?
* Delete or clear them, so that production starts with real patients only
- Keep them, because they are funny
- Give them real identifiers
- Print them
> Training patients would appear in searches and reports.

? A new system is used by 60% of the patients in week two. What is a good reaction?
* Find out in which department and why the others are not entered
- Stop the project
- Report 100%
- Buy a new server
> The number leads to a question, and the question leads to a solution.

? A super-user is a colleague in the department who helps others with the system.
= true
> Help from a colleague is faster and easier to accept.

? Put each item into its readiness area.
Doctor in charge supports the start == Leadership
Restore test was successful == Technology
All medicines are in the list == Content
Phone number for help == Support
> People and workflow are the two remaining areas.

@exam
? Which data must survive when you replace the containers?
* The volumes with the database and the OpenMRS data directory
- The images only
- The browser history
- The Compose file only
> Volumes hold patient data and files.

? You need to know why the backend container restarts again and again. What do you do first?
* Read the last lines of its log
- Delete its volume
- Install a new version
- Ask the users to wait until tomorrow
> The log contains the reason of the stop.

? Backups run at 01:00 and 13:00. The server fails at 11:00. How many hours of data are lost if there is no other copy?
# 10 | 10 hours | ten
> From 01:00 to 11:00.

? Which measures reduce the risk of a stolen administrator password?
* A second factor at sign-in
* Personal accounts for each administrator
* No sign-in from the open internet
- The same password for all servers
- A note under the keyboard
> Combine several layers.

? What is the right place for a test of new forms?
* A test or staging server with training patients
- The production server at noon
- The computer of a patient
- The backup file
> Production is only for released versions.

? The restore of the database is finished, but the search does not find new patients. What is missing?
* The rebuild of the search index
- A new printer
- A second restore
- A new role for all users
> The index is separate from the tables.

? A hospital demands that at most 15 minutes of data are lost. Which solution fits?
* A replica of the database plus regular tested backups
- One backup per week
- A larger disk
- A copy on the same disk every hour
> A replica follows within seconds, and the backup protects against wrong deletions.

? The certificate expires in four days. What happens if nobody acts?
* Browsers show a warning or refuse the connection, and people cannot work
- The database is deleted
- The system becomes faster
- Nothing at all
> Monitor the date and test the renewal.

? docker compose down -v is a safe way to restart a production system.
= false
> The option -v deletes the volumes with the data.

? Match the command with its use.
docker compose ps == Show the state of the services
docker compose logs backend == Read the messages of the backend
df -h == Show free disk space
docker stats --no-stream == Show processor and memory use
> These four commands are the first look in most incidents.

? Who should decide at the decision point of an upgrade?
* The clinical lead together with the administrator
- The person who shouts loudest
- The supplier of the printer
- Nobody
> The decision balances clinical risk and technical state.

? Which statement about monitoring is correct?
* Each limit needs an action and a person who receives the message
- More measurements are always better
- Monitoring replaces the backup
- It is only needed in the first week
> A message that nobody receives helps nobody.

@assignment Runbook for an OpenMRS 3 installation | 100 | 10
Write the runbook for the OpenMRS 3 installation of a hospital with 120 beds, 30 computers, an unstable internet connection and two ICT officers. A runbook is a document that another administrator can use at two in the morning without calling you.

It contains: (1) a drawing of the installation with services, ports, volumes and external connections, (2) the installation steps with versions and the place of the secrets, but without real passwords, (3) RPO and RTO with reasons, and the backup plan with commands, (4) the protocol of a restore test that you did in the lab or on your own computer, with the time that you needed, (5) a security checklist with at least ten points, (6) a table with at least six measurements, limits, actions and receivers, (7) step-by-step instructions for three incidents: disk full, backend does not start, certificate expired, (8) an upgrade plan with a decision point, and (9) a readiness check for the go-live with six areas.

@rubric
- Architecture and installation | 20 | Another person can rebuild the system from the document, and versions and secrets are handled correctly
- Backup and restore | 25 | RPO and RTO are justified, copies are separate and encrypted, and a restore was really tested and timed
- Security | 15 | The list covers network, traffic, server, application, data and people
- Monitoring and incidents | 25 | Limits have actions and receivers, and the incident steps are in a safe order without dangerous commands
- Upgrade and go-live | 15 | The plan contains rehearsal, times, names, a decision point and honest readiness criteria

@checklist Production readiness of an OpenMRS 3 server
- The release has a fixed number and is documented
- All default passwords are changed
- Only the needed ports answer from outside
- HTTPS works and the expiry date is monitored
- A backup runs automatically and is encrypted
- A copy exists at another place
- A restore was tested within the last month and the time is written down
- Log size is limited and disk space is monitored
- Two persons can manage the system and have access to the secrets
- The downtime plan is printed and known in every department
- The rollback plan for the next release is written
- The incident contacts are on one page beside the server

@trainer
This course needs real practice. Give each pair a virtual machine or a laptop with at least 8 GB of memory, and download the container images before the course, because 30 people downloading several gigabytes at the same time stop every network. If you have no machines, use the terminal labs and show one real installation on the projector.

The best session is the "bad day". While the participants are at lunch, change something on each server: stop the database, fill the disk with a large file, put a wrong letter into the password file, or stop the gateway. Then let them work through the incident with the seven steps. Watch who starts the downtime plan first and who writes down what was changed.

Insist on the restore test. No participant passes the course without a restore that was shown to the trainer. For the assessment, give the runbook of one group to another group and ask them to solve one incident with it. Everything that is not in the document counts as missing. Remind the participants that lab servers must never contain real patient data.

@glossary
- Container: A package with a program and everything that it needs to run
- Docker Compose: A tool that starts several containers from one file
- Volume: The storage of a container that survives when the container is replaced
- Gateway: The service that receives all requests and sends them to the right place
- Tag: The version name of a container image
- Staging: A test system with the same versions and settings as production
- Rollback: The return to the earlier version
- RPO: The largest amount of data, in time, that may be lost
- RTO: The longest time until the system works again
- Replica: A second database that receives every change from the first
- Search index: A separate structure that makes the search fast
- Slow query log: A list of database queries that needed too much time
- Runbook: Written step-by-step instructions for the operation of a system
- Super-user: A trained colleague in a department who helps others
