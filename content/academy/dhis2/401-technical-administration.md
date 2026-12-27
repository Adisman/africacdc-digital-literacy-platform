@course dhis2-401
academy: dhis2
code: DHIS2 401
level: 4
levelname: Level 4 · Advanced technical administration
title: DHIS2 Server Administration and Integration
difficulty: Advanced
version: DHIS2 2.41 to 2.43 on Ubuntu 22.04 and 24.04; version differences are marked
reviewed: December 2026
tags: Linux, PostgreSQL, Tomcat, installation, upgrade, backup, monitoring, security, Web API, metadata API, analytics API, integration, Android, troubleshooting
professions: data_officer, other
summary: Install, secure, monitor, back up and upgrade a DHIS2 server, and connect other systems through the Web API.
description: This course prepares you to run DHIS2 as a reliable service. You learn how the parts of a server work together, how to install DHIS2 with the official tools, how to protect it, and how to prove that a backup can be restored. The last module covers the Web API, analytics, data exchange, custom apps and the management of Android devices.
audience: System administrators, DevOps engineers and technical staff of ministries, partners and hosting providers.
prereq: Good computer skills and basic use of a command line; DHIS2 101 or the same knowledge; A Linux test machine or the simulated terminals in this course

@intro
Hundreds or thousands of health workers depend on one server. They do not see it when it works. When it fails, reporting stops, vaccines are not ordered, and trust is lost. Your task is to make the server boring: updated, watched, backed up and documented.

The course uses the officially recommended environment: Ubuntu Linux, PostgreSQL, Tomcat and Nginx, installed with the **dhis2-server-tools** of the DHIS2 team. You practise in simulated terminals and with a simulated Web API, so every mistake is free. Commands are shown for a normal server. If your installation runs in LXD containers, you first enter the container and then use the same commands.

Read each lesson with one question in mind: "Could a colleague do this if I were on leave?" If the answer is no, write it down.

@outcomes
- Explain the parts of a DHIS2 server and size a machine
- Use Linux commands for files, services, logs and permissions
- Prepare and tune PostgreSQL for DHIS2
- Install DHIS2 with the official automated tools and configure HTTPS
- Plan and run an upgrade with a tested way back
- Create, copy and restore backups and prove that they work
- Monitor performance and find the cause of a slow system
- Harden a server and manage access
- Use the Web API for metadata, data and analytics
- Plan integrations, custom apps and Android device settings

@competencies
- Operates a DHIS2 production server according to written procedures
- Restores a system from backup within an agreed time
- Diagnoses problems with evidence from logs and metrics
- Connects systems through the Web API with least privilege
- Documents changes and incidents so that others can take over

@module The server and its foundations
Before you install anything, you need to know what runs where, and how to move around on Linux.

@lesson The architecture of a DHIS2 server | 40 | DHIS2 Architecture
obj:
- Describe the path of a request from browser to database
- Choose software versions that fit together
- Estimate memory, processors and disk space

### The path of a request
A user opens `https://hmis.example.org`. The request passes four stations.

1. **Reverse proxy** (Nginx or Apache). It receives encrypted traffic on port 443, holds the certificate and passes the request on.
2. **Tomcat** runs the DHIS2 program, a file called `dhis.war`. Tomcat is a Java application server. It usually listens on port 8080 and only accepts connections from the proxy.
3. **DHIS2** checks the user, applies the rules and asks the database.
4. **PostgreSQL** stores metadata, data values, tracker data and users. The **analytics tables** are also there, unless a separate analytics database is configured.

Files such as documents, images and app packages are stored in the **file store**. This is a folder below `DHIS2_HOME`, or an S3-compatible service. A backup of the database alone is therefore not complete.

### Versions that fit together
| DHIS2 | Java | Tomcat | Ubuntu LTS |
|---|---|---|---|
| 2.42 | 17 | 10 | 24.04 |
| 2.41 | 17 | 9 | 22.04 |
| 2.40 | 17 (11 is the minimum) | 9 | 22.04 |

DHIS2 needs PostgreSQL 13 or newer with PostGIS. Version 16 is recommended in the current guide. Look at the table in the official installation guide for the exact version that you want to run, because requirements change with each major release. The DHIS2 team supports the last **three major releases** with fixes.

### How large must the server be?
There is no formula for all countries. Use these starting points and measure.

| Situation | Memory | Processor cores | Disk |
|---|---|---|---|
| Test or training | 8 GB | 4 | 100 GB SSD |
| Small national aggregate system | 32 GB | 8 | 500 GB SSD |
| Large system with tracker | 64 GB and more | 16 and more | 1 TB fast SSD and more |

Disk **speed** is often more important than the number of processors. Analytics reads and writes large amounts of data every night. For a server far away, the network delay to your users counts as well.

::diagram layers | The parts of a DHIS2 server
Users: Web browser | Android app | Other systems
Reverse proxy: Nginx or Apache with HTTPS on port 443
Application: Tomcat with dhis.war | dhis.conf in DHIS2_HOME
Storage: PostgreSQL with PostGIS | File store for documents and apps
Around it: Backup | Monitoring | Firewall
* Reverse proxy: The only part that the internet can reach.
* Application: One Tomcat for each DHIS2 instance.
* Backup: Database and file store, copied to another place.
::

::steps Describe an existing server
1. Log in with your own account over SSH.
2. Run `lsb_release -a` for the version of Ubuntu.
3. Run `free -h` and `nproc` for memory and processor cores.
4. Run `df -h` for the disks.
5. Run `java -version` and `psql --version`.
6. Open DHIS2 and read the version and the last analytics update in **About DHIS2**.
7. Write everything into a table and draw the four stations with their addresses.
8. Compare the versions with the official compatibility table.
::

::example Three upgrades that did not help
A ministry bought more processors twice, but the nightly analytics still took nine hours. A new administrator measured the disk speed. The database was on slow network storage. After the move to local SSD disks the same job needed 70 minutes. Measuring took five minutes and would have saved two purchases.
::

::exercise Plan the versions
A country runs DHIS2 2.40 on Ubuntu 22.04 with Java 11 and Tomcat 9. It wants 2.42. Which parts must change, and which question do you ask before you start?
::answer
Java must be 17, Tomcat must be 10, and the recommended system is Ubuntu 24.04. Ask whether PostgreSQL has a supported version, whether custom apps work with 2.42, and whether you should build a new server next to the old one. A new server lets you test and go back easily.
::

::check
? Which part should the internet be able to reach?
* Only the reverse proxy
- PostgreSQL
- Tomcat on port 8080
> Everything else is only reachable from inside.

? Why is a database backup alone not complete?
* Documents and app files are in the file store
- PostgreSQL cannot be backed up
- The backup contains no users
> The file store is outside the database, unless you use a separate service.
::

::summary
- Proxy, Tomcat, DHIS2 and PostgreSQL form the path of a request.
- Check the compatibility table before you install or upgrade.
- Fast disks matter for analytics.
- The file store belongs to the backup.
::

::read dhis2-manage, dhis2-tools

@lesson Linux skills for administrators | 45 | Linux Administration
obj:
- Navigate, read files and search logs on the command line
- Manage services, users and permissions
- Work safely with administrator rights

### Your daily commands
| Task | Command |
|---|---|
| Where am I, what is here? | `pwd`, `ls -lh` |
| Read a file | `less file`, `tail -n 100 file`, `tail -f file` |
| Search in a file | `grep -i error dhis.log` |
| Disk and folder size | `df -h`, `sudo du -sh /var/*` |
| Memory and processes | `free -h`, `top` or `htop` |
| Service status | `systemctl status nginx` |
| Service messages | `journalctl -u nginx --since "1 hour ago"` |
| Install updates | `sudo apt update && sudo apt upgrade` |

`tail -f` follows a log while it grows. It is the best tool when you repeat an error and want to see what the server says. Stop it with Ctrl+C.

### Administrator rights
Work with your own account and use `sudo` for single commands. Do not log in as `root`. The system then records who did what. Never use a command from the internet that you cannot explain, especially if it starts with `sudo`.

### Permissions
Each file has an owner and a group and three sets of rights: owner, group, others. `ls -l` shows them, for example `-rw-r-----`. The configuration file of DHIS2 contains the database password. Only the user that runs DHIS2 should be able to read it:

```
sudo chown dhis:dhis /home/dhis/config/dhis.conf
sudo chmod 600 /home/dhis/config/dhis.conf
```

`chmod 777` gives everybody all rights. It hides a permission problem and creates a security problem.

### Services
Programs that run in the background are **services**. You control them with `systemctl start`, `stop`, `restart`, `status` and `enable`. A service that is **enabled** starts by itself after a reboot. Check this for each service, before a power cut checks it for you.

::warning Think before you press Enter on `rm`, `mv` and `>`. There is no recycle bin. Use full paths, and list the files with `ls` before you delete them.

::diagram flow | How to look for a problem on Linux
What do users see? > Is the service running? > What do the logs say? > Are disk and memory free? > What changed last?
* Is the service running?: systemctl status
* What do the logs say?: journalctl, tail, grep
* Are disk and memory free?: df -h, free -h
* What changed last?: Change log, last updates in /var/log/apt/history.log
::

