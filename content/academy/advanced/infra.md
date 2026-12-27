@course adv-infra
academy: advanced
code: ADH 620
level: 6
levelname: Advanced · Infrastructure
title: Digital Health Infrastructure and DevOps
difficulty: Expert
version: Ubuntu Server 24.04 LTS, PostgreSQL, MySQL or MariaDB, Nginx, Docker and Kubernetes. Commands are written for current stable releases. Check the notes of your version
reviewed: December 2026
tags: Linux, Ubuntu, PostgreSQL, MySQL, Docker, Kubernetes, Nginx, TLS, DNS, cloud, backup, monitoring, security, DevOps, CI/CD
professions: itsupport, developer, admin
summary: Build, protect, deploy, observe and recover the servers that carry health information systems, from one Ubuntu machine to containers and the cloud.
description: This course is for people who are responsible when a health system does not answer at three o'clock in the morning. You work with Ubuntu Server, harden it, run PostgreSQL and MySQL, publish an application with a domain, Nginx and TLS, package it with Docker, understand when Kubernetes helps and when it does not, automate changes with a pipeline, choose between a data centre and the cloud, and practise backup, monitoring and incidents. Four terminal laboratories and one incident scenario let you make mistakes without damage.
audience: System administrators, DevOps engineers, developers, and technical staff of ministries and hospitals.
prereq: Basic use of a computer network and a command line; Experience with one server application is useful
icon: 🛠️

@intro
A clinic does not see your server. It sees that the page opens, or that it does not. If you do your work well, nobody knows your name. If a disk is full on the last day of the month, 900 facilities know it.

This course does not teach every command of every product. It teaches a way of working that is the same for DHIS2, OpenMRS, a FHIR server or a laboratory system: describe the system in files, give each part the smallest right, test the way back before you need it, and measure instead of guessing. We begin with one Linux machine, because most systems in health still run on one. Then we add a web entrance, containers, a pipeline and monitoring. At each step you also learn when **not** to use a tool. A small team with one well-managed server serves patients better than a small team with a cluster that nobody understands.

@outcomes
- Work safely on an Ubuntu server with files, users, services and logs
- Harden a server and control access
- Install, tune, copy and check PostgreSQL and MySQL databases
- Publish an application with a domain, Nginx and TLS
- Package and run applications with Docker and Compose
- Explain Kubernetes and decide whether it is needed
- Automate tests and deployments
- Compare hosting models, and plan backup and recovery
- Monitor a system, and lead an incident

@competencies
- Describes infrastructure in files and not only in memory
- Uses the smallest set of rights for people and programs
- Proves a backup with a restore
- Stays calm, communicates and learns without blame during incidents

@module The machine and its data
One server, well understood.

@lesson Linux and Ubuntu Server | 50 | Linux; Ubuntu Server
obj:
- Move and work with files on the command line
- Manage services, packages and logs
- Find the reason for a full disk or a slow machine

### Why Linux?
Most health information systems run on Linux, because it is free, stable and can be controlled from far away through a thin connection. **Ubuntu Server LTS** gets security updates for at least five years. LTS versions appear every two years. Use them for production, and avoid the versions in between.

### The structure
| Folder | Content |
|---|---|
| `/etc` | Configuration |
| `/var/log` | Logs |
| `/var/lib` | Data of programs, for example databases |
| `/home` | Folders of the users |
| `/opt`, `/srv` | Own applications |
| `/tmp` | Temporary files, can be deleted |

### Fifteen commands
`ls -l`, `cd`, `pwd`, `cat`, `less`, `tail -f`, `cp`, `mv`, `mkdir`, `grep`, `find`, `df -h`, `du -sh`, `free -h`, `top`. With these, you solve most daily tasks. `man COMMAND` explains the rest.

A powerful idea is the **pipe**: the output of one command is the input of the next one.

```
sudo du -xh /var --max-depth=2 | sort -h | tail -5
grep ERROR app.log | cut -d' ' -f3 | sort | uniq -c | sort -rn | head
```

The first line shows the five largest folders. The second one counts which error is the most frequent.

### Packages and services
```
sudo apt update && sudo apt upgrade
sudo apt install postgresql
systemctl status postgresql
sudo systemctl restart nginx
sudo systemctl enable myapp
journalctl -u myapp --since "1 hour ago"
```

`enable` means: start after each boot. `start` means: start now. Many night calls come from a service that was started but never enabled.

### Permissions
`-rw-r-----  1 app  adm` means: the owner `app` may read and write, the group `adm` may read, and all others nothing. The famous `chmod 777` gives everything to everybody. It repairs the symptom and opens the house.

### Look before you act
Three commands before each change: `hostname` (Am I on the right machine?), `whoami` (Who am I?), `pwd` (Where am I?).

::diagram flow | A machine is slow
Users complain > Is it the network?: ping and curl
Is it the network? > Provider or cable: yes
Is it the network? > Disk full?: no, df -h
Disk full? > Find the folder: yes, du
Disk full? > Memory used up?: no, free -h
Memory used up? > Which process?: yes, top
Memory used up? > Look into the application log: no
* Disk full?: The most frequent reason, and the easiest one to prevent.
* Look into the application log: Read the first error, not the last one.
::

::steps First hour on a new server
1. Check name, version and time: `hostnamectl`, `timedatectl`.
2. Install the updates, and restart if the kernel has changed.
3. Create your personal user, and add it to the group `sudo`.
4. Look at the disks: `lsblk` and `df -h`. Is there an own disk for the data?
5. List the running services and the open ports: `systemctl --type=service`, `ss -tulpn`.
6. Remove or stop what is not needed.
7. Switch on automatic security updates.
8. Write everything into the server book: name, purpose, address, owner, date.
::

::lab adv-linux

::example 40 GB in one file
The server of a district stops accepting data. `df -h` shows 100%. The junior administrator wants to delete old backups. The senior asks for one minute of patience and runs `du`. A single log has 40 GB: a program writes the same warning 300 times per second, since the certificate of a partner expired last week. They copy the last lines, empty the file, limit the log with `logrotate`, and call the partner. The backups stay. Two months later they need one of them.
::

::exercise Read the lines
What does each line tell you, and what do you do? (a) `/dev/sda2  196G  189G  7G  97% /var` (b) `-rwxrwxrwx 1 root root 1204 db-password.txt` (c) `myapp.service: loaded (disabled); active (running) since Mon`
::answer
(a) The disk for `/var` is almost full. 7 GB can last a day or an hour. Find the largest folders with `du`, look at logs and old dumps, and plan more space. Set an alarm at 80%. (b) Everybody on the machine can read **and change** the password file. Set `chmod 600`, give it to the user of the program, and change the password, because you do not know who has read it. (c) The service runs now, but it will not start after a reboot. Use `sudo systemctl enable myapp`, and test it with a planned restart.
::

::check
? A service runs, but after a power failure it is gone. What was forgotten?
* systemctl enable
- chmod 777
- A second mouse
> Start is now, enable is after each boot.

? What do you do before you delete something on a server?
* Check the name of the machine, the folder, and what the file is
- Delete quickly
- Restart
> Three commands take three seconds.
::