::steps Make a health check in five minutes
1. `uptime` shows how long the server has been running and its load.
2. `df -h` shows whether a disk is above 80%.
3. `free -h` shows the available memory.
4. `systemctl --failed` lists services that have stopped with an error.
5. `sudo tail -n 50` on the DHIS2 log shows new errors.
6. `ls -lh` on the backup folder shows the date and the size of the last backup.
7. Write the result with date into the operations log.
::

::example The service that slept
After a power cut a server started again, but DHIS2 did not. Somebody had started Tomcat by hand months before, and the service was never enabled. The next night the same happened in another district. The administrator now runs `systemctl is-enabled` for all services after each installation and tests a reboot before the system goes live.
::

::exercise Explain the commands
What does each command do, and is it safe? (a) `grep -i "error" dhis.log | tail -n 20`; (b) `sudo chmod -R 777 /opt/dhis2`; (c) `sudo systemctl enable --now nginx`.
::answer
(a) Shows the last 20 lines that contain "error" in any spelling of capital letters; safe, it only reads. (b) Gives everybody full rights to all DHIS2 files, including the password in the configuration; not safe. (c) Starts Nginx now and after every reboot; safe if Nginx is configured correctly.
::

::check
? Which command shows the messages of a service from the last hour?
* `journalctl -u nginx --since "1 hour ago"`
- `rm -u nginx`
- `chmod nginx`
> journalctl reads the system journal.

? Why do you use `sudo` with your own account?
* The system records who ran the command
- It makes commands faster
- It turns off passwords
> Shared root logins hide who did what.
::

::summary
- Learn a small set of commands well.
- Use your own account with `sudo`, never a shared root login.
- Protect files with passwords with mode 600.
- Enable services and test a reboot.
::

::read ubuntu, dhis2-manage

@lesson PostgreSQL for DHIS2 | 45 | PostgreSQL
obj:
- Create a database with the extensions that DHIS2 needs
- Set the most important tuning parameters
- Read information from the database without changing it

### Preparing the database
DHIS2 needs its own database user and a database with three extensions. The extensions must be created by a superuser, because the DHIS2 user has no right to do it.

```
sudo -u postgres createuser -SDRP dhis
sudo -u postgres createdb -O dhis dhis
sudo -u postgres psql -c "create extension postgis;" dhis
sudo -u postgres psql -c "create extension btree_gin;" dhis
sudo -u postgres psql -c "create extension pg_trgm;" dhis
```

The options `-SDR` say that the user is not a superuser and cannot create databases or roles. `-P` asks for a password.

### Tuning
A fresh PostgreSQL uses little memory. DHIS2 needs more. These values are examples from the DHIS2 guide for a small server. Adapt them to your memory.

| Parameter | Example | Meaning |
|---|---|---|
| `max_connections` | 200 | Must be higher than the connection pool of DHIS2 |
| `shared_buffers` | 3GB | Memory for the database cache, often a quarter of the memory |
| `effective_cache_size` | 8GB | Estimate of all memory that can hold data |
| `work_mem` | 24MB | Memory for each sort; many run at the same time |
| `maintenance_work_mem` | 1GB | Memory for creating indexes |
| `random_page_cost` | 1.1 | Tells PostgreSQL that the disk is an SSD |
| `max_locks_per_transaction` | 96 | Needed for the analytics tables |
| `jit` | off | Important: DHIS2 analytics queries become very slow with the default |

The guide also mentions `synchronous_commit = off`. It makes writing faster. After a power failure, the last moments of data can be missing, although the database stays consistent. Decide this with the data owner.

Put your changes into a separate file, for example `/etc/postgresql/16/main/conf.d/dhis2.conf`. After an upgrade you can see at once what you changed.

### Reading with SQL
You may use `SELECT` for support questions: how many values were entered today, which facility has no data. Do not use `UPDATE`, `DELETE` or `INSERT` on DHIS2 tables. The application keeps caches, audit records and references that you would destroy. Use the Web API for changes. For regular read access create a separate **read-only** user.

::lab dhis2-sql-database

::steps Tune a new server
1. Note the memory of the machine with `free -h`.
2. Reserve memory: about 2 GB for the system, the Java heap for DHIS2, the rest for PostgreSQL.
3. Create the file `conf.d/dhis2.conf` with the parameters from the table.
4. Restart PostgreSQL: `sudo systemctl restart postgresql`.
5. Check a value: `sudo -u postgres psql -c "show jit;"`.
6. Start DHIS2 and run the analytics tables.
7. Write down the duration. Change one parameter at a time and compare.
::

::example Forty seconds and two
After a move to PostgreSQL 13, dashboards needed 40 seconds. The administrator increased the memory without effect. Then she compared the parameters with the DHIS2 guide: `jit` was on, which is the default since PostgreSQL 12. She set `jit = off`. The same dashboard opened in two seconds.
::

::exercise Divide the memory
A server has 32 GB of memory. PostgreSQL and DHIS2 run on the same machine. Suggest values for the Java heap, `shared_buffers` and `effective_cache_size`, and explain them.
::answer
One reasonable plan: 2 GB for the system, 10 GB Java heap (`-Xmx10g`), `shared_buffers` 6 to 8 GB, `effective_cache_size` 16 GB. The heap plus shared buffers must leave enough memory for sorts (`work_mem` × active queries) and for the file cache. Then measure and adjust.
::

::check
? Which PostgreSQL parameter should be switched off for DHIS2?
* jit
- autovacuum
- ssl
> The guide recommends `jit = off` for version 12 and newer.

? A facility typed a wrong value. How do you correct it?
* In the Data Entry app or through the Web API
- With `UPDATE` in the table `datavalue`
- By restoring a backup
> Direct changes bypass checks, caches and the audit log.
::

::summary
- Create the extensions as superuser before the first start.
- Set memory, `random_page_cost`, locks and `jit = off`.
- Keep your settings in a separate file.
- Read with SQL, change with the application.
::

::read dhis2-manage, postgres

@quiz
? Match the part with its task.
Nginx == Receives HTTPS traffic from users
Tomcat == Runs the DHIS2 application
PostgreSQL == Stores data and metadata
File store == Keeps documents, images and app packages
> If you know the task of each part, an error message tells you where to look first.

? DHIS2 2.42 shall be installed. Which combination is correct?
* Java 17, Tomcat 10, Ubuntu 24.04
- Java 8, Tomcat 8, Ubuntu 18.04
- Java 11, Tomcat 9, Windows XP
- Java 17, no Tomcat, no database
> See the compatibility table of the installation guide.

? How many major DHIS2 releases receive fixes at the same time?
# 3 | three
> Plan at least one major upgrade every one or two years.

? Port 8080 of Tomcat should be open to the internet, so that administrators can work from home.
= false
> Only the proxy is public. Administrators use SSH or a VPN.

? Which two commands only read information?
* `df -h`
* `tail -n 100 dhis.log`
- `rm old.log`
- `sudo systemctl restart nginx`
> Reading is always the first step.

? The file `dhis.conf` has the rights `-rw-rw-rw-`. What is the problem?
* Every user on the server can read and change the database password
- The file is too small
- DHIS2 cannot start
- Nothing
> Set the mode to 600 and the owner to the DHIS2 user.

? Analytics takes nine hours. What do you measure first?
* Disk speed, memory and the PostgreSQL parameters
- The number of users
- The size of the logo
> Evidence comes before purchase.

@module Install, publish and upgrade
You install DHIS2 with the official tools, put it behind HTTPS, and learn to upgrade without fear.

@lesson Installing DHIS2 with dhis2-server-tools | 45 | Installation; Deployment
obj:
- Compare the ways to install DHIS2
- Run the automated installation
- Complete the first tasks after the installation

### Four ways
| Way | Good for | Remark |
|---|---|---|
| **dhis2-server-tools** (Ansible) | Production on Ubuntu | Recommended; installs database, application, proxy and monitoring |
| Manual installation | Learning, special environments | You are responsible for each detail |
| Docker | Development and testing | Fast to start; production needs much more |
| Hosted service | Countries without a technical team | Check contract, location of data and access to backups |

### What the tools do
**Ansible** is a program that brings a server into a described state. The description is a set of files. If you run it a second time, it only changes what is different. The tools place each part in its own **LXD container**: `proxy`, `postgres`, `monitor` and one container for each DHIS2 instance. Containers separate the parts, so a problem in one does not directly touch the others.

### The installation
You need a fresh server with Ubuntu 22.04 or 24.04, an account with `sudo` rights and SSH access.

```
sudo ufw limit 22/tcp
sudo ufw enable
git clone https://github.com/dhis2/dhis2-server-tools.git
cd dhis2-server-tools/deploy
cp inventory/hosts.template inventory/hosts
sudo ./deploy.sh
```

Allow SSH in the firewall **before** you enable it, or you lock yourself out. After some minutes DHIS2 answers at `https://SERVER_ADDRESS/dhis`. The first login is `admin` with the password `district`.