::summary
- Ubuntu LTS is a stable basis for health systems.
- Fifteen commands and the pipe solve most daily tasks.
- Services are started and enabled, and logs are read with journalctl.
- Look at machine, user and folder before every change.
::

::read ubuntu, nist-csf

@lesson Access and security hardening | 45 | Security Hardening
obj:
- Protect the remote access with SSH keys
- Reduce the attack surface with a firewall and updates
- Notice attacks and store secrets safely

### How servers are lost
Most servers are not broken by a genius. They are found by a program that tries addresses and passwords day and night. The usual doors are: a weak password, an old version, a service that should not be public, and a secret in a public place. If you close these four, you are safer than most.

### SSH with keys
A key has two parts. The private part stays on your computer, protected by a passphrase. The public part lies on the server.

```
ssh-keygen -t ed25519 -C "aisha@ministry"
ssh-copy-id aisha@server
```

Then forbid passwords in `/etc/ssh/sshd_config`:

```
PasswordAuthentication no
PermitRootLogin no
AllowUsers aisha peter
```

Check the file with `sudo sshd -t`, reload, and **test in a second window before you close the first one**. This rule has saved many journeys to a data centre.

### Fewer doors
```
sudo ufw default deny incoming
sudo ufw allow from 10.20.9.0/24 to any port 22 proto tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

A database port never belongs on the internet. If somebody needs it, use a VPN or an SSH tunnel.

### Fewer rights
- One account for each person. No shared `admin`.
- Programs run with an own user without a shell.
- `sudo` only for the commands that are needed, and every use is logged.
- Leave the group on the last working day.

### Updates
`unattended-upgrades` installs security updates automatically. Plan a window for restarts every month. A known hole that is six months old is an invitation.

### Secrets
Passwords and keys belong in a store for secrets, for example Vault, or in a protected file with the permission 600. Not in the code, not in a chat, not in the history of the shell. If a secret has been visible, change it. Deleting the message does not help.

### Notice
`fail2ban` blocks addresses after several wrong attempts. Send the logs to a second machine, so that an attacker cannot erase them. Look every week: who signed in, when, and from where?

::diagram layers | Protection in layers
Network: Firewall | VPN | No public database
Access: SSH keys | Personal accounts | Second factor
System: Updates | Few services | Own users for programs
Data: Encryption | Secrets in a store | Backup offline
Watch: Logs on a second machine | Alarms | Weekly look
* Access: The most frequent door of an attack.
* Data: The last layer, if all others fail.
::

::steps Harden an Ubuntu server
1. Create personal users with SSH keys, and test the sign-in.
2. Forbid passwords and the direct sign-in of `root`, and test in a second window.
3. Close all ports except those that you can explain.
4. Install the updates, and switch on automatic security updates.
5. Stop and remove services that nobody uses.
6. Give each application an own user, and check the permissions of its files.
7. Send logs to a second machine, and install fail2ban.
8. Check the result with a list such as the CIS benchmark, and write down exceptions with a reason.
::

::example 11,000 attempts before breakfast
A new test server gets a public address on Tuesday at 16:00. On Wednesday at 07:00 the log shows 11,340 attempts to sign in, with names such as `root`, `admin`, `test`, `oracle` and `postgres`. Nobody had announced this server anywhere. One of the accounts was `test` with the password `test123`. It had been created "only for today". At 02:12 somebody signed in. The machine was deleted and built again from the description files in 40 minutes. The lesson cost one night and no data.
::

::exercise Judge the wishes
(a) A supplier wants the port 5432 open to the internet "for the remote support". (b) A colleague wants `NOPASSWD: ALL` for his user, because typing the password is annoying. (c) A developer sends the database password by a messenger.
::answer
(a) No. Offer a VPN with a personal account, limited in time, only to this machine, and with a log. Often a look at a shared screen is enough. (b) Allow only the two or three commands that he needs without a password, for example the restart of one service. With `ALL`, a stolen laptop owns the server. (c) Change the password now. Then give the developer access to the store for secrets. Explain it without blame: a message stays on several telephones and servers for years.
::

::check
? You change the SSH configuration. What do you do before you close the window?
* Test the sign-in in a second window
- Restart the building
- Nothing
> An error would lock you out.

? A secret was visible in a chat. What helps?
* Change the secret
- Delete the message
- Hope
> You do not know who has copied it.
::

::summary
- Keys instead of passwords, personal accounts instead of shared ones.
- Only explained ports are open, and databases are never public.
- Security updates are automatic, and restarts are planned.
- Logs go to a second machine, and secrets into a store.
::

::read ubuntu, nist-csf, owasp

@lesson PostgreSQL and MySQL for health systems | 50 | PostgreSQL; MySQL
obj:
- Create databases and users with the smallest rights
- Tune the most important settings
- Find slow queries and make consistent dumps

### Two families
**PostgreSQL** is used by DHIS2, OpenSRP, many FHIR servers and Kobo. **MySQL** and **MariaDB** are used by OpenMRS, Bahmni and OpenClinic GA. The application decides, not your taste. Look at the supported versions of the application before you upgrade the database.

### Create a database
PostgreSQL:
```
sudo -u postgres createuser --pwprompt dhis
sudo -u postgres createdb --owner=dhis dhis2
sudo -u postgres psql -c "GRANT CONNECT ON DATABASE dhis2 TO report;"
```

MariaDB:
```
CREATE DATABASE openmrs CHARACTER SET utf8mb4;
CREATE USER 'openmrs'@'localhost' IDENTIFIED BY '…';
GRANT ALL ON openmrs.* TO 'openmrs'@'localhost';
```

The application has rights on **its** database. A report user may only read. Nobody works as `postgres` or `root`.

### Four settings that matter
| PostgreSQL | MariaDB, MySQL | Meaning | Beginning |
|---|---|---|---|
| `shared_buffers` | `innodb_buffer_pool_size` | Memory for data | 25% (PostgreSQL), 50 to 70% on a pure database server (MySQL) |
| `work_mem` | `sort_buffer_size` | Memory for one sorting step | Small. It is used many times in parallel |
| `max_connections` | `max_connections` | Parallel connections | Not too high. Use a pool |
| `log_min_duration_statement` | `long_query_time` | Write slow queries into a log | 1 to 2 seconds |

Change one value, measure, and write it down. Copied "magic settings" from the internet were made for another machine.

### Slow queries
`EXPLAIN (ANALYZE, BUFFERS) SELECT …` shows the plan of a query and the time of each step. "Seq Scan" on a table with 40 million rows means that everything is read. An **index** can help, like the register at the end of a book. But every index costs time when data is written, and an application such as DHIS2 or OpenMRS manages its own indexes. Do not change its tables without asking the project.

### Consistent dumps
```
pg_dump --format=custom --file=dhis2-$(date +%F).dump dhis2
mysqldump --single-transaction --routines openmrs | gzip > openmrs-$(date +%F).sql.gz
```

`pg_dump` always gives a consistent picture. For MySQL, `--single-transaction` does this for tables of the type InnoDB. For large databases, use a copy of the files with an archive of the changes. Then you can go back to an exact minute (point-in-time recovery).

### Maintenance
PostgreSQL must clean up old versions of rows: `VACUUM`. The *autovacuum* does it alone, if you do not switch it off. Look at the size of the largest tables every month.

::diagram flow | A slow report
Report needs 90 seconds > Slow query log
Slow query log > EXPLAIN shows the plan
EXPLAIN shows the plan > Index is missing: many rows are read
EXPLAIN shows the plan > Old statistics: wrong estimate
EXPLAIN shows the plan > Too much data: report over ten years
Index is missing > Ask the project
Old statistics > ANALYZE
Too much data > Run at night on a copy
* Ask the project: Do not change the tables of an application alone.
* Run at night on a copy: Reports never compete with care.
::

::steps Take over an unknown database server
1. Which version is running, and until when does it get updates?
2. Which databases exist, how large are they, and who owns them?
3. Which users exist, with which rights, and from which addresses may they connect?
4. Is there a dump of last night? Copy it, and restore it on another machine.
5. Look at memory, connections and the slow query log.
6. Look at the free disk space, and at the growth of the last three months.
7. Set an alarm for disk, connections and failed backups.
8. Write one page with the state and the three most urgent steps.
::

::example The index that saved a morning
The page "patients of today" of a hospital needs 14 seconds. The team orders a bigger server for 9,000. While they wait, somebody looks at the plan of the query: for each click, 2.1 million rows of visits are read, because there is no index on the date in a table that a local developer had added. With one line, the page needs 0.2 seconds. The new server is still useful. It becomes the second machine for the restore test.
::

::exercise Find the problem
(a) The application says "too many connections", but the machine is not busy. (b) After an import of 30 million rows, all queries are slow. (c) The dump of the MySQL database has been 2.1 GB for a year, and since Tuesday it is 300 MB.
::answer
(a) Connections are opened but not given back, or the pool is larger than the limit of the database. Look at the list of connections: many with the state *idle*? Correct the pool of the application, and do not only increase the limit. (b) The statistics are old. Run `ANALYZE` (PostgreSQL) or `ANALYZE TABLE` (MySQL), and look at the plan again. (c) The dump is not complete, for example because the disk was full, a right was removed or a table is damaged. Look at the end of the file and at the log, repair it today, and compare with the last good dump.
::

::check
? Which user should the application use for the database?
* An own user with rights only on its database
- root
- The user of the director
> If the application is attacked, only one database is in danger.

? What does EXPLAIN ANALYZE show?
* How the database executes a query, and where the time goes
- The meaning of life
- The price of the server
> Measure before you buy hardware.
::

::summary
- The application decides the database and its version.
- One user per purpose, with the smallest set of rights.
- Memory, connections and the slow query log are the first settings.
- Dumps are consistent, checked and restored.
::

::read postgres, mysql, mariadb

@quiz
? Match the command with the question.
df -h == Is a disk full?
journalctl -u app == What does the service write?
ss -tulpn == Which ports are open?
systemctl enable app == Start after each boot
> Small commands, large effect.

? Which port must never be open to the internet?
* The port of the database
- 443
- None
- The port of the coffee machine
> Use a VPN or a tunnel.

? A file with a password has the permission 777. What do you do?
* Set 600, and change the password
- Nothing
- Rename the file
- Print it
> You do not know who has read it.

? The database server has 64 GB, and the MySQL buffer has 128 MB. What is the consequence?
* Almost everything is read from the disk, and the system is slow
- The data is safer
- The network stops
- Nothing
> On a pure database server, begin with 50 to 70% of the memory.

? Which measures stop most automatic attacks?
* SSH keys instead of passwords
* Security updates
- A secret name for the server
- A longer cable
> Weak passwords and old versions are the usual doors.

? Increasing max_connections is always the right answer to "too many connections".
= false
> Often the application does not give connections back.

@module Deliver applications
From the domain name to an automatic deployment.

@lesson Domain names, Nginx and TLS | 50 | Domain Configuration; Nginx; SSL
obj:
- Explain how a name becomes an address
- Configure Nginx as a reverse proxy
- Get, install and renew certificates

### From the name to the server
A browser asks the **DNS**: which address has `hmis.health.example`? Important records:

| Record | Meaning |
|---|---|
| A, AAAA | Name to IPv4 or IPv6 address |
| CNAME | Name to another name |
| MX | Mail server |
| TXT | Text, for example proofs of ownership |
| CAA | Which authority may issue certificates |

The **TTL** says how long others may remember the answer. Before a move, reduce it to 300 seconds, one day earlier. The domain must belong to the institution, not to a private person or a supplier, and the bill must be paid by somebody who will still be there next year.

### Nginx in front
Nginx receives requests, handles TLS and passes them to the application:

```
server {
    listen 80;
    server_name hmis.health.example;
    return 301 https://$host$request_uri;
}
server {
    listen 443 ssl;
    server_name hmis.health.example;
    ssl_certificate     /etc/letsencrypt/live/hmis.health.example/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/hmis.health.example/privkey.pem;
    add_header Strict-Transport-Security "max-age=31536000" always;
    client_max_body_size 50m;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 120s;
    }
}
```

Test with `sudo nginx -t`, and then `sudo systemctl reload nginx`. *Reload* does not interrupt the users.

### TLS
People say "SSL", but the modern protocol is **TLS** 1.2 and 1.3. A certificate connects a name with a key, and an authority signs it. **Let's Encrypt** gives free certificates that end after 90 days, or earlier, so the renewal must be automatic:

```
sudo certbot --nginx -d hmis.health.example
sudo certbot renew --dry-run
```

In a network without internet, use the DNS method or an own authority. Set an alarm 21 days before the end. An expired certificate is the most embarrassing failure, because its date was known.

### Typical errors
| Message | Meaning |
|---|---|
| 502 Bad Gateway | Nginx works, the application does not answer |
| 504 Gateway Timeout | The application is too slow |
| 413 Request Entity Too Large | Increase `client_max_body_size` |
| Certificate not valid | Wrong name, expired, or an intermediate certificate is missing |

::diagram flow | From the name to the page
Browser asks for a name > DNS answers with an address
DNS answers with an address > Nginx on port 443
Nginx on port 443 > Certificate checked: name and date
Certificate checked > Application on 127.0.0.1
Application on 127.0.0.1 > Database
Certificate checked > Warning in the browser: expired or wrong name
* Nginx on port 443: The only public door.
* Warning in the browser: Users learn to ignore warnings. This is dangerous.
::

::steps Publish an application
1. Make sure that the domain belongs to the institution, and note the end date.
2. Create the A record, and check it with `dig hmis.health.example`.
3. Install Nginx, and create the configuration for port 80.
4. Get the certificate, and test the automatic renewal.
5. Add the settings for the proxy, test, and reload.
6. Let the application listen only on 127.0.0.1.
7. Test from outside with a tool for TLS, and with an old telephone of a health worker.
8. Set two alarms: page not reachable, and certificate ends in 21 days.
::

::lab adv-nginx-tls

::example The domain of a former colleague
In 2019 a friendly developer registered the domain of a national programme with his private credit card. In 2024 he works in another country, and the card has expired. On a Friday the name stops working. After 30 days a company buys it and shows advertisements for casinos to 4,000 health workers. The programme needs a new name, new settings on every telephone and four months. Today the ministry owns all domains, for ten years in advance, with two technical contacts.
::

::exercise Find the reason
(a) The page works on the server with `curl http://127.0.0.1:8080`, but the browser shows 502. (b) After the change of the server, half of the users still see the old one. (c) The certificate is valid until March, but some Android telephones show a warning.
::answer
(a) Nginx passes the request to another port or address than 8080, or the application was not running when it was asked. Compare `proxy_pass` with the port, and look into the error log of Nginx. (b) Their DNS servers still remember the old address, because the TTL was one day. Wait, and keep the old server running until nobody arrives. Next time, reduce the TTL earlier. (c) The intermediate certificate is missing. Use `fullchain.pem` and not only `cert.pem`. Newer browsers can find it alone, older ones cannot.
::

::check
? What do you do with the TTL before a move of a server?
* Reduce it one day earlier
- Increase it
- Delete the domain
> Then the new address is known quickly.

? The browser shows 502. Which part works?
* Nginx
- The application
- Nothing at all
> The proxy answers, the application behind it does not.
::

::summary
- DNS connects names with addresses, and the institution owns the domain.
- Nginx is the public door and passes requests to local applications.
- Certificates are renewed automatically and have an alarm.
- 502, 504 and 413 have clear reasons.
::

::read nginx, letsencrypt, ubuntu

@lesson Docker and Compose | 50 | Docker
obj:
- Explain images, containers, volumes and networks
- Run an application with Docker Compose
- Avoid typical mistakes in production

### The idea
"It works on my computer" is an old joke. **Docker** packs an application with everything that it needs into an **image**. A running image is a **container**. The same image runs on the laptop, on the test server and in production.

| Word | Meaning | Comparison |
|---|---|---|
| Image | Packed application, does not change | A recipe with all ingredients |
| Container | Running copy | The dish |
| Volume | Place for data outside the container | The fridge |
| Network | Containers find each other by name | The kitchen |
| Registry | Store for images | The library |

A container can be deleted and created again at any time. **Data in a container is lost with it.** Data belongs into a volume.

### Compose
A file describes all parts:

```yaml
services:
  app:
    image: registry.health.example/hmis:2.4.1
    restart: unless-stopped
    ports: ["127.0.0.1:8080:8080"]
    environment:
      DB_HOST: db
      DB_PASSWORD_FILE: /run/secrets/db_password
    secrets: [db_password]
    depends_on:
      db: { condition: service_healthy }
  db:
    image: postgres:16
    restart: unless-stopped
    volumes: ["db-data:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
volumes:
  db-data:
secrets:
  db_password:
    file: ./secrets/db_password
```

`docker compose up -d` starts everything, `docker compose ps` shows the state, `docker compose logs -f app` the log, and `docker compose down` stops it. Be careful with **`down -v`**: the `-v` deletes the volumes, and with them the database.

### Rules for production
1. Name an exact version, for example `2.4.1`. `latest` can be another program tomorrow.
2. Publish ports only on `127.0.0.1`. Docker can bypass the rules of a simple firewall.
3. Set limits for memory and processor.
4. Do not run the program in the container as `root`.
5. Scan images for known weaknesses, and update them every month.
6. Limit the size of the logs.
7. Back up the volumes, or better: dump the database.

### When not?
For one application with a good package and one administrator who knows it, a normal installation is fine. Docker is an additional thing that must be understood. It helps when you have several applications, frequent releases or the same system in many places.

::diagram layers | A small Compose installation
Entrance: Nginx with TLS on the host
Containers: App 2.4.1 | PostgreSQL 16
Internal network: App finds the database by the name db
Data: Volume db-data | Secrets | Nightly dump
Host: Ubuntu | Docker | Monitoring
* Data: Lives longer than every container.
* Entrance: The app listens only on 127.0.0.1.
::

::steps Move an application into Compose
1. List the parts: application, database, files, scheduled jobs.
2. Look for official images, and read who maintains them.
3. Write the Compose file with exact versions, volumes and health checks.
4. Put secrets into files with the permission 600, and exclude them from the version control.
5. Start it on a test machine, and load a copy of synthetic data.
6. Delete the containers, start them again, and check that all data is there.
7. Test the backup and the restore.
8. Write the update procedure: new version in the file, pull, up, test, way back.
::

::lab adv-docker

::example down -v
A trainee cleans up on a Friday. In a forum he reads: `docker compose down -v` "removes everything nicely". It does. The register of 61,000 vaccinations is gone in two seconds. The last dump is from Thursday night, and it was tested in October. After 50 minutes the system runs again, and 340 entries from Friday are typed from the paper forms. The trainee is not dismissed. He writes the page "Dangerous commands" for the server book, and since then the production volumes are marked as `external`, so that this command cannot delete them.
::

::exercise Improve the file
A Compose file contains: `image: hmis:latest`, `ports: ["5432:5432"]` for the database, `DB_PASSWORD: admin123` in clear text, and no volume. Name the four problems and the solutions.
::answer
(1) `latest`: use an exact version, so that a restart does not become an unplanned upgrade. (2) The database port is open on all addresses. Remove `ports` completely, because the application finds the database through the internal network. For maintenance use `docker compose exec db psql`. (3) The password is in the file, and it is weak. Create a random one, use a secret file, exclude it from the version control, and change the old one. (4) Without a volume, the database is empty after an update of the container. Add a named volume to `/var/lib/postgresql/data`, and test it by deleting the container.
::

::check
? Where does data belong?
* In a volume, outside the container
- In the image
- In the container
> Containers are deleted and created again.

? Why is the tag latest dangerous in production?
* It can be another version after the next pull
- It is too long
- It costs money
> An upgrade must be a decision.
::

::summary
- Images do not change, containers are replaceable, and data lives in volumes.
- Compose describes an installation in one file.
- Exact versions, local ports, limits and secrets make it ready for production.
- `down -v` deletes data.
::

::read docker, github-actions, openmrs-code

@lesson Kubernetes: what it does and when you need it | 45 | Kubernetes
obj:
- Explain the main objects of Kubernetes
- Read the state of an application with kubectl
- Decide whether a cluster fits the team

### The idea
Docker runs containers on one machine. **Kubernetes** runs them on many. You describe the wish: "three copies of this application, version 2.4.1, reachable under this name". Kubernetes compares wish and reality all the time. If a machine dies, it starts the copy somewhere else.

| Object | Task |
|---|---|
| **Pod** | The smallest unit: one or several containers that belong together |
| **Deployment** | Keeps the wished number of pods, and changes versions step by step |
| **Service** | A stable name and address for changing pods |
| **Ingress** | The web entrance with names and TLS |
| **ConfigMap, Secret** | Settings and secrets |
| **PersistentVolumeClaim** | A request for disk space |
| **Namespace** | A separate area, for example `test` and `production` |

```yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: fhir, namespace: production }
spec:
  replicas: 3
  selector: { matchLabels: { app: fhir } }
  template:
    metadata: { labels: { app: fhir } }
    spec:
      containers:
        - name: fhir
          image: registry.health.example/fhir:7.2.0
          readinessProbe:
            httpGet: { path: /fhir/metadata, port: 8080 }
          resources:
            requests: { memory: 1Gi, cpu: 500m }
            limits: { memory: 2Gi }
```