### The inventory
The file `inventory/hosts` describes your server. You add a second instance with one line, for example for training:

```
[instances]
hmis      ansible_host=172.19.1.11  database_host=postgres
training  ansible_host=172.19.1.12  database_host=postgres
```

Each instance needs a unique name and address. Settings for one instance, such as the DHIS2 version or the memory, go into `inventory/host_vars/NAME`.

::warning Change the password of `admin` immediately, also on test systems. Programs on the internet try `admin` / `district` on every DHIS2 they find.

::lab dhis2-local-docker

::diagram flow | From an empty server to a running DHIS2
Ubuntu server > Firewall and SSH > Clone the tools > Edit inventory > Run deploy.sh > Change admin password > Set domain and certificate > Backup and monitoring
* Edit inventory: Names, versions and memory of each instance.
* Backup and monitoring: The system is not ready for users before both work.
::

::steps First hour after the installation
1. Log in as `admin` and change the password.
2. Create a personal administrator account for yourself with two-factor authentication.
3. Disable the user `admin`.
4. Set the title of the system and mark test systems clearly.
5. Set `fqdn` in the inventory, map the domain name to the server and run `sudo ./deploy.sh` again.
6. Check that `https://` works and that `http://` is redirected.
7. Set up the backup and make a first restore test.
8. Reboot the server once and check that everything starts by itself.
9. Write the operations handbook: addresses, versions, contacts, procedures.
::

::example Eleven days online
A training server was installed on a Monday "for a quick test" with the standard password. On Friday of the next week it sent thousands of spam mails. Nobody had thought that a test server needs protection. It was deleted and installed again. Now a checklist is attached to each installation, and the first line is the password.
::

::exercise Choose a way
Which way do you recommend for: (a) a national production system; (b) a developer who tests an app on a laptop; (c) a district with 20 users and no technical staff?
::answer
(a) dhis2-server-tools on a server with a responsible team, or a qualified hosting provider. (b) Docker. (c) No own server: use the national system, or a hosted service with a clear contract.
::

::check
? Which command starts the automated installation?
* `sudo ./deploy.sh`
- `sudo rm -rf deploy`
- `docker run postgres`
> It is run in the folder `dhis2-server-tools/deploy`.

? Why must SSH be allowed before the firewall is enabled?
* Otherwise you lose the connection to the server
- DHIS2 uses SSH for data entry
- The firewall needs a password
> The firewall blocks everything that is not allowed.
::

::summary
- Use dhis2-server-tools for production and Docker for tests.
- The inventory file describes your instances.
- Change the standard password within minutes.
- A server is ready when backup, monitoring and reboot are tested.
::

::read dhis2-tools, dhis2-manage

@lesson HTTPS, reverse proxy and dhis.conf | 40 | Deployment; Security
obj:
- Explain why HTTPS is not optional
- Configure a certificate with the tools or by hand
- Set the important values in dhis.conf

### Why HTTPS
Without encryption everybody in the same network can read passwords and patient data. Browsers show a warning, and the Android app and modern browser functions need a secure connection. A **certificate** proves the name of the server. **Let's Encrypt** issues certificates free of charge and renews them automatically.

### With dhis2-server-tools
Set `fqdn=hmis.example.org` in the inventory. The name must already point to the public address of the server. Run the deployment again. For your own certificate, copy `customssl.crt` and `customssl.key` into `deploy/roles/proxy/files/` and set `SSL_TYPE=customssl`.

### By hand with Nginx
```
server {
  listen 443 ssl;
  server_name hmis.example.org;
  ssl_certificate     /etc/letsencrypt/live/hmis.example.org/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/hmis.example.org/privkey.pem;
  client_max_body_size 50M;

  location / {
    proxy_pass         http://127.0.0.1:8080/;
    proxy_set_header   Host              $host;
    proxy_set_header   X-Real-IP         $remote_addr;
    proxy_set_header   X-Forwarded-For   $proxy_add_x_forwarded_for;
    proxy_set_header   X-Forwarded-Proto https;
    proxy_read_timeout 480s;
  }
}
server { listen 80; server_name hmis.example.org; return 301 https://$host$request_uri; }
```
Test the file with `sudo nginx -t` before you reload with `sudo systemctl reload nginx`.

### The configuration file dhis.conf
```
connection.driver_class = org.postgresql.Driver
connection.url = jdbc:postgresql:dhis
connection.username = dhis
connection.password = LONG_RANDOM_PASSWORD
server.base.url = https://hmis.example.org
server.https = on
encryption.password = ANOTHER_LONG_RANDOM_PASSWORD
```

- `server.base.url` is used in e-mails for password recovery and in login redirects. Write no slash at the end.
- `server.https = on` makes the login cookie secure.
- `encryption.password` protects encrypted values, for example confidential attributes. If you lose it, these values cannot be read any more. Keep a copy in a safe place, separate from the backup.

::version Since version 2.43 the default connection pool is HikariCP, and several `connection.pool.*` settings of older guides are deprecated. Compare your file with the current reference after each upgrade.

::steps Check the connection from outside
1. Open the address without `https://` and check the redirect.
2. Click the lock symbol and read the name and the end date of the certificate.
3. Run `curl -I https://hmis.example.org` and look for the status 200 or 302.
4. Test the server with a public TLS checker, for example SSL Labs, and remove old protocols.
5. Try `http://SERVER:8080` from another network. It must not answer.
6. Put a reminder 30 days before the certificate ends, even if renewal is automatic.
::

::example Sunday, 02:00
A certificate bought for one year ended on a Sunday at 02:00. All 1,400 Android devices stopped synchronising, and browsers showed a warning. Many users simply clicked "continue", which is a bad habit. Since then the certificate is renewed automatically, and the monitoring sends an alarm 21 days before the end.
::

::exercise Find the mistake
Users receive password reset e-mails with the link `http://localhost:8080/...`. Which setting is wrong, and what is the correct value?
::answer
`server.base.url` is missing or wrong. It must be the address that users see, for example `server.base.url = https://hmis.example.org`. Restart DHIS2 after the change and send a test e-mail.
::

::check
? What does `sudo nginx -t` do?
* It tests the configuration without applying it
- It restarts the database
- It deletes the certificate
> Always test before you reload.

? Where must a copy of the encryption password be kept?
* In a safe place, separate from the backup
- In the name of the backup file
- In an e-mail to all users
> Without it, encrypted values in a restored database are lost.
::

::summary
- HTTPS protects passwords, patients and the Android app.
- Let's Encrypt certificates renew themselves; watch the date anyway.
- Test the proxy configuration before you reload.
- `server.base.url`, `server.https` and `encryption.password` need special care.
::

::read dhis2-manage, nginx, letsencrypt

@lesson Upgrades without fear | 50 | System Upgrades
obj:
- Distinguish patch and major upgrades
- Write an upgrade plan with tests and a way back
- Carry out the steps in the correct order

### Two kinds of upgrades
A **patch** release, for example from 2.42.1 to 2.42.2, contains fixes. Install it regularly, because it can close security holes. A **major** release, for example from 2.41 to 2.42, brings new functions and changes the structure of the database. DHIS2 changes the database automatically at the first start. **There is no automatic way back.** The only way back is a backup.

You can go over several major versions, but read the upgrade notes of **every** version between the old and the new one.

### The plan
| Phase | Weeks before | What |
|---|---|---|
| Inventory | 8 | Versions of all parts, custom apps, scripts, integrations, Android version |
| Reading | 7 | Upgrade notes of each version |
| Test upgrade | 6 | Copy of production on a test server |
| User tests | 5 to 2 | Real users test forms, dashboards, tracker, apps |
| Decision | 1 | Go or no go, in writing |
| Upgrade day | 0 | At a time with few users, never near a reporting deadline |
| Follow-up | after | Help desk ready, performance watched for two weeks |

### Upgrade day
1. Inform the users and show a maintenance page.
2. Stop DHIS2.
3. Make a full backup of database and files, and check it.
4. Upgrade Java, Tomcat or PostgreSQL, if needed.
5. Replace `dhis.war`, or change the version in the inventory and run the tools.
6. Start DHIS2 and follow the log. The database changes can take a long time. Do not interrupt them.
7. Clear the browser cache, check the version, and run the analytics tables.
8. Go through the test list. Then open the system.

### The way back
Decide **before** the upgrade when you will stop: for example "if the test list is not finished at 04:00, we restore". Restoring means the old version **and** the old database. An old `dhis.war` with a database that was already changed will not work.

::diagram flow | Decisions on upgrade day
Backup checked? > New version starts? > Analytics finishes? > Test list passed? > Open the system
Test list passed? > Restore old version and database
* Backup checked?: No upgrade without a readable backup.
* Restore old version and database: Agreed time limit, decided before the upgrade.
::

::steps Test an upgrade on a copy
1. Create a test instance with the current production version.
2. Restore yesterday's production backup into it.
3. Switch off e-mail and SMS on the copy, so that patients and users receive no messages.
4. Remove or replace personal data if testers should not see it.
5. Upgrade the copy and write down the time of each step.
6. Run the analytics tables and compare five indicators with production.
7. Let users of each programme go through their list.
8. Correct problems and repeat the test from step 2.
::