`readinessProbe` tells when a pod may receive requests. `requests` and `limits` prevent one application from taking everything.

### Look and act
```
kubectl get pods -n production
kubectl describe pod fhir-6c9d-x2x7k -n production
kubectl logs fhir-6c9d-x2x7k -n production --previous
kubectl rollout undo deployment/fhir -n production
```

`describe` shows the events at the end, and there is often the reason: image not found, too little memory, no disk.

### Do you need it?
Kubernetes solves problems of **scale and change**: many services, many releases, high availability, several teams. It creates new ones: network, storage, upgrades every few months, security. Honest questions:

1. Do we have at least two people who understand it, also at night?
2. Do we have more than about ten services, or a real need for no interruption?
3. Who runs the control part? A managed service in the cloud, or we?
4. Is our main problem really that one machine is not enough?

If most answers are *no*, two well-managed servers with Compose, a tested backup and a second machine are the better choice. Databases in particular are often easier outside the cluster.

::diagram flow | Wish and reality
File with the wish > Kubernetes compares: all the time
Kubernetes compares > Nothing to do: equal
Kubernetes compares > Start a new pod: one is missing
Kubernetes compares > Replace step by step: new version
Start a new pod > Ready?
Replace step by step > Ready?
Ready? > Receives requests: yes
Ready? > Old version stays: no
* Ready?: The probe asks the application itself.
* Old version stays: A broken release does not reach the users.
::

::steps Decide about Kubernetes
1. List your services, releases per year, and interruptions of the last year with reasons.
2. Mark which interruptions a cluster would have prevented. Often it is less than half.
3. List the skills in the team, and who could learn it with time.
4. Calculate the cost of three years for both ways, with training and night duty.
5. Try it with one service that is not critical, for three months.
6. Break it on purpose: switch off one machine, and deliver a wrong version.
7. Ask the team: do we sleep better with it?
8. Write the decision with the reasons, and the date when you will check it again.
::

::lab adv-kubernetes

::example The cluster of one person
A programme with 40 facilities gets a cluster with nine machines from a consultant. It is modern and beautiful. The consultant leaves. In the 14th month a certificate inside the cluster expires, and nothing can be changed any more. The only person who has learned it is on maternity leave. After six days the team moves the three applications to one server with Compose. It is less modern. It has run for two years, and three people can repair it. The right size of a solution is the size of the team.
::

::exercise Read the state
You see: `fhir-6c9d-x2x7k 0/1 CrashLoopBackOff 14 (2m ago) 51m`. What does it mean, and which three commands do you use? What could be the reason if the log ends in the middle of the start?
::answer
The container starts, stops and is started again, 14 times in 51 minutes, with growing pauses. Commands: `kubectl describe pod …` for the events and the reason of the last stop, `kubectl logs … --previous` for the log of the container that has died, and `kubectl rollout history deployment/fhir` to see whether a new version was delivered 51 minutes ago. If the log ends in the middle, the memory limit was probably reached: `describe` then shows `OOMKilled`. Increase the limit or reduce the memory of the application. If a new release is the reason, go back with `kubectl rollout undo`, and look for the error later.
::

::check
? What does a Deployment do?
* It keeps the wished number of pods and changes versions step by step
- It buys servers
- It stores patient data
> You describe the wish, and Kubernetes creates it.

? A team of two people runs three applications for 40 facilities. What is a good start?
* One or two servers with Compose, a tested backup and a second machine
- A cluster with nine machines
- No server
> The right size is the size of the team.
::

::summary
- Kubernetes compares wish and reality on many machines.
- Pods, deployments, services and ingress are the basic objects.
- `describe`, `logs` and `rollout undo` help in most problems.
- It is worth it for many services and enough people, not as a decoration.
::

::read kubernetes, docker, nginx

@lesson DevOps and automatic delivery | 45 | DevOps; CI/CD
obj:
- Explain DevOps as a way of working
- Describe the steps of a pipeline
- Deliver a change with a safe way back

### More than a tool
In many organisations, developers want change, and operators want calm. **DevOps** brings them into one team with one goal: small changes, often, with quality. The most important tools are not programs but habits: everything in version control, reviews by a second person, automatic tests, and learning after errors.

### Everything in version control
Not only the program. Also the configuration of Nginx, the Compose files, the scripts for the backup and the dashboards. Then you can answer three questions in one minute: What has changed? Who did it, and why? How do we go back? Secrets are the exception. They never belong there.

### The pipeline
**CI** (continuous integration): each change is built and tested automatically. **CD** (continuous delivery): a tested change can be delivered with one click, or automatically.

```yaml
name: test and deliver
on:
  push: { branches: [main] }
jobs:
  test:
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/test.sh
  deliver:
    needs: test
    environment: production
    runs-on: ubuntu-24.04
    steps:
      - uses: actions/checkout@v4
      - run: ./scripts/deploy.sh "$GITHUB_SHA"
```

The setting `environment: production` can demand that a person approves the step. For health systems this is a good idea: the machine tests, and a person decides about the time.

### Infrastructure as code
With **Ansible**, a file describes how a server should look: packages, users, settings. With **Terraform** or **OpenTofu**, you describe machines, networks and disks in a cloud. A new server is then a matter of minutes, and the disaster recovery is a file and not a memory.

### Ways to deliver
| Way | Idea | Good for |
|---|---|---|
| Replace | Stop old, start new | Small systems at night |
| Rolling | Copies are replaced one by one | Several copies |
| Blue and green | Two complete environments, switch between them | Fast way back |
| Canary | First 5% of the users | Large systems |

Changes of the **database** are the difficult part. First add, then use, later remove. A column that the old version needs is not deleted in the same release.

::diagram flow | The way of a change
Change in version control > Review by a second person
Review by a second person > Automatic tests
Automatic tests > Back to the author: failed
Automatic tests > Test environment
Test environment > Approval by a person
Approval by a person > Production
Production > Automatic check
Automatic check > Way back: failed
Automatic check > Done: good
* Approval by a person: The machine tests, and a person chooses the time.
* Way back: One command, and it was practised.
::

::steps Build your first pipeline
1. Put the configuration of one application into version control. Remove all secrets first.
2. Write a script that tests it, for example `nginx -t` and `docker compose config`.
3. Let the script run after each change.
4. Write a script that delivers to the test server, and run it from the pipeline.
5. Add a check after the delivery: does the page answer, can a test user sign in?
6. Write the way back as a script, and practise it.
7. Add production with an approval.
8. Measure: how long does a change need, and how many changes cause a problem?
::

::example From Friday night to Tuesday morning
A team delivered four releases per year, always on Friday night, always with pizza, and every second time with a bad Saturday. Each release contained 60 changes, and nobody knew which one had broken something. They began with small steps: automatic tests, one change at a time, Tuesday at 10:00 when everybody is there. In the next year they delivered 71 times. Three deliveries had a problem, and each one was taken back in less than ten minutes. The pizza is now eaten at lunch.
::

::exercise Order the steps
You must rename the column `phone` to `telephone` in a database that is used by the application day and night. Describe the steps without an interruption.
::answer
(1) Add the new column `telephone`, and leave `phone`. (2) Deliver a version that writes into both columns and reads the old one. (3) Copy the old values into the new column in small groups. (4) Compare the counts, and deliver a version that reads the new column and still writes into both. (5) Watch it for some days. The way back is still possible. (6) Deliver a version that uses only `telephone`. (7) Weeks later, after a backup, remove `phone`. It needs four deliveries instead of one, but nobody notices anything.
::

::check
? What does not belong into version control?
* Secrets
- Scripts
- The configuration of Nginx
> The history keeps everything for ever.

? Why are small deliveries safer than large ones?
* You know which change caused a problem, and the way back is short
- They are more beautiful
- They need no tests
> 60 changes in one night hide the reason.
::

::summary
- DevOps is a way of working: small changes, reviews, tests, learning.
- A pipeline builds and tests, and a person approves the production.
- Infrastructure is described in files.
- Database changes happen in steps: add, use, remove.
::

::read github-actions, docker, dhis2-tools

@quiz
? Match the message with the meaning.
502 == The application behind the proxy does not answer
413 == The uploaded file is too large
CrashLoopBackOff == The container starts and stops again and again
NXDOMAIN == The name does not exist in the DNS
> Each message points to one layer.

? What is lost when a container without a volume is deleted?
* The data in it
- The image
- The Compose file
- The server
> Containers are replaceable, data is not.

? When does a certificate from Let's Encrypt need your attention?
* When the automatic renewal fails, and the alarm tells you
- Every morning
- Never, it is valid for ever
- Only at the installation
> The renewal is automatic, and the alarm protects you.

? Which statements about a good pipeline are correct?
* Tests run after each change
* The way back was practised
- Passwords are stored in the code
- Production is changed by hand afterwards
> What is changed by hand is overwritten by the next delivery.

? A pod shows OOMKilled. What happened?
* It used more memory than its limit
- The network was cut
- The image was not found
- The user was deleted
> Look at the limit and at the memory settings of the application.

? Every health programme needs Kubernetes.
= false
> It needs a system that its team can run at night.

@module Operate and recover
Where it runs, how you see it, and how you get it back.

@lesson Cloud, data centre or own server room | 45 | Cloud Infrastructure
obj:
- Compare hosting models with honest criteria
- Explain shared responsibility
- Calculate the cost of three years

### Four models
| Model | You do | The provider does |
|---|---|---|
| Own server room | Everything: power, cooling, hardware, network, system | Nothing |
| National data centre or colocation | System and application | Room, power, network |
| Infrastructure as a service (virtual machines) | System and application | Hardware, network, virtual machines |
| Managed service (database, Kubernetes, software) | Data, users, configuration | Almost everything else |

### Shared responsibility
A cloud provider protects the cloud. **You** protect what you put into it: accounts, rights, updates of your machines, encryption, backup. Most incidents in clouds come from an open storage or a stolen key, and not from a broken data centre.

### Questions for a health system
1. **Law**: where may health data be stored and processed? Some countries demand a place inside the country, others a contract and safeguards. Ask the data protection authority, and do not trust rumours.
2. **Network**: how do the facilities reach it? What happens if the sea cable is cut? Measure the delay from a rural facility.
3. **People**: who can run it, day and night?
4. **Money**: hardware needs a large sum once, the cloud needs a smaller sum every month, for ever. Can your budget pay a monthly bill in a foreign currency?
5. **Exit**: how do we get our data out, in which format, in how many days? Test it once a year.

### Mixed models
Many countries choose a mixture: production in the national data centre, encrypted backup in another place, a test environment in the cloud, and small local servers in hospitals that continue to work without a connection.

### Cost of three years
Do not compare "a server for 12,000" with "a virtual machine for 400 per month". Add: second machine, storage, power, cooling, guard, network, replacement of disks, licences, working time and training. On the other side: traffic, storage, backups, support plan, currency risk, training. Often the working time is the largest line in both lists.

::diagram layers | Who is responsible?
Always you: Data | Users and rights | Legal basis | Exit plan
Usually you: Application | System updates | Backup | Monitoring
Depends on the model: Database | Containers | Virtual machines
Usually the provider: Hardware | Power | Cooling | Building
* Always you: No contract takes this away.
* Depends on the model: Read the contract line by line.
::

::steps Compare hosting for one system
1. Write the needs: users, data, growth, availability, recovery time, law.
2. Choose three realistic options.
3. Calculate the cost of three years with the same list for each one.
4. Give points for law, network, people, money and exit.
5. Visit the data centre, or read the reports of the audits.
6. Measure the delay from two rural facilities.
7. Test the exit: export everything, and start it in another place.
8. Write one page for the decision, with the risks that remain.
::

::example The bill in September
A programme moves its data warehouse to a cloud. The calculation says 700 per month. In September the bill is 6,200. A dashboard for the public loads 40 GB of pictures every day, and each gigabyte that leaves the cloud costs money. Nobody had set a budget alarm. The team moves the pictures to a cheaper service, sets a limit and an alarm at 80% of the budget, and names one person who looks at the cost every Monday. In the cloud, every architecture decision is also a financial decision.
::

::exercise Decide
A ministry wants to host a national register of vaccinations with 12 million people. There is a national data centre with good power and two administrators, but slow procurement. A cloud region exists in another country of the continent. The law demands a permission for storage outside the country. What do you propose?
::answer
One possible answer: production in the national data centre, with two machines in different rooms and a support contract for hardware, because procurement is slow. Two administrators are not enough for night duty: add a partner for the second level, or two more people within a year. An encrypted copy of the backup in another place: first in a second government building, and in the cloud region if the authority gives the permission. The test environment with synthetic data can be in the cloud, because no law is touched. Plan the exit in both directions. Write down what would change the decision, for example no permission, or more than two long failures per year.
::

::check
? Who is responsible for user rights in a cloud service?
* You
- The provider
- Nobody
> Shared responsibility: data and access stay with you.

? Which cost is forgotten often in a cloud?
* Traffic that leaves the cloud
- The colour of the logo
- The first month
> Set a budget alarm on the first day.
::

::summary
- Each model moves some work to a provider, but never the responsibility for the data.
- Law, network, people, money and exit decide.
- Compare the complete cost of three years.
- Mixed models are often the best answer.
::

::read who-diig, nist-csf, africacdc-dts

@lesson Backup and disaster recovery | 45 | Backup and Disaster Recovery
obj:
- Design a backup for a recovery goal
- Automate and check it
- Practise the recovery

### Begin with the end
Do not ask "How do we make a backup?", but "How do we get back?" Two numbers are decided with the owner of the system:

- **RPO**, recovery point objective: how much data may be lost? "At most one hour."
- **RTO**, recovery time objective: how long may it take? "At most four hours."

| Need | Method |
|---|---|
| RPO 24 hours | Dump every night |
| RPO 15 minutes | Archive of the changes (WAL, binary log) |
| RPO seconds | Replication to a second machine, plus backups |
| RTO days | New hardware is bought |
| RTO hours | A prepared machine and a practised script |
| RTO minutes | A running copy that takes over |

Each step costs more. A training system does not need the RTO of an emergency room.