::example The forgotten dashboard app
A country upgraded on a Saturday. The core worked, but an old custom dashboard, used by the minister every Monday, showed an empty page. It used a function that had been announced for removal two versions earlier. In the next plan the first task is a list of all custom apps with their owners and the date of their last test.
::

::exercise Judge the plan
"We upgrade production on the 4th of the month at noon. If it fails, we copy the old war file back." Name three problems.
::answer
(1) The 4th is in the middle of the reporting period, and noon has many users. (2) There was no test on a copy and no user test. (3) The old war file alone does not work with a changed database; the backup of the database must be restored as well.
::

::check
? How do you return to the old version after a failed major upgrade?
* Restore the old version together with the database backup
- Install the old war file only
- Wait until the next release
> The new version has changed the database structure.

? What must be switched off on a copy of production?
* E-mail and SMS notifications
- The firewall
- The clock
> Otherwise real people receive messages from the test.
::

::summary
- Install patches regularly and plan major upgrades.
- Read the notes of every version in between.
- Test on a copy with real users.
- Decide the point of return before you start.
::

::read dhis2-manage, dhis2-implement, dhis2-dev

@quiz
? Which tool is recommended for a production installation on Ubuntu?
* dhis2-server-tools
- A spreadsheet
- Docker on a laptop
- The Windows installer
> It installs and configures all parts with Ansible.

? What are the user name and the password of a new DHIS2, before you change them?
* admin and district
- root and root
- dhis2 and password
- There is no user
> Everybody knows them. Change the password at once.

? Match the setting with its purpose.
server.base.url == Address used in e-mails and redirects
server.https == Makes cookies secure
encryption.password == Protects encrypted values
connection.password == Login to the database
> If the encryption password is lost, encrypted values cannot be read any more. Store it in the vault.

? A patch release can wait for three years, because it contains no new functions.
= false
> Patches contain security fixes.

? The upgrade finished, but analytics shows errors at 03:30. The agreed limit is 04:00. What do you do?
* Try to solve it until 04:00, then restore as agreed
- Open the system and hope
- Delete the analytics job
- Call the users at 03:30
> The limit was decided with a clear head. Keep it.

? Put into words: which three things belong into an inventory before a major upgrade?
* Custom apps and scripts
* Versions of Java, Tomcat and PostgreSQL
* Integrations and Android devices
- The colours of the dashboards
- The names of all patients
> Everything that depends on DHIS2 must be tested.

? Which command checks an Nginx configuration?
# nginx -t | sudo nginx -t
> Run it before each reload.

@module Operate with confidence
Now the system runs. You learn to back it up, watch it, protect it and repair it.

@lesson Backup and restore | 45 | Backup and Restoration
obj:
- Design a backup plan with the 3-2-1 rule
- Create and check a database dump
- Restore a system and measure the time

### What can go wrong
Disks fail, people delete the wrong object, upgrades break, criminals encrypt servers. A backup protects you only if it is **recent**, **complete**, **somewhere else** and **readable**.

### The 3-2-1 rule
Keep **3** copies of the data, on **2** different types of storage, with **1** copy in another place. For attacks add: one copy cannot be changed or deleted from the server itself.

### What belongs to the backup
- The database
- The file store below `DHIS2_HOME` (`files`)
- `dhis.conf` with the encryption password, stored separately and encrypted
- The configuration of Nginx and PostgreSQL, or the inventory of the tools

The analytics tables can be left out, because DHIS2 can create them again. This makes the dump much smaller:

```
sudo -u postgres pg_dump -Fc -T "analytics*" -T "_*" dhis \
  -f /var/backups/dhis2/dhis-$(date +%F).dump
```

`-Fc` is the compressed custom format. `-T` excludes tables by name. Check in your version that the pattern `_*` matches only resource tables.

### How often?
Two numbers guide the plan. **RPO** (recovery point objective): how much data may be lost? With one backup each night, up to a day. **RTO** (recovery time objective): how long may the system be away? Agree on both with the data owner. If an hour of data is too much, use continuous archiving of PostgreSQL (WAL archiving) or a second database server.

### Restore
A backup that has never been restored is only a hope. Practise every three months on a test server:

```
sudo -u postgres createdb -O dhis restoretest
sudo -u postgres psql -c "create extension postgis;" restoretest
sudo -u postgres pg_restore -d restoretest -j 4 /var/backups/dhis2/dhis-2026-12-14.dump
```

::warning Backups contain all patient data. Encrypt them before they leave the server, limit who can read them, and delete them after the agreed time.

::diagram flow | A daily backup that you can trust
Dump at night > Check size and list > Encrypt > Copy off-site > Delete old copies > Restore test every quarter
* Check size and list: A dump that is much smaller than yesterday is an alarm.
* Copy off-site: Another building or another provider.
* Restore test every quarter: Measure the time and write it down.
::

::video y-backup

::steps Run a restore test
1. Choose a backup from last week, not the newest one.
2. Copy it from the **off-site** place, because this is the copy you need after a disaster.
3. Decrypt it and create an empty database with the extensions.
4. Start the clock and run `pg_restore`.
5. Connect a test instance of the same DHIS2 version to the database. Switch off e-mail and SMS.
6. Log in, open a form of last month and a tracker record, and run the analytics tables.
7. Stop the clock. Compare the time with the agreed RTO.
8. Write a short protocol with date, file, duration and problems. Then delete the test data.
::

::example Backups of zero bytes
A server crashed after four years. There was a backup for each night. The files of the last seven months had the size 0, because the disk had been full and nobody looked. The hospital lost seven months of data. A script that compares the size with the day before, and sends an alarm, has eight lines.
::

::exercise Make a plan
A national system accepts at most 24 hours of lost data and eight hours without service. The dump needs one hour and the restore five hours. Is a nightly backup enough? What would you add?
::answer
The nightly backup meets the RPO of 24 hours. The restore takes five hours, plus time for the server, the check and analytics, so eight hours are close to the limit. Add: a prepared spare server or an image, an off-site copy, alarms, and a restore test every quarter to prove the time. If the time grows, use a standby database.
::

::check
? Which copy do you use for a restore test?
* The off-site copy
- The file that is still on the production server
- No copy, a list is enough
> After a disaster only the off-site copy exists.

? What does RPO describe?
* How much data may be lost
- How many people work at night
- How large the disk is
> RTO describes how long the system may be away.
::

::summary
- Three copies, two media, one other place.
- Database, files and configuration belong together.
- Encrypt backups and limit access.
- Only a restore test proves that a backup works.
::

::read dhis2-manage, postgres, nist-csf

@lesson Monitoring and performance | 45 | Performance Monitoring
obj:
- Choose the values that a server team should watch
- Find the cause of a slow system step by step
- Improve analytics and dashboards

### Watch before users call
Monitoring answers two questions. Is the service working now? Will it still work next month?

| Watch | Alarm when | Why |
|---|---|---|
| Address answers from outside | No answer for 2 minutes | Users see this |
| Disk use | Above 80% | A full disk stops the database |
| Memory and swap | Swap grows | The system becomes very slow |
| Processor load | High for more than 30 minutes | Heavy queries or an attack |
| Last backup | Older than 26 hours or much smaller | Silent failure |
| Last analytics run | Older than 26 hours | Dashboards show old data |
| Certificate | Less than 21 days left | Outage with an announcement |

The dhis2-server-tools can install server monitoring (Munin) and application monitoring (Glowroot). DHIS2 can also export metrics in the format of **Prometheus**, which are shown with **Grafana**. Begin with the seven values above. A simple alarm that works is better than a beautiful screen that nobody reads.

### A slow system
"DHIS2 is slow" is not a diagnosis. Ask: what exactly is slow, for whom, since when? Then follow the path of the request.

1. **One user or all users?** One user: network, computer, or very many organisation units.
2. **One page or all pages?** One dashboard: a heavy chart. Everything: server resources.
3. **Resources**: `top`, `free -h`, `iostat -x 5`.
4. **Database**: which queries run for a long time?

```
sudo -u postgres psql -c "select pid, now()-query_start as duration, left(query,80) from pg_stat_activity where state='active' order by 2 desc limit 5;"
```

5. **DHIS2 log**: errors, slow queries, jobs that run in the daytime.

### Typical improvements
- Run analytics at night, and limit the number of years in the settings.
- Check PostgreSQL parameters, especially `jit`, `shared_buffers` and `random_page_cost`.
- Give Java enough heap, but not more than the machine can give.
- Improve dashboards: fewer items, fewer facilities in one chart.
- Remove data elements and old metadata that nobody uses.
- Use a separate analytics database only for very large systems. PostgreSQL stays the primary database in this case.

::lab dhis2-server-terminal