### 3-2-1-1-0
**Three** copies, **two** kinds of media, **one** in another place, **one** that cannot be changed or is offline, **zero** errors in the restore test. The fourth number was added because of attackers who encrypt or delete backups first.

### What belongs to a backup?
Database, uploaded files, configuration, keys and certificates, the description of the infrastructure, and the **knowledge**: who does what? A backup that only one person can restore is a risk.

### Automate and check
A script makes the dump, checks the size and the end, encrypts it, copies it, deletes old ones, and sends a message in both cases. A second system checks whether a **new** file exists. A script cannot report that it was never started.

Keep: 7 daily, 4 weekly, 12 monthly copies. Look at the law: some data must be kept, and some must be deleted.

### Practise
| How often | Exercise |
|---|---|
| Every week | An automatic restore into an empty database, with a count |
| Every quarter | A complete restore on another machine, by hand, with a stopwatch |
| Every year | A disaster game: "The data centre has burnt. Begin." |

::diagram flow | A backup that you can trust
Database and files > Script at 01:00
Script at 01:00 > Check: size, end, checksum
Check > Alarm: not good
Check > Encrypted copy in another building
Encrypted copy in another building > Copy that cannot be changed
Copy that cannot be changed > Automatic restore: every week
Automatic restore > Counts compared
* Alarm: A second system also looks each morning for a new file. If there is none, the script never ran.
* Copy that cannot be changed: The last hope after an attack.
::

::video y-backup

::steps Prepare the disaster game
1. Choose a scenario: fire, encryption by an attacker, an administrator who left angrily.
2. Tell the management and the users that it is an exercise.
3. Give the team only what would really be there: the backup in the other building and the documents.
4. Start the stopwatch.
5. Note every question that nobody can answer, for example "Where is the key?"
6. Stop when a test user has done three real tasks in the restored system.
7. Compare with RPO and RTO.
8. Write the list of improvements with names, and plan the next date.
::

::example The backup was encrypted too
On a Sunday, 31 servers of a regional health office are encrypted by an attacker. The backup is excellent: every hour, on a large disk that is connected to all servers. It is encrypted too. One thing survives: a small external disk that an administrator took home every Friday because of a rule that everybody found old-fashioned. The office loses two days instead of six years. Since then, "old-fashioned" is a compliment there, and the storage in the other building refuses to delete files for 30 days, even for administrators.
::

::exercise Choose the method
Which RPO, RTO and method do you propose for: (a) the learning platform, (b) the electronic record of a hospital, (c) the national reporting system in the first week of the month, (d) the website with opening hours?
::answer
(a) RPO 24 hours, RTO two days. A dump every night is enough. (b) RPO 15 minutes or less, RTO one hour. An archive of the changes, a second machine with replication that can take over, paper procedure, and nightly dumps because replication copies errors. (c) In this week RPO one hour, RTO four hours. In the rest of the month, 24 hours and one day can be enough. The needs of a system can change with the calendar. (d) The page is in version control. RPO zero, RTO one hour: deliver it again to any server.
::

::check
? Replication runs perfectly. Do you need backups?
* Yes, because deletions and errors are replicated too
- No
- Only on holidays
> A deleted table is deleted on both sides.

? Why does a second system check whether a new file exists?
* A script cannot report that it never started
- To use more electricity
- It is not useful
> Silence must create an alarm.
::

::summary
- RPO and RTO are decided with the owner, and they decide the method.
- 3-2-1-1-0: with one copy that cannot be changed and zero errors in the test.
- Automate, check, and let a second system watch.
- Practise every week, quarter and year.
::

::read postgres, nist-csf, ubuntu

@lesson Monitoring and incidents | 45 | Monitoring
obj:
- Choose measurements that matter for users
- Create alarms that people take seriously
- Lead an incident and learn from it

### What do you measure?
Begin outside, with the eyes of the user: does the page answer, how fast, can a test user sign in and save? Then go inside.

**Four golden signals**: *latency* (how long?), *traffic* (how much?), *errors* (how many fail?), *saturation* (how full?). Add for health systems: age of the last backup, waiting messages, end of the certificate, number of reports that arrived today.

### Tools
- **Prometheus** collects numbers over time, and **Grafana** shows them.
- **Alertmanager** sends alarms and combines them.
- Logs: a central place, for example Loki or OpenSearch.
- A simple check from **outside** your network. If the whole data centre is dark, the internal monitoring is dark too.

For a single server, a small tool and ten good checks are enough.

### Good alarms
An alarm at night means: a person must do something **now**. All others wait until the morning. If the telephone rings 30 times per week and 28 of them are nothing, people learn to sleep on. This is called alarm fatigue, and you know it from hospitals.

Each alarm has three parts: what is happening, what is the effect, and the first step. "Disk /var 85%, full in about 9 hours. See page 12 of the server book."

### An incident
Give roles, also in a team of three:

1. **Lead**: decides, does not type.
2. **Technician**: looks and repairs, one change at a time.
3. **Voice**: informs users and management every 30 minutes, also if there is nothing new.

Write a timeline. First make it work again, then look for the deep reason.

### After it
Within five days, write a review **without blame**: what happened, what was the effect, what helped, what made it difficult, what do we change? People who are punished hide the next error. "The administrator made a mistake" is not a reason. Why was the mistake so easy?

::diagram cycle | From the alarm to learning
Alarm with effect and first step
Roles: lead, technician, voice
Stop the damage
Repair one thing at a time
Inform every 30 minutes
Review without blame
Improve and practise
* Roles: Also three people need them.
* Review without blame: Ask why the mistake was easy.
::

::steps Build monitoring for one application
1. Write three sentences: what do the users need from this system?
2. Create a check from outside: page, sign-in, one typical action.
3. Add the numbers of the machine: disk, memory, processor, network.
4. Add the numbers of the application: requests, errors, time, queue.
5. Add the date of the last backup and the end of the certificate.
6. Decide for each alarm: night or morning? Write the first step.
7. Test each alarm on purpose. Fill a disk on the test server.
8. After a month, delete or change every alarm that nobody needed.
::

::lab adv-incident

::example Green lamps, no patients
All lamps of the monitoring are green: server, database, network. At 11:00 a district calls: since the morning nobody can sign in. The certificate of the identity provider had expired during the night. The machine was healthy, but the door was locked. The team adds one check: every five minutes, a test user signs in, opens an invented patient and signs out. In the following year this one check finds four problems before the first call. The other 60 checks find two.
::

::exercise Improve the alarms
Decide: night, morning or delete? (a) "CPU 90% for one minute." (b) "The page of the emergency system does not answer from two places outside for three minutes." (c) "Disk 80%, grows 1% per week." (d) "The backup of tonight is missing." (e) "Somebody signed in."
::answer
(a) Delete, or change: a short peak is normal. "CPU above 90% for 20 minutes **and** pages slower than 3 seconds" can be an alarm for the morning. (b) Night. This is the most important alarm. Two places and three minutes prevent false alarms. (c) Morning. Months are left, but plan it now. (d) Morning, at the beginning of the work, with a name. If it is missing twice, treat it as urgent. (e) Delete as an alarm, but keep it in the log. A sign-in from an unknown country or at 03:00 to an administrator account can be a night alarm.
::