::steps Set up a basic alarm
1. Choose a monitoring tool that can send messages to a group and not to one person.
2. Add a check of the public address from **another** network.
3. Add the disk, memory and load checks.
4. Add a check for the age and the size of the last backup.
5. Add a check for `lastAnalyticsTableSuccess` in `/api/system/info`.
6. Cause a false alarm on purpose and see whether the message arrives.
7. Agree who reacts on weekdays, at night and on holidays.
::

::example The export at 10:00
Every morning at 10:00 DHIS2 became slow for 40 minutes. The list of active queries showed a script of a partner that exported ten years of raw data every day. The team moved it to 03:00 and limited it to the last three months. The problem disappeared, and the partner received the data earlier than before.
::

::exercise Order the checks
A district reports: "The Kora dashboard needs two minutes. Everything else is fine. It started on Monday." Which three checks do you do first?
::answer
(1) Open the same dashboard with another account and another network, to see whether it is general. (2) Ask what changed on Monday: new items, more facilities, new relative periods. (3) Open the charts one by one and look at active queries at the same time. A server change is unlikely, because the other pages are fast.
::

::check
? Which alarm prevents a sudden stop of the database?
* Disk use above 80%
- Number of dashboards
- Colour of the logo
> PostgreSQL stops when it cannot write.

? Only one dashboard is slow. Where do you look first?
* At the charts of this dashboard
- At the certificate
- At the firewall
> General resources would affect all pages.
::

::summary
- Watch seven basic values and test the alarms.
- Ask what is slow, for whom and since when.
- Follow the request from user to database.
- Move heavy jobs to the night.
::

::read dhis2-manage, prometheus

@lesson Security of a DHIS2 server | 45 | Security
obj:
- Reduce the attack surface of a server
- Manage accounts, tokens and passwords
- React to a security incident

### Think like an attacker
Attackers search for open doors with programs. They rarely know who you are. Most successful attacks use old software, weak passwords, or a person who clicked a link. This is good news, because simple measures stop most of them.

### The server
- Only ports 443 and 80 are public. SSH is limited to known addresses or a VPN.
- SSH uses **keys**. Password login and direct root login are switched off.
- Security updates are installed automatically (`unattended-upgrades`), and the server is rebooted in a planned window.
- PostgreSQL accepts connections only from the application.
- Each part runs with its own user without administrator rights.
- `fail2ban` or a similar tool blocks addresses after many failed logins.

### The application
- The user `admin` is disabled. Each person has an own account.
- **Two-factor authentication** is required for all users with high rights.
- Passwords are long. The minimum length is set in System Settings.
- Few people have the authority ALL.
- Scripts use **personal access tokens** with an end date, allowed methods and, if possible, a list of allowed addresses.
- Self-registration is off, unless you have a reason and a process.
- Audit logs are kept and reviewed.

### The people
Write down who may do what. Train administrators to recognise false e-mails. Remove access on the day when somebody leaves. A contract with a hosting provider must say who can read the data, where it is stored and how an incident is reported.

### When something happens
1. **Do not switch the server off** without thinking: you lose traces in memory. Disconnect it from the network.
2. Inform the responsible person and the data protection officer. Laws often set a short time limit.
3. Save logs and a copy of the disk.
4. Find the way in. Close it.
5. Rebuild from clean sources and restore data from before the attack.
6. Change **all** passwords, tokens and keys.
7. Write a report and improve one thing at a time.

::diagram layers | Several walls, not one
Network: Firewall | VPN | Only 443 is public
Server: Updates | SSH keys | Separate users
Application: Two-factor login | Least rights | Tokens with end date
Data: Encryption | Backups | Audit log
People: Training | Clear roles | Incident plan
::

::steps Harden SSH
1. Create a key on your computer: `ssh-keygen -t ed25519`.
2. Copy it to the server: `ssh-copy-id admin@SERVER`.
3. Open a **second** connection and keep it open as a safety line.
4. Edit `/etc/ssh/sshd_config`: `PermitRootLogin no` and `PasswordAuthentication no`.
5. Test the file with `sudo sshd -t`.
6. Reload: `sudo systemctl reload ssh`.
7. Open a third connection with the key. Close the safety line only when it works.
8. Repeat for each administrator with an own key.
::

::example A token in a public folder
A developer published a script on a code platform. It contained a token with full rights to the national system and no end date. Somebody found it after four hours. The logs showed that all user accounts had been downloaded. The token was revoked, all passwords were reset, and the ministry had to inform the authority. A token with read rights for one resource and an end date would have made the damage very small.
::

::exercise Find the weak points
A server has: SSH open to the world with passwords, PostgreSQL on port 5432 open "for the analyst", DHIS2 2.38, one shared administrator account for a team of six. Name the risks and the order in which you act.
::answer
First close port 5432 and give the analyst a VPN or API access. Then restrict SSH, create keys and switch off passwords. Then create personal accounts with two-factor authentication and change the shared password. Then plan the upgrade, because 2.38 no longer receives fixes. Check the logs for signs of earlier access.
::

::check
? Which login method is recommended for SSH?
* Keys
- A shared password
- The user root without a password
> Keys cannot be guessed.

? A script must read one report every night. What do you give it?
* A token with read rights, an end date and few permissions
- The password of the administrator
- The authority ALL
> If it is stolen, the damage stays small.
::

::summary
- Close every port that users do not need.
- Keys, updates, two-factor login and personal accounts stop most attacks.
- Tokens have few rights and an end date.
- Prepare the incident plan before the incident.
::

::read dhis2-manage, nist-csf, owasp

@lesson Troubleshooting in production | 40 | Troubleshooting; Production Management
obj:
- Use a fixed order to analyse problems
- Recognise frequent problems and their cause
- Communicate during an incident and learn from it

### A fixed order
Stress leads to random actions. A fixed order protects you.

1. **Confirm** the problem yourself. Write down time, address, message.
2. **Limit** it: everybody or one group? Since when? What changed?
3. **Inform** users with the time of the next message.
4. **Look** at services, resources and logs, before you change anything.
5. **Change one thing** at a time and write it down.
6. **Check** with a normal user account.
7. **Learn**: short report without blame, one improvement.

### Frequent problems
| What users see | Frequent cause | First check |
|---|---|---|
| 502 or 503 | Tomcat or DHIS2 is not running | `systemctl status`, last lines of the log |
| 504 | A request takes too long | Active queries, proxy timeout |
| Page without layout after an upgrade | Old browser cache | Private window, clear cache |
| Empty charts | Analytics failed or is running | Scheduler, `/api/system/info` |
| "Out of memory" in the log | Java heap too small or a heavy export | `-Xmx`, running jobs |
| "Too many connections" | Pool larger than PostgreSQL allows | `max_connections`, number of instances |
| "No space left on device" | Old dumps, logs, large tables | `df -h`, `du -sh` |
| Android: certificate error | Certificate ended or chain incomplete | `curl -v`, TLS checker |

### The log of DHIS2
The main file is `dhis.log` in the folder `logs` below `DHIS2_HOME`. Tomcat has its own log for problems at the start. Search from the **first** error: later messages are often only consequences.

### Production management
Good operation has a rhythm. **Daily**: alarms, backup, analytics. **Weekly**: disk growth, failed logins, updates. **Monthly**: patches, accounts, integrity checks, restore of a single file. **Quarterly**: full restore test, access review. **Yearly**: capacity plan, upgrade plan, disaster exercise.

::lab dhis2-incident

::steps Write an incident report
1. Write the time line: when noticed, when informed, when solved.
2. Describe the effect: how many users, which services, any lost data.
3. Describe the cause in two sentences.
4. List what helped and what delayed you.
5. Choose one to three improvements with a name and a date.
6. Share the report with the team and the data owner.
7. After four weeks, check whether the improvements were done.
::

::example The fifth restart
DHIS2 stopped every few days with "Out of memory". Each time somebody restarted it, and the case was closed. After the fifth time, a new colleague read the log from the first error. Before each crash the same user had started an export of all tracker data as one file. She showed him how to export by month. There was no sixth time.
::

::exercise Which cause is most likely?
(a) All users see 502 since 07:10. The log ends at 07:09 with "OutOfMemoryError". (b) Charts are empty since this morning, data entry works. (c) After an upgrade one person sees a strange page, others do not.
::answer
(a) DHIS2 stopped because the Java heap was full; restart, then find the job or export that caused it. (b) The analytics job failed or is still running; look at the Scheduler and the log. (c) The browser cache of this person; try a private window.
::

::check
? What do you do before the first change during an incident?
* Look at services, resources and logs
- Update all software
- Delete the log
> Evidence first, then one change at a time.

? In a log with 300 error lines, which one is usually most useful?
* The first one
- The last one
- The longest one
> Later errors are often consequences.
::

::summary
- Confirm, limit, inform, look, change one thing, check, learn.
- Know the frequent causes behind each message.
- Read a log from the first error.
- Operation has a daily, weekly, monthly and yearly rhythm.
::

::read dhis2-manage, dhis2-community

@quiz
? Which backup plan follows the 3-2-1 rule?
* Production data, a copy on a backup disk, and an encrypted copy in another building
- Three copies on the same disk
- One copy on the laptop of the administrator
- A printed list of all data
> Three copies, two types of storage, one other place.

? Which tables can be left out of a daily dump, because DHIS2 can create them again?
* Analytics tables
- The users
- The data values
- The programs
> Run the analytics job after a restore.

? Match the message with the first check.
502 Bad Gateway == Is Tomcat running?
Empty charts == Did the analytics job finish?
No space left on device == `df -h`
Too many connections == `max_connections` and the pool
> Start with the part that the message names, and change nothing before you have looked.

? A backup file exists for each night. This proves that the data can be restored.
= false
> Only a restore test proves it.

? Which two measures protect SSH?
* Login with keys
* No direct login as root
- A short password that everybody knows
- Port 5432 open to the internet
> Port 5432 belongs to PostgreSQL and must be closed.

? What does RTO mean?
* The longest time that the system may be unavailable
- The size of the backup
- The number of restore attempts
- The name of a Linux tool
> RPO describes the data that may be lost.

? The disk has 92% use. In which order do you act?
* Find what grows, check copies, delete old files, set an alarm at 80%
- Restart the server and wait
- Delete the largest file at once
- Buy a new server today
> Know what you delete, then prevent the repetition.

@module Interfaces, apps and devices
DHIS2 is a platform. Other systems, apps and phones use its Web API.

@lesson The Web API: access and metadata | 45 | REST APIs; Metadata API
obj:
- Choose an authentication method for each use
- Query metadata with fields, filters and paging
- Import metadata with validation

### One door for everything
Each DHIS2 app talks to the server through the **Web API** under `/api`. Everything that a user can do on the screen, a program can do with a request, if it has the rights.

You will still see addresses with a version number, such as `/api/42/dataElements`. The current guide advises to leave the number out. Calls with and without a number behave the same, and the numbers will be removed one day.

### Authentication
| Method | Use | Remark |
|---|---|---|
| Personal access token (PAT) | Scripts and integrations | Header `Authorization: ApiToken d2pat_...`; limit methods, addresses and time |
| OpenID Connect | Single sign-on for people | Uses the identity system of the organisation |
| Basic authentication | Quick tests on test systems | Sends the password with each request; avoid it for integrations |

A token inherits the rights of its user. Create a separate user with a small role for each integration, and then a token for this user.

### Reading metadata
- `fields` selects the columns: `fields=id,name,categoryCombo[id,name]`
- `filter` selects the rows: `filter=name:ilike:malaria&filter=valueType:eq:NUMBER`
- `paging=false` returns everything; use it only for lists that you know are small
- `order=name:asc` sorts

Square brackets go into connected objects. This request shows data sets with the number of their data elements: `/api/dataSets?fields=name,dataSetElements~size`.

### Writing metadata
Send a JSON document to `/api/metadata`. Important parameters:

| Parameter | Values | Meaning |
|---|---|---|
| `importMode` | `VALIDATE`, `COMMIT` | Only check, or save |
| `importStrategy` | `CREATE_AND_UPDATE`, `CREATE`, `UPDATE`, `DELETE` | What may happen |
| `atomicMode` | `ALL`, `NONE` | Everything or nothing, or as much as possible |

Use `importMode=VALIDATE` first and `atomicMode=ALL` for real imports. If one object has an error, nothing is saved, and you never have half a data set.

::lab dhis2-api-write

::steps Create an account for an integration
1. Write down which data the integration reads or writes.
2. Create a user role with only these authorities.
3. Create a user such as `int-lab-results` with this role and the right organisation units.
4. Share the needed data sets with this user or a group for integrations.
5. Log in as this user and create a personal access token. Set an end date, allowed methods and allowed addresses.
6. Store the token in the secret store of the other system, not in the code.
7. Test one allowed and one forbidden request.
8. Put the end date of the token into the calendar of the team.
::

::example 40 requests or one
A partner's program reads 1,200 facilities one after the other, each with an own request, every hour. The server is busy, and the program needs 25 minutes. With one request, `/api/organisationUnits?fields=id,name,code,parent[id]&filter=level:eq:5&paging=false`, the same data arrives in two seconds. The program now runs once a day, because facilities do not change every hour.
::

::exercise Write the request
You need the identifier, name and value type of all data elements that belong to the data set with the identifier `abcdefghijk`. Which address do you use?
::answer
For example: `/api/dataSets/abcdefghijk?fields=dataSetElements[dataElement[id,name,valueType]]`. Another way is a filter on data elements: `/api/dataElements?filter=dataSetElements.dataSet.id:eq:abcdefghijk&fields=id,name,valueType&paging=false`.
::

::check
? Which header sends a personal access token?
* `Authorization: ApiToken d2pat_...`
- `Password: d2pat_...`
- `Content-Type: token`
> The word ApiToken comes before the token.

? What does `atomicMode=ALL` do?
* It saves either everything or nothing
- It imports data for all countries
- It deletes old metadata
> Half an import is difficult to repair.
::

::summary
- Use tokens of small, separate accounts for integrations.
- `fields` and `filter` make requests small and fast.
- Validate first, then commit with `atomicMode=ALL`.
- Leave version numbers out of new requests.
::

::read dhis2-api, dhis2-dev

@lesson Data, analytics and data exchange | 45 | Analytics API; Integration
obj:
- Send data values and read the import summary
- Use the analytics API and its variants
- Choose a pattern for the exchange with other systems

### Writing data values
Aggregate data is sent to `/api/dataValueSets`. The answer is an **import summary** with the numbers of imported, updated and ignored values and a list of conflicts. A status 409 with 5 conflicts and 995 imported values is possible, so the sender must read the details.

Use **codes** and not names to identify objects. The parameters `dataElementIdScheme=CODE` and `orgUnitIdScheme=CODE` allow the sender to use the codes of the master facility list. With `dryRun=true` nothing is saved.

Individual data is sent to `/api/tracker`. It is processed as a job, unless you ask for a direct answer with `async=false`.

### Reading results
| Address | Returns |
|---|---|
| `/api/analytics` | Aggregated values with dimensions `dx`, `pe`, `ou` |
| `/api/analytics/dataValueSet` | The same values in the format that another DHIS2 can import |
| `/api/analytics/events/query/PROGRAM` | Single events |
| `/api/dataValueSets` (GET) | Raw values as entered |

Large requests are expensive. Ask for one year and one level, not for everything.

### Patterns for integration
1. **File**: an export and an import by hand. Simple, slow, good for rare exchanges.
2. **Point to point**: a script sends data from A to B. Good for one connection. With ten systems it becomes a spider web.
3. **Middleware**: a system in the centre, such as OpenHIM or an integration engine, receives, transforms, logs and repeats messages. Good for national systems.
4. **Functions in DHIS2**: the **Data Exchange** app sends aggregated data from one DHIS2 to another or within the same system. The **Route** API lets apps call external services through the server.

### Rules for reliable exchange
- One system is the master for each kind of data. Facilities come from the facility registry, not from both sides.
- Every message can be sent twice without creating double data.
- Errors are stored and repeated. Nobody types them by hand.
- Both sides agree in writing on formats, times, contacts and changes.

::diagram sequence | A monthly transfer with error handling
actors: Hospital system | Integration layer | DHIS2
Hospital system > Integration layer: Monthly totals with facility codes
Integration layer > Integration layer: Checks codes and changes the format
Integration layer > DHIS2: POST dataValueSets
DHIS2 > Integration layer: Summary with 2 conflicts
Integration layer > Hospital system: Report with the 2 rows to correct
Hospital system > Integration layer: Corrected rows
Integration layer > DHIS2: Second message, no double values
::

::steps Plan an integration
1. Write the purpose in one sentence: who needs which data for what?
2. Name the master system for each data type.
3. Make a mapping table: code in A, code in B, unit, disaggregation.
4. Decide the pattern, the frequency and the time of day.
5. Define what happens with errors and who receives the report.
6. Build it on test systems with invented data.
7. Compare totals on both sides for one month.
8. Sign an agreement about data protection and changes, then go live.
::

::example Two codes for one hospital
The laboratory system used "H-014", DHIS2 used "HOSP014". For half a year the results of one hospital were rejected, and the program wrote the conflicts into a file that nobody read. After the correction, the integration sends a daily message with the number of rejected rows to a group of three people.
::

::exercise Choose a pattern
(a) A private clinic sends 20 numbers once a year. (b) Eight national systems exchange patients, facilities and stock. (c) A tracker instance shall deliver monthly totals to the national aggregate instance.
::answer
(a) A file, or data entry by the clinic. (b) Middleware with registries. (c) The Data Exchange app with program indicators, scheduled every night or every week.
::

::check
? What must an integration do with the import summary?
* Read the conflicts and report them
- Ignore it when the status is 200
- Print it once a year
> Single rows can fail while others succeed.

? Why is one system the master for facilities?
* Otherwise two lists drift apart
- Because DHIS2 can only store one facility
- To save disk space
> Changes must come from one place.
::

::summary
- Send aggregate data to `dataValueSets` and individual data to `tracker`.
- Read the import summary, not only the status code.
- Choose the simplest pattern that fits the number of systems.
- Agree on a master system, codes, errors and contacts.
::