::check
? What is the first check that you build?
* A look from outside with the eyes of the user
- The temperature of the processor
- The number of cables
> Users do not care about green lamps inside.

? What is the purpose of a review without blame?
* People tell the truth, and the system becomes better
- To find the guilty person
- To write a long text
> Punished people hide the next error.
::

::summary
- Measure from outside first, then latency, traffic, errors and saturation.
- Night alarms need an action now, and all others wait.
- Lead, technician and voice share the work in an incident.
- Reviews ask why the mistake was easy.
::

::read prometheus, nist-csf, github-actions

@quiz
? The owner says: "At most 15 minutes of data may be lost." What do you need?
* An archive of the changes, for example WAL or the binary log
- One dump per week
- A bigger screen
- A dump every night
> 15 minutes is the RPO.

? Match the exercise with its frequency.
Automatic restore with a count == Every week
Complete restore by hand == Every quarter
Disaster game == Every year
Look at the alarm list == Every morning
> Practice makes the plan real.

? Which alarm deserves a call at night?
* The emergency system does not answer from outside
- The disk is 70% full
- Somebody signed in
- An update is available
> A night alarm needs an action now.

? Who is always responsible for the data in a cloud?
* The institution that uses it
- Only the provider
- The internet
- Nobody
> Contracts share work, not responsibility.

? What does "one copy that cannot be changed" protect against?
* An attacker who deletes or encrypts backups
* An administrator who deletes by mistake
- A slow network
- A broken screen
> It is the last hope after an attack.

? After an incident, the most important result is the name of the person who made the mistake.
= false
> Ask why the mistake was easy, and change that.

@exam
? You sign in on a server and want to restart a service. Which question comes first?
* Am I on the right machine?
- Is it Friday?
- Who will notice?
- How do I delete the log?
> `hostname` takes one second.

? Which settings belong to a hardened SSH access?
* PasswordAuthentication no
* PermitRootLogin no
- PermitEmptyPasswords yes
- One shared key for the team
> Keys, personal accounts and no direct root.

? A page needs 14 seconds. What do you do before you buy a bigger server?
* Look at the plan of the slow query
- Buy it
- Restart every hour
- Reduce the number of patients
> A missing index is a frequent reason.

? Which certificate file does Nginx need to avoid warnings on older telephones?
* fullchain.pem, with the intermediate certificate
- cert.pem alone
- The private key alone
- A picture of the certificate
> Older devices cannot find the intermediate certificate alone.

? Which command deletes the volumes of a Compose installation?
# docker compose down -v | docker compose down --volumes
> Never use it on production without a tested backup.

? Match the Kubernetes object with its task.
Deployment == Keeps the wished number of copies
Service == Stable name for changing pods
Ingress == Web entrance with names and TLS
Secret == Passwords and keys
> Each object has one task.

? A new version adds a column and removes an old one in the same release. What is the danger?
* The way back to the old version is not possible any more
- The table becomes too small
- Nothing
- The certificate expires
> Add first, use, and remove later.

? The dump of last night has 0 bytes, and nobody noticed it. What was missing?
* A check of the size with an alarm
- A longer file name
- A second password
- A bigger team
> Automate the check, and let silence create an alarm.

? A single check finds most problems of users. Which one?
* A test user signs in and does a typical action every five minutes
- The temperature in the server room
- The number of open windows
- The length of the log
> Measure what users do.

? The team has two people and three applications. Kubernetes is the best choice, because it is modern.
= false
> Choose what the team can repair at night.

? The RTO is four hours. The last exercise took nine. What do you do?
* Improve the preparation, or agree on another goal with the owner
- Write four hours into the report
- Cancel the exercises
- Buy a new domain
> The measured time is the real one.

? Which cloud costs surprise many teams?
* Traffic that leaves the cloud
* Storage of old snapshots that nobody deletes
- The colour of the console
- The first sign-in
> A budget alarm on the first day helps.

@assignment Build and defend an infrastructure | 100 | 12
Design the infrastructure for a health information system of your choice, for example a DHIS2, an OpenMRS or a FHIR server, for an invented region with 200 facilities and 1,500 users. If you can, build a small version on a test machine and add real outputs. Otherwise use the laboratories of this course. Do not include real passwords or addresses.

Hand in: (1) the needs with users, growth, law, RPO and RTO, agreed with an owner, (2) the comparison of three hosting models with the cost of three years, (3) the architecture as a drawing, with ports and a reason for each open port, (4) the hardening list for the servers, with proof for ten points, (5) the configuration files for the web entrance and the application, without secrets, (6) the plan for the database: users, settings, dump, archive of changes, (7) the pipeline with tests, approval and way back, (8) the backup plan and the protocol of a restore with counts and time, (9) the monitoring with ten measurements, and for each alarm the effect and the first step, and (10) an incident review without blame for an invented failure. Close with half a page: what did you leave out on purpose, because the team is too small for it?

@rubric
- Needs and hosting | 20 | The decision follows from needs, law, people and cost
- Security | 20 | Doors, rights, updates and secrets are handled with proof
- Delivery | 20 | Files are complete, versions are exact, and the way back works
- Backup and recovery | 20 | The goals were measured in a restore
- Monitoring and learning | 20 | Alarms are useful, and the review asks why

@checklist Before a server carries health data
- The server is described in files under version control
- Personal accounts with SSH keys exist, and passwords are forbidden
- Every open port has a reason
- Security updates are automatic
- The database listens only on internal addresses
- HTTPS works, and the certificate has an alarm
- Containers have exact versions, volumes and limits
- The backup runs, is checked, encrypted and copied to another place
- A restore was measured on another machine
- A check from outside signs in as a test user
- Every alarm has a first step in the server book
- Two people can repair the system at night

@trainer
Plan ten half days, because people learn commands better in portions. Each participant needs a virtual machine, a laptop is enough. Prepare local copies of the packages and images. On a slow network, 20 people cannot download 1 GB each.

Work with one project from the first to the last day: a small register that grows from a program on one machine to a delivered, monitored and restored system. At the end of each half day, the group writes one page of the server book. On the sixth day, exchange the machines: each pair continues with the server and the book of another pair. This moment teaches documentation better than any lecture.

Break things on purpose, always announced as an exercise: fill a disk, change a DNS entry, let a certificate expire, delete a container. Give the roles lead, technician and voice, and change them each time. In the discussion about Kubernetes and cloud, do not sell a product. Ask for numbers, people and nights. For the assessment, ask each pair to restore their system in front of the group with a stopwatch, and to explain one decision that made their system smaller and simpler.

@glossary
- CI/CD: Automatic build, test and delivery of changes
- Container: A running copy of an image
- DNS: The directory that connects names with addresses
- Image: A packed application that does not change
- Index: A register that helps the database to find rows
- Ingress: The web entrance of a Kubernetes cluster
- LTS: A version with long support
- OOMKilled: A process was stopped because it used too much memory
- Reverse proxy: The public door that passes requests to internal applications
- RPO: The largest accepted loss of data, in time
- RTO: The largest accepted time until the system works again
- TLS: The encryption between browser and server
- TTL: The time for which a DNS answer may be remembered
- Volume: Storage that lives longer than a container