::read dhis2-api, openhim, ohie-arch

@lesson Custom apps and app management | 40 | Custom Applications
obj:
- Install and update apps with App Management
- Decide whether a custom app is justified
- Name the tools for app development

### Apps are part of the platform
Every function on the screen is an app. **Core apps** come with DHIS2. Many of them can be updated separately from the server, so you can receive a new Data Visualizer without a major upgrade. Further apps are offered in the **App Hub** (apps.dhis2.org), and you can also build your own.

In the **App Management** app an administrator installs apps from the App Hub or from a zip file, updates them and removes them.

### Before you install an app
- Who maintains it? When was the last version published?
- Does it support your DHIS2 version?
- Which rights does it need? An app runs in the browser with the rights of the **logged-in user**.
- What happens with the data if the app disappears?

Test each app on the test system. Limit it to a role if only some users need it.

### Do we need our own app?
Ask in this order: Can configuration solve it? Does an existing app solve it? Can we improve an existing open-source app together with others? Only then build. A custom app costs money each year: DHIS2 has new releases, and somebody must adapt and test the app each time.

### Tools for developers
Web apps for DHIS2 are written in JavaScript, usually with React. The **DHIS2 Application Platform** provides a common structure, login and header bar:

```
d2 app scripts init my-app              # after: yarn global add @dhis2/cli
cd my-app
yarn start --proxy https://test-server.example.org
yarn build                              # creates a zip file for App Management
```

The exact commands change between versions of the platform. Look at the developer portal before you begin. The **UI library** offers buttons, tables and forms in the DHIS2 style, and **app runtime** offers functions for reading and writing data. Settings of an app can be stored in the **data store** of DHIS2 under `/api/dataStore`.

::warning An app can read everything that its user can read. Do not install apps from unknown sources on a production system.

::steps Introduce an app safely
1. Describe the need and check configuration and the App Hub first.
2. Read the description, the source code address, the licence and the version history.
3. Install it on the test system.
4. Test with a normal user, on a slow connection, and with your languages.
5. Look at the network requests of the browser: does the app send data to another server?
6. Decide with the data owner and document the decision.
7. Install it on production and give access through a role.
8. Add it to the inventory for upgrades with the name of the owner.
::

::example 14 apps, one developer
A ministry had 14 custom apps from different projects. After an upgrade five of them did not work. The developer had left three years before, and there was no source code. The team replaced nine apps with standard functions, two with apps from the App Hub, and kept three. For these three the code, the contract and the tests are now in one place.
::

::exercise App or configuration?
(a) The form should hide questions for men. (b) A programme wants a special calendar view of appointments for clinics. (c) Users want the logo of the ministry on the start page.
::answer
(a) Configuration: a program rule. (b) First look for functions in Capture, working lists and existing apps; if nothing fits and many clinics need it, a custom app or plugin may be justified. (c) Configuration in System Settings.
::

::check
? With whose rights does a DHIS2 app work?
* With the rights of the logged-in user
- Always with administrator rights
- Without any rights
> A dangerous app is more dangerous when an administrator opens it.

? What is the first question before you build an app?
* Can configuration or an existing app solve the problem?
- Which colour should it have?
- How many developers can we hire?
> The cheapest code is the code that you do not write.
::

::summary
- Core apps, App Hub and custom apps are managed in App Management.
- Check maintenance, version, rights and data flow before you install.
- A custom app costs money every year.
- The Application Platform and the UI library are the standard tools.
::

::read dhis2-dev, dhis2-code

@lesson Managing Android devices | 40 | Android Configuration
obj:
- Use the Android Settings app to control all devices
- Decide on synchronisation, encryption and reserved values
- Plan device management and support

### Settings from the centre
Hundreds of phones cannot be configured by hand. The **Android Settings** app is a web app in DHIS2. It sets rules for all devices that log in to this server. Without it, each user can change the settings on the device.

| Section | Examples |
|---|---|
| General | Number of reserved values, encryption of the database on the device, permission for screenshots |
| Synchronisation: global | How often configuration and data are synchronised |
| Synchronisation: program and data set | How many records are downloaded, for which period and organisation units |
| Appearance | Filters on the home screen, look of programs |
| Analytics | Charts for a person or a program on the device |

### Good starting values
- **Configuration sync**: once a day. More often costs data volume without benefit.
- **Data sync**: every 30 or 60 minutes when connected, and by hand in the evening.
- **Downloaded records**: only what the user needs. Ten thousand records make a cheap phone slow.
- **Reserved values**: calculate persons per day × days without connection × 2.
- **Encryption of the device database**: on, when personal data is stored. It costs a little speed.
- **Screenshots**: off for sensitive programs.

The function **User Sync Test** in this app shows how much data a certain user would download. Test the user with the most organisation units before you distribute devices.

### Managing the devices
A **mobile device management** (MDM) system installs the app, updates it, blocks other apps, and can delete a lost device from a distance. For more than about 50 devices it is worth the effort.

Keep a list: serial number, SIM card, person, date, condition. Plan for loss and damage of 10 to 20% each year, for power banks and cases, and for a small stock of spare devices.

### Versions
The Android app has its own version. Each version supports a range of server versions. Test a new app version with a few users before the rest receives it. Update the app **before** a server upgrade if the notes ask for it.

::diagram flow | A device from the box to the field
Register serial number > Install through MDM > Log in on Wi-Fi > First sync > Test on training server > Hand over with signature > Daily sync > Support and repair
* First sync: Needs time and a good connection, so do it in the office.
* Hand over with signature: The user knows the rules for loss and private use.
::

::steps Prepare 100 devices for a campaign
1. Install the Android Settings app on the server and set the values above.
2. Run the User Sync Test for the largest district.
3. Install the capture app on five devices and let users work for one week.
4. Correct the settings and the forms.
5. Install all devices through the MDM and do the first sync on office Wi-Fi, in groups of ten.
6. Number each device and note the person.
7. Train the users: sync every evening, what to do with errors, what to do after a loss.
8. Watch the number of records per device every day, and call devices that are silent.
::

::example The silent phone
In a campaign with 60 teams the dashboard showed 59 active devices each evening. The administrator called the last team on day two. They had synchronised with the wrong account, and all records were in error. The correction took ten minutes. In the campaign before, the same mistake was found after three weeks.
::

::exercise Calculate reserved values
Teams register 35 persons per day and are without a connection for up to 6 days. How many reserved values do you set for each device? What else do you tell the teams?
::answer
35 × 6 = 210. With a reserve factor of 2, set about 420. Tell the teams to refill the values when they have a connection, to synchronise before they leave, and never to delete local data while records are waiting.
::

::check
? Which app sets the synchronisation of all Android devices centrally?
* Android Settings
- Data Entry
- Maps
> It is a web app that you install on the server.

? A user can see 900 facilities and the phone becomes slow. What do you change?
* Limit the organisation units and the number of downloaded records
- Buy a larger SIM card
- Turn off encryption for all programs
> Download only what the user needs.
::

::summary
- Control devices with the Android Settings app and an MDM system.
- Download little, synchronise often, encrypt personal data.
- Calculate reserved values from real numbers.
- Watch silent devices every day.
::

::read dhis2-android, dhis2-manage

@quiz
? Which authentication do you choose for a nightly script?
* A personal access token of a user with few rights
- The password of the head of the unit
- No authentication
- A cookie copied from the browser
> The token can be limited and withdrawn.

? Match the address with its purpose.
/api/dataValueSets == Send aggregate data values
/api/tracker == Send individual data
/api/analytics == Read aggregated results
/api/metadata == Import metadata
> Aggregate values, individual data, analytics and metadata have separate addresses and separate rights.

? A POST to `/api/dataValueSets` returns 990 imported and 10 conflicts. The transfer was complete.
= false
> Ten rows are missing. They must be corrected and sent again.

? What is the best way to read 2,000 organisation units with their parents?
* One request with `fields=id,name,parent[id]&paging=false`
- 2,000 single requests
- A screenshot of the tree
- A database password for the partner
> Small requests in large numbers slow down the server.

? Which three questions do you ask before you install an app?
* Who maintains it?
* Does it support our version?
* Which data does it send, and where?
- Does it have a dark mode?
- Is it the newest entry in the list?
> An app works with the rights of the user who opens it.

? Eight national systems must exchange data. Which pattern do you recommend?
* A middleware in the centre
- 28 scripts between single systems
- Excel files by e-mail
- One shared administrator account
> A central layer transforms, logs and repeats messages.

? A phone with personal data is lost. Which measures help most?
* Encrypted device database, PIN and remote deletion through MDM
- A colourful case
- A longer charging cable
- A letter to the finder
> Prepare these measures before the device leaves the office.

@exam
? Tomcat runs, Nginx runs, but users see 504 when they open one large report. What is the most likely explanation?
* The request takes longer than the time limit of the proxy
- The certificate has ended
- The user has no account
- The disk is full
> Improve the query first. A longer limit only hides the problem.

? You have 24 GB of memory for DHIS2 and PostgreSQL. A colleague sets `-Xmx20g` and `shared_buffers = 8GB`. What do you say?
* Together this is more than the machine has, so it will swap or crash
- This is ideal
- Java should receive all memory
- PostgreSQL needs no memory
> Leave memory for the system, for sorts and for the file cache.

? Which action is allowed on the production database by hand?
* A `SELECT` with a read-only user
- `DELETE FROM datavalue`
- `UPDATE users SET password`
- `DROP TABLE program`
> Changes go through the application or the Web API.

? An upgrade from 2.40 to 2.43 is planned. What do you read?
* The upgrade notes of 2.41, 2.42 and 2.43
- Only the notes of 2.43
- Only the marketing page
- Nothing, because DHIS2 updates itself
> Changes add up over the versions.

? The nightly dump is 38 GB on Monday and 2 GB on Tuesday. What do you think?
* Something is wrong, and I check it today
- The compression has improved
- Good, it saves space
- The users deleted data at night
> A sudden change in size is an alarm.

? Which statement about encryption is correct?
* Without the encryption password of dhis.conf, encrypted values cannot be read after a restore
- The password is stored in the backup automatically
- Encryption makes backups unnecessary
- HTTPS encrypts the database on the disk
> Keep the password separately and safely.

? A partner asks for port 5432 "to read data directly". What do you offer?
* A Web API account with limited rights, or a VPN and a read-only user after a written agreement
- The port, open to the internet
- The password of the user postgres
- A copy of the full database by e-mail
> An open database port is one of the most dangerous doors.

? Three instances of DHIS2 each have a pool of 80 connections. PostgreSQL has `max_connections = 200`. What can happen?
* "Too many connections" under load
- Nothing
- The data is deleted
- The certificate changes
> 3 × 80 = 240, which is more than 200.

? Which order is correct for an incident?
* Confirm, inform, look at evidence, change one thing, check, report
- Restart, restart, restore, inform
- Blame, restore, look at evidence
- Change five settings, then look at the log
> The order protects data and nerves.

? You test a copy of production. Patients receive SMS messages from it. What was forgotten?
* To switch off notifications on the copy
- To change the logo
- To delete the analytics tables
- To buy a certificate
> Do it before the copy starts for the first time.

? Which two changes make a long list of facilities faster to read through the API?
* Select only the needed `fields`
* Read it once a day and store it
- Use the authority ALL
- Send a separate request for each facility
> Facilities change rarely.

? The Android app downloads all records of the country to each phone. This is a safe default.
= false
> It is slow, expensive and a risk if the phone is lost.

@assignment Run DHIS2 as a service | 100 | 14
You prepare a small DHIS2 service and prove that it can be operated by others. Use a virtual machine or a computer with Ubuntu, or the local Docker lab if you have no server. Use invented data only.

### Part 1. Installation and hardening
Install DHIS2. Document versions, addresses, firewall rules, the first login, the certificate (or explain how you would get one) and the changes for security.

### Part 2. Backup and restore
Create a backup, delete one object on purpose, and restore it into a second database. Measure the time. Hand in the commands, the output and a one-page backup plan with RPO and RTO.

### Part 3. Monitoring and incident
Describe your seven alarms with limits and recipients. Then cause a small problem, for example stop the database, and write an incident report with time line, cause and improvement.

### Part 4. Web API
Create an account for an integration. Send ten data values with one intentional error, read the summary, correct the error, and read the result. Hand in requests and answers without passwords or tokens.

### Part 5. Handbook
Write an operations handbook of three to five pages. A colleague must be able to start, stop, back up and restore the system with it. Ask a colleague to test one procedure and describe the result.

@rubric
- Installation and security | 25 | The system runs, versions fit together, standard password changed, ports and SSH protected, decisions explained
- Backup and restore | 25 | A real restore is shown with output and duration; the plan names RPO, RTO, off-site copy and encryption
- Monitoring and incident report | 20 | Useful alarms with recipients; the report has a time line, cause and one realistic improvement
- Web API work | 15 | Account with few rights, conflict found and corrected, no secrets in the document
- Handbook tested by a colleague | 15 | Clear steps, tested by another person, corrected after the test

@checklist Production readiness of a DHIS2 server
- Versions of DHIS2, Java, Tomcat and PostgreSQL fit together and are supported
- Standard password changed and the user "admin" disabled
- Only ports 80 and 443 are public; SSH uses keys
- HTTPS works, HTTP is redirected, certificate renewal is automatic
- PostgreSQL parameters are set, including jit off
- Daily encrypted backup with an off-site copy
- Restore test passed and time measured
- Alarms for address, disk, memory, backup, analytics and certificate tested
- E-mail sending tested
- Two-factor authentication active for all administrators
- All services start after a reboot
- Test system exists and looks different
- Handbook written and tested by a second person
- Contacts for nights and holidays agreed

@config DHIS2 server configuration guide
This guide collects the settings of the course. Values are examples for a small server. Adapt them to your machine, and compare them with the official installation guide of your version.

### Ports
| Port | Service | Open for |
|---|---|---|
| 443 | HTTPS (proxy) | Everybody |
| 80 | Redirect to HTTPS | Everybody |
| 22 | SSH | Administrators, VPN or known addresses |
| 8080 | Tomcat | Proxy only |
| 5432 | PostgreSQL | DHIS2 only |

### PostgreSQL (example for 16 GB of memory)
```
max_connections = 200
shared_buffers = 3GB
effective_cache_size = 8GB
work_mem = 24MB
maintenance_work_mem = 1GB
random_page_cost = 1.1
max_locks_per_transaction = 96
jit = off
```

### Java
```
export JAVA_HOME='/usr/lib/jvm/java-17-openjdk-amd64/'
export JAVA_OPTS='-Xms3g -Xmx6g'
export DHIS2_HOME='/home/dhis/config'
```

### Backup script (example)
```
#!/bin/bash
set -euo pipefail
D=/var/backups/dhis2; F=$D/dhis-$(date +%F).dump
sudo -u postgres pg_dump -Fc -T "analytics*" dhis > "$F.part"
mv "$F.part" "$F"
pg_restore --list "$F" > /dev/null          # the dump can be read
[ "$(stat -c%s "$F")" -gt 1000000 ]          # and it is not almost empty
gpg --batch --yes --encrypt --recipient backup@example.org "$F"
rsync -a "$F.gpg" backup@offsite.example.org:/dhis2/
rm "$F"
find "$D" -name "*.gpg" -mtime +14 -delete
```
The script stops at the first error because of `set -e`. Send its result to your monitoring, and use an own key pair for the encryption.

### Rhythm of operation
| When | What |
|---|---|
| Daily | Alarms, last backup, last analytics run |
| Weekly | Disk growth, failed logins, updates |
| Monthly | Patches, accounts, integrity checks |
| Quarterly | Restore test, access review |
| Yearly | Capacity, major upgrade, disaster exercise |

@trainer
**Suggested plan for five days.** Day 1: architecture, Linux and PostgreSQL with the SQL lab. Day 2: installation with dhis2-server-tools on one virtual machine per pair, then HTTPS. Day 3: upgrade planning in groups, then an upgrade of the training machines; backup and restore. Day 4: monitoring, security, terminal lab and incident scenario. Day 5: Web API, integration, apps and Android settings, then presentation of the handbooks.

**What participants find difficult.** Linux permissions and services: let each person draw the owner and the rights of three files. The difference between restoring the war file and restoring the database: play the failed upgrade with two boxes and two labels. The import summary of the API: ask how many rows were saved before you show the answer.

**Preparation.** You need virtual machines with Ubuntu (at least 8 GB of memory), SSH access from the classroom, and a working internet connection for the installation. Test the complete installation one day before with the same versions. Prepare one broken server for the troubleshooting session, for example with a full disk or a wrong database password. Without servers, use the simulated terminal and API labs.

**Discussion questions.** When was the last restore test in your organisation? Who is called at night? Which knowledge exists in only one head?

**Assessment.** The restore is the most important part. Accept it only with output and a measured time. In the handbook, look for exact names of services and paths. Remove points if passwords or tokens appear in the document, and ask the participant to change them.

@glossary
- Ansible: A program that brings servers into a described state
- Atomic import: An import that saves everything or nothing
- Certificate: A file that proves the name of a server and allows encryption
- Connection pool: A set of open database connections that the application shares
- DHIS2_HOME: The folder with dhis.conf, files and logs
- Heap: The memory that Java may use, set with -Xmx
- Import summary: The answer of DHIS2 with imported values and conflicts
- LXD container: A light, separated Linux system on a server
- MDM: Mobile device management, the central control of phones and tablets
- Middleware: Software between systems that receives, changes and forwards messages
- Personal access token: A key for the Web API with an end date and limits
- Reverse proxy: A web server in front of the application
- RPO: The amount of data that may be lost
- RTO: The time that a system may be unavailable
- Tomcat: The Java server that runs DHIS2
- WAL: The write-ahead log of PostgreSQL, needed for recovery
