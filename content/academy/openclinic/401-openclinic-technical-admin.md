@course ocga-401
academy: openclinic
code: OCG 401
level: 4
levelname: Level 4 · Technical administration
title: OpenClinic GA System Administrator
difficulty: Advanced
version: OpenClinic GA 5 on Ubuntu 22.04 and 24.04 (installation steps from the project page of October 2026) and the source code of release 5.213. Folder names can differ in your release
reviewed: December 2026
tags: installation, Linux, Tomcat, MariaDB, MySQL, backup, restore, upgrade, security, disaster recovery
professions: itsupport, admin
summary: Plan, install, deploy, configure, back up, upgrade, protect and repair an OpenClinic GA server for a hospital.
description: This course is for the person who looks after the server. You learn the architecture with Tomcat, Java and MySQL or MariaDB, plan the hardware, install the Linux package, put the application behind a secure web address, understand the databases and the configuration table, build a backup that has been restored at least once, upgrade in a safe way, and work through failures from a slow report to a burnt server room. Commands are practised in a simulated terminal and then on an own test server.
audience: System administrators, IT officers of hospitals, regional technical support, and implementation partners.
prereq: OCG 101; Basic use of the Linux command line: files, users, services; OCG 301 is useful for the application side
icon: 🖥️

@intro
At 02:40 the emergency room of Sefa District Hospital writes on paper again. The screen says that the page cannot be reached. The person on call sleeps 14 kilometres away. What happens in the next 30 minutes was decided months ago: Is there a backup? Has it ever been restored? Does somebody know which service must run? Is the password in a safe place, or only in the head of one man?

This course prepares you for this night, and it tries to prevent it. You learn one complete way: plan, install, connect, configure, save, update, protect and repair. We name what the project documents, what we found in the source code, and what is only a planning example of this academy. Hospitals differ, so test each step on a test server before you use it in a hospital. The commands in the laboratory are simulated. Nothing can break there, so make your mistakes there.

@outcomes
- Explain the components of an OpenClinic GA server and their dependencies
- Install OpenClinic GA on a supported Linux system
- Deploy the application with HTTPS, a firewall and an automatic start
- Describe the four databases and configure the connection
- Change configuration values safely
- Make, copy, check and restore a backup
- Upgrade and secure the system
- Diagnose performance problems and failures, and write a disaster recovery plan

@competencies
- Never changes a production system without a tested way back
- Writes documentation that another person can use at night
- Distinguishes facts of the product from own assumptions
- Protects patient data in databases, backups, logs and test systems

@module Build the server
From the empty computer to a safe address in the hospital network.

@lesson Architecture, requirements and dependencies | 40 | Architecture; System Requirements; Dependencies
obj:
- Describe the components and how they work together
- Plan hardware, network and power for a hospital
- List the dependencies that need care

### The components
OpenClinic GA is a web application. The users need only a browser.

| Layer | Component | Task |
|---|---|---|
| Browser | Chrome, Firefox, Edge | Shows the pages |
| Web and application server | Apache Tomcat with Java | Runs the program |
| Application | JSP pages, Java classes, libraries | Rules, pages, reports, interfaces |
| Database | MySQL or MariaDB | Keeps the data |
| Files | Folders for documents and scans | PDF files, pictures |
| Connections | HL7, FHIR, DHIS2 export | Other systems |

The Linux package of the project contains Tomcat, Java and the database in one folder, so you do not install them one by one. This is comfortable. It also means that the security updates of these parts come with the package, and not with the normal updates of Ubuntu.

### Requirements
The project page names Ubuntu 22.04 and 24.04 with 64 bit for the current package. It does not give numbers for memory or processors. The following values are **planning examples of this academy**. Test them with your own number of users:

| Hospital | Users at the same time | Processor cores | Memory | Disk |
|---|---|---|---|---|
| Health centre | up to 10 | 2 | 8 GB | 250 GB SSD |
| District hospital | up to 50 | 4 to 8 | 16 to 32 GB | 2 × 1 TB SSD, mirrored |
| Regional hospital | up to 150 | 8 to 16 | 64 GB | 2 × 2 TB SSD, mirrored, images on a separate storage |

X-ray pictures need more space than all other data together. Plan them separately.

### Around the server
A good server in a bad room is a bad server. You need a locked and cool room, a power supply with a battery for 30 minutes and an automatic shutdown, a solar system or a generator, cables that nobody can step on, and a **second computer** with the same system that can take over.

### Dependencies that need care
- **Java and Tomcat**: old versions have known weaknesses.
- **Database version**: an upgrade can change the behaviour of queries.
- **Libraries** in the application folder: they come with the release.
- **Time**: all computers need the correct time. Install a time service.
- **Fonts and printers** for labels and PDF files.
- **People**: at least two who know the system.

::diagram layers | An OpenClinic GA server
Users: Browser on the wards | Printer | Analyser
Entrance: Reverse proxy with HTTPS | Firewall
Application: Tomcat | OpenClinic GA | Reports
Data: ocadmin_dbo | openclinic_dbo | ocstats_dbo | ikirezi
Files: Documents | Scans | Images
Protection: Backup | Second server | Power
* Entrance: Only this layer is visible in the network.
* Data: Four databases belong together. Save them together.
::

::steps Plan the server
1. Count the users at the busiest hour, not the employees.
2. Count the documents, scans and pictures of one month, and multiply by 60 months.
3. Choose the hardware, and add the second computer.
4. Check room, temperature, power, battery and lightning protection.
5. Draw the network: server, wards, laboratory, internet.
6. Write the list of the dependencies with version and source of the updates.
7. Decide who is responsible at night, and who is the deputy.
8. Let the management sign the plan and the yearly costs.
::

::example The server under the sink
The first server of Sefa stood in a small kitchen, because the kitchen had the only free socket. In March the sink leaked. The hospital lost nine days of data, because the backup was on a disk in the same computer. The new server costs less than the old one. The money goes into a cupboard with a lock, a battery, a second small computer in another building, and a disk that goes home with the administrator every Friday, encrypted.
::

::exercise Plan the disk
Sefa stores 60 scanned documents per day (0.5 MB each), 200 laboratory PDF files (0.1 MB each) and 25 X-ray pictures (12 MB each). How much space is needed for one year, and for five years? What do you recommend?
::answer
Per day: 60 × 0.5 = 30 MB, 200 × 0.1 = 20 MB, 25 × 12 = 300 MB. Total 350 MB. Per year: 350 × 365 = 127,750 MB, about 128 GB. In five years about 640 GB, and 86% of it are pictures. Recommendation: put the pictures on a separate storage with an own backup, plan at least twice the space because of growth and backups, and check the use every month. The database itself is small in comparison.
::

::check
? The Linux package contains its own Java, Tomcat and database. What follows?
* Security updates of these parts come with the package
- They need no updates
- Ubuntu updates them automatically
> Look at the release notes regularly.

? Where does the number of cores and gigabytes in this lesson come from?
* It is a planning example of this academy
- It is a rule of the project
- It is a law
> Test with your own users.
::

::summary
- Browser, Tomcat, application, database and files work together.
- The project names Ubuntu 22.04 and 24.04. Memory and processors must be planned and tested.
- Room, power and a second computer are part of the server.
- At least two people know the system.
::

::read ocga-project, ocga-code, tomcat, ubuntu

@lesson Installation on Linux | 50 | Installation
obj:
- Prepare a supported Ubuntu server
- Install the OpenClinic GA package
- Complete the first configuration and the first security steps

### Get the correct software
Two products have nearly the same name. The hospital system is **OpenClinic GA**, on SourceForge under the project name `open-clinic`, with a hyphen. The project `openclinic` without the hyphen is another and much smaller PHP program. *OpenClinica* is software for clinical trials. Check the address before you download.

### Prepare Ubuntu
1. Install Ubuntu Server 22.04 or 24.04, 64 bit, with an encrypted disk if your rules demand it.
2. Update it: `sudo apt update && sudo apt upgrade`.
3. Set the name and a fixed address in the network.
4. Set the time zone: `sudo timedatectl set-timezone Africa/Lagos`, with your own zone.
5. Check the space: `df -h /opt`. The compressed package has more than 500 MB, and it grows after unpacking.

### Install the package
The project describes these steps. The package must be in `/opt`, because the default configuration expects it there:

```
wget -O /tmp/openclinic.ubuntu24.tar.gz https://bit.ly/ocubuntu24
cd /opt
sudo tar zxf /tmp/openclinic.ubuntu24.tar.gz
cd openclinic
sudo ./setup
```

The program `setup` starts OpenClinic, and asks for the default language and the country. Then the application answers in the browser at `http://ADDRESS-OF-THE-SERVER:10088`. Read the README file of your package first, because names and numbers can change with a new release.

Before you unpack a file from the internet, compare its size and its checksum with the project page. SourceForge shows the SHA-1 checksum behind the small *i* next to the file, and `sha1sum FILE` calculates yours.

### The first ten minutes
A new installation has a well-known first administrator account. Everybody who has read the documentation knows it. Therefore:

1. Do not connect the server to the hospital network before you have finished these steps.
2. Sign in, and **change the password at once**.
3. Create a personal administrator account for yourself and one for the deputy.
4. Check country, currency, language and server ID.
5. Write the version, the date and the steps into the server book.

### Windows
There is also a Windows version with an installer. For a hospital server we recommend Linux: it needs no licence, it is easier to automate, and the current package of the project is made for it.

::diagram flow | From the empty server to the first sign-in
Ubuntu installed and updated > Package downloaded
Package downloaded > Checksum compared
Checksum compared > Package downloaded: different
Checksum compared > Unpacked in /opt
Unpacked in /opt > setup: language and country
setup > Browser: port 10088
Browser > First password changed
First password changed > Connected to the network
* Checksum compared: A different number means a damaged or a wrong file.
* First password changed: Before the server is visible for others.
::

::steps Install a test server
1. Take a computer or a virtual machine that contains no patient data.
2. Install and update Ubuntu, and check time and space.
3. Download the package, and compare the checksum.
4. Unpack it in `/opt`, and start `setup`.
5. Choose language and country.
6. Open the address in a browser on another computer.
7. Change the first password, and create two personal administrators.
8. Register one invented patient, open an encounter, and print a document.
9. Restart the computer, and see whether OpenClinic starts again.
::

::lab ocga-install
::lab ocga-install-own

::example The first password in the newspaper
A hospital connects its new server directly to the internet, "so that the support can help". The first account still has the password of the documentation. Eleven days later an unknown person has created three more administrators. Nobody can say what was read. The hospital must inform the patients and the authority. The installation took two hours, and the clean-up took four months. The server book now begins with a red line: *No cable before the new password.*
::

::exercise Find the mistakes
A colleague writes in the server book: "Downloaded OpenClinic from the first search result. Unpacked it in /home/peter because /opt was not writable. Setup o.k. Password unchanged for the first weeks, so that everybody can test. Port 10088 open to the internet." Name five problems.
::answer
(1) The first search result can be the other product or a false page. Use the project page, and compare the checksum. (2) The default configuration expects `/opt`. Use `sudo` instead of another folder. (3) The first password is public knowledge, and must be changed at once. (4) Testers need own accounts, and testing belongs on a test server. (5) The application must not be reachable from the internet, and never without HTTPS. In addition: no version, no date and no name in the note.
::

::check
? Where must the Linux package be unpacked for the default configuration?
* In /opt
- In /home of the administrator
- On a USB stick
> The project describes this folder.

? When do you change the first administrator password?
* Before the server is connected to the network
- After the training of the users
- When somebody complains
> The first password is known to everybody.
::

::summary
- Use the project `open-clinic`, and compare the checksum.
- Unpack the package in `/opt`, start `setup`, and open port 10088 in the browser.
- Change the first password before the server is visible for others.
- Write version, date and steps into the server book.
::

::read ocga-project, ubuntu, ocga-code

@lesson Deployment in the hospital network | 45 | Deployment
obj:
- Put the application behind HTTPS
- Limit access with a firewall
- Start the application automatically and prepare the workstations

### Why not simply port 10088?
With `http://…:10088`, names, results and passwords travel through the network without encryption. Everybody who connects a computer to the same cable can read them. Put a **reverse proxy** in front: a small web server that receives HTTPS and passes the request to Tomcat on the same machine.

An example for Nginx:

```
server {
    listen 443 ssl;
    server_name openclinic.sefa.example;
    ssl_certificate     /etc/ssl/sefa/openclinic.crt;
    ssl_certificate_key /etc/ssl/sefa/openclinic.key;
    client_max_body_size 50m;

    location / {
        proxy_pass http://127.0.0.1:10088;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto https;
        proxy_read_timeout 300s;
    }
}
```

Test every function after this change, also prints, PDF files and pictures. Some addresses in the configuration, for example the source of templates and documents, contain the address of the server. They are configuration values, and you see them in the lesson about the application.

### Certificate
Inside a hospital without internet you can use an own certificate authority and install its root certificate on the workstations. With a public name you can use a free certificate from Let's Encrypt. A certificate has an end date. Write it into the calendar, 30 days before.

### Firewall
Only the necessary doors are open:

```
sudo ufw default deny incoming
sudo ufw allow from 10.20.0.0/16 to any port 443 proto tcp
sudo ufw allow from 10.20.9.0/24 to any port 22 proto tcp
sudo ufw enable
```

Port 10088 and the port of the database are **not** in the list. Allow the port 22 only from the network of the administrators, and check this line twice before you press Enter. Otherwise you lock yourself out.

### Start after a power failure
The project suggests adding the script `/opt/openclinic/restart_openclinic` to the start of the system or making it a service. A service file for systemd, `/etc/systemd/system/openclinic.service`:

```
[Unit]
Description=OpenClinic GA
After=network-online.target

[Service]
Type=oneshot
RemainAfterExit=yes
ExecStart=/opt/openclinic/restart_openclinic

[Install]
WantedBy=multi-user.target
```

Then `sudo systemctl daemon-reload` and `sudo systemctl enable openclinic`. Test it with a real restart, not only on paper.

### Workstations
Each workstation needs a current browser, a bookmark to the right address, a screen lock after five minutes, a user without administrator rights, and a printer for labels where samples are taken. In places without a stable cable, use a good wireless network with its own password, separate from the guests.

::diagram flow | The way of a request
Browser on the ward > Firewall: port 443
Firewall > Nginx: HTTPS ends here
Nginx > Tomcat: 127.0.0.1, port 10088
Tomcat > OpenClinic GA
OpenClinic GA > Database: only on this machine
* Firewall: Port 10088 and the database are closed for the network.
* Database: Never reachable from the wards.
::

::steps Put the server into operation
1. Choose the name and the fixed address, and enter them in the name service of the hospital.
2. Get the certificate, and write its end date into the calendar.
3. Install and configure the reverse proxy, and test with `sudo nginx -t`.
4. Close all ports except 443 and the administration port.
5. Create the service file, and enable the automatic start.
6. Pull the power plug of the test server, and look what happens.
7. Test from three wards: sign in, record, print, open a PDF file.
8. Write the drawing of the network and the settings into the server book.
::

::example The invisible visitor
During a check, a student of the university connects a laptop in the waiting room and starts a free program. After ten minutes he shows the director a list with 40 names, and the password of a nurse. The hospital used HTTP. Two days later the reverse proxy is running, the waiting room has an own network, and the nurse has a new password. The change cost nothing except one weekend.
::

::exercise Which ports?
A server runs Nginx (443), Tomcat (10088), MariaDB (13306), SSH (22) and an HL7 receiver for the analyser (12345). Which addresses may reach which port? The networks are: wards 10.20.0.0/16, administration of IT 10.20.9.0/24, laboratory 10.20.30.0/24, analyser 10.20.30.15.
::answer
443: from 10.20.0.0/16. 22: only from 10.20.9.0/24. 12345: only from the analyser or its computer, 10.20.30.15, because HL7 on this port has no password. 10088 and 13306: from no other computer, only from the server itself (127.0.0.1). For support from outside: a VPN with a personal account, never an open port. Write each rule with a reason. A rule without a reason is deleted at the next check.
::

::check
? Why is a reverse proxy placed in front of Tomcat?
* It gives encrypted access, and Tomcat stays hidden
- It makes the screen brighter
- It replaces the database
> Passwords and results must not travel in clear text.

? Which port must be closed for the wards?
* The port of the database
- 443
- None
> Users need only the web address.
::

::summary
- A reverse proxy gives HTTPS, and port 10088 stays inside.
- The firewall opens only what is needed, with a reason for each rule.
- The application starts by itself after a power failure, and this was tested.
- Workstations are locked, current and connected to the right network.
::

::read nginx, letsencrypt, ubuntu, ocga-project

@quiz
? Which project on SourceForge contains OpenClinic GA?
* open-clinic, with a hyphen
- openclinic, without a hyphen
- openclinica
- clinic-open
> The names look alike. Check the address.

? Match the component with its task.
Tomcat == Runs the Java application
MariaDB == Keeps the data
Nginx == Receives HTTPS and passes the request
Firewall == Decides which ports are open
> Each component has one clear task.

? Which steps come before the server is connected to the network?
* Change the first administrator password
* Install the updates
- Train all users
- Register 1,000 patients
> The first minutes decide about the safety.

? The server restarts after a power failure, but OpenClinic does not. What is missing?
* A service or start script that is enabled
- A bigger screen
- A new licence
- A second mouse
> Test it with a real restart.

? The database port must be open for all wards.
= false
> The application talks to the database on the same machine.

? In five years, which data need the most space in the example of Sefa?
* X-ray pictures
- Names of patients
- Prescriptions
- User accounts
> 300 of 350 MB per day.

@module Data and configuration
Where the data lives, how you change settings, and how you never lose anything.

@lesson The databases and their configuration | 40 | Database Architecture; Database Configuration
obj:
- Name the databases and their content
- Explain how the application connects to the database
- Configure memory, character set and access of the database

### Four databases
| Database | Content |
|---|---|
| `ocadmin_dbo` | Persons, users, profiles, permissions, services, access logs |
| `openclinic_dbo` | Encounters, diagnoses, clinical documents, laboratory, pharmacy, finance, labels, configuration |
| `ocstats_dbo` | Data for statistics and data centres |
| `ikirezi` | Data for decision support |

They belong together. A backup of only `openclinic_dbo` contains results without names. A restore of one database from Monday and another one from Tuesday creates a system that contradicts itself.

### The connection
Tomcat has a list of **data sources** with names such as `openclinic`, `admin` and `stats`. For long tasks there are separate ones, for example `longopenclinic`. A data source contains the address, the port, the user, the password and the largest number of connections. The application asks for the name and does not know the password.

If you change the password of the database user, you must change it in the configuration of Tomcat as well, and then restart. Protect this file: only the user who runs Tomcat may read it.

### Settings of the database
Useful points for MySQL and MariaDB:

- **Memory**: `innodb_buffer_pool_size` is the most important value. On a machine that also runs Tomcat, 40 to 50% of the memory is a good beginning.
- **Storage engine**: look which engine your tables use, because it decides how a consistent backup is made:

```
SELECT table_schema, engine, COUNT(*) FROM information_schema.tables
WHERE table_schema IN ('ocadmin_dbo','openclinic_dbo','ocstats_dbo','ikirezi')
GROUP BY table_schema, engine;
```

- **Character set**: names with accents or other scripts need the correct character set. Check with real names from your region before the first patient, not after 10,000.
- **Slow query log**: shows which question takes long.

### Access
The application user has rights only on these databases. People do not work with the user `root`. For reports, create a user that can only read, and let it work on a **copy** of the data, so that a heavy report never stops the pharmacy.

::diagram flow | How the application reaches the data
OpenClinic GA > Data source: name
Data source > Pool of connections
Pool of connections > MariaDB: user and password from the configuration
MariaDB > ocadmin_dbo
MariaDB > openclinic_dbo
MariaDB > ocstats_dbo
MariaDB > ikirezi
Night copy > Report user: only reads
openclinic_dbo > Night copy
* Pool of connections: If all are busy, the users wait.
* Report user: Works on the copy, never on the live data.
::

::steps Check a new database server
1. List the databases, and compare them with the four names.
2. Look at the storage engines with the query above.
3. Look at the users: `SELECT user, host FROM mysql.user;`. Is there one without a password or with `%`?
4. Set the memory, restart at a quiet time, and write the old value into the server book.
5. Register an invented patient with accents or special letters, and read the name again.
6. Switch on the slow query log with a limit of two seconds.
7. Create the read-only user on the copy.
8. Restrict the configuration files with the password: `chmod 600`.
::

::example The question marks
A hospital registers its patients for three weeks. Then a nurse shows a label: "Marc A??o". The character set of the connection was wrong, and all names with accents were damaged at the moment when they were saved. 1,140 names had to be corrected by hand with the paper forms. The test would have taken one minute: register *Aïssatou Nyßen-Añez* and look.
::

::exercise Decide
(a) A partner asks for the `root` password of the database "for a small report". (b) The database user of the application can connect from every address (`'openclinic'@'%'`). (c) The buffer has 128 MB on a server with 32 GB. What do you do?
::answer
(a) No `root` password. Give a personal account that can only read, on the copy, only for the tables that are necessary, with an end date and a written agreement about the data. (b) Change it to `'openclinic'@'localhost'` or `'127.0.0.1'`, because the application runs on the same machine. Test the application afterwards. (c) The database reads almost everything from the disk. Plan about 12 to 16 GB at a quiet time, restart, and compare the times of three typical pages before and after.
::

::check
? Which database contains names and users?
* ocadmin_dbo
- ocstats_dbo
- ikirezi
> Clinical data is in openclinic_dbo.

? Why do you restore all four databases from the same backup?
* They contain connected data
- It looks nicer
- Only one is needed
> A result needs the person to whom it belongs.
::

::summary
- Four databases form one system, and are saved together.
- Data sources in Tomcat contain address, user and password.
- Check engine, memory, character set and users.
- Reports run with a read-only user on a copy.
::

::read mariadb, mysql, tomcat, ocga-code

@lesson Application configuration | 35 | Application Configuration
obj:
- Find and change configuration values safely
- Explain country settings, languages and labels
- Adapt forms and required fields without programming

### The configuration table
Most settings are rows in a table with a **key** and a **value**. You change them in **System > Setup**, on the page for the configuration. Examples from the source code of release 5.213:

| Key | Meaning |
|---|---|
| `currency` | Currency on the invoices |
| `supportedLanguages`, `DefaultLanguage` | Languages of the screens |
| `cellPhoneCountryPrefix` | Country prefix for telephone numbers |
| `DefaultTimeOutInSeconds` | Time until an inactive session ends |
| `DocumentsFolder`, `scanDirectoryMonitor_basePath` | Where documents and scans are stored |
| `enableMaintenance` | With `1`, only system administrators can sign in |
| `serverId` | Number of this server. **Never change it** in a running system |

The server ID is a part of the identity of many records. Two servers that exchange data need different numbers. If you change it later, old records seem to belong to another server.

### Country settings
When you choose a country in the setup, OpenClinic GA writes a group of values: currency, languages, telephone prefix, number format and more. Values can be adapted afterwards. If your country is not in the list, choose the most similar one, and correct the values.

### Labels and translations
Every word on the screen is a label with a type, an ID and a language. The labels come with the release in text files and are copied into the database. In **Translations** you can change them. If the hospital says "Folder" instead of "Record", change the label, and not the program. Keep a list of your changes, because an update can bring new labels.

### Forms and fields
- **Mandatory fields** and **field visibility** decide what the registration asks.
- The **screen designer** creates new clinical forms with fields, lists and tables.
- **Applications** can be switched off if the hospital does not use them. Less menu, fewer errors.

### Change with care
One change at a time. Write down key, old value, new value, reason and date. Test it, and only then change the next one.

::diagram flow | A safe change of a setting
Wish of the hospital > Is it a setting?
Is it a setting? > Label or form: words and fields
Is it a setting? > Configuration value: behaviour
Label or form > Test system
Configuration value > Test system
Test system > Production: with old and new value in the book
Production > Back to the old value: problem
Production > Finished: users confirm
* Is it a setting?: If the answer is no, it is a change of the program. Think twice.
* Production: One change at a time.
::

::steps Change a configuration value
1. Describe the wish in one sentence, and who asked for it.
2. Search the key in the documentation, in the configuration page or in the source code.
3. Write the old value into the server book.
4. Change the value on the test system, and try the function.
5. Agree on a quiet time for the production system.
6. Change it, and test immediately with a normal user account.
7. If something is wrong, set the old value again. Do not try a third value.
8. Write the result into the book, and inform the users.
::

::example The time-out
The wards complain: "The system throws us out all the time." The administrator increases the time-out from 30 minutes to 8 hours. The next day a visitor stands at an open screen in the corridor and reads the results of his neighbour. The team finds a better answer: the time-out goes back to 20 minutes, the computers lock the screen with a short code, and the nurses learn to open the last page with a shortcut. A complaint describes a problem. It is not yet the solution.
::

::exercise Setting or program?
What do you change for these wishes? (a) "On the screen should be *Zone de santé* instead of *District*." (b) "The telephone number of the father must be required for children." (c) "The invoice should be sent to the insurance automatically." (d) "The consultation form needs a field for the arm circumference."
::answer
(a) A label in the translations. (b) Mandatory fields work for all patients. A rule only for children is probably more than a setting: test what the page allows, otherwise use a clear procedure or ask the developer. (c) An interface, so a project with the insurance company, not a setting. (d) The screen designer or the adaptation of the form. Agree on unit (cm) and name with the statistics officer first, so that the data can be used in reports.
::

::check
? Which value do you never change in a running system?
* serverId
- currency label
- DefaultLanguage
> It is a part of the identity of many records.

? What do you write down before a change?
* The old value
- The weather
- Nothing, I remember it
> Without the old value there is no way back.
::

::summary
- Settings are keys and values, changed one at a time.
- Country, language and labels adapt the system to the hospital.
- Forms and mandatory fields are changed without programming.
- Every change has an old value, a test and a date.
::

::read ocga-code, ocga-project, digital-principles

@lesson Backup and restoration | 50 | Backup and Restoration
obj:
- Plan a backup with the 3-2-1 rule
- Make a consistent and encrypted backup
- Restore it, and prove that it works

### What must be saved?
1. All four databases, at the same moment.
2. The folders with **documents** and **scans**. In the default configuration they are inside the folder of the web application.
3. The configuration of Tomcat, Nginx, the service files and the scripts.
4. The server book and the installation package of the same version.
5. The passwords and the key of the backup, in a closed envelope in the safe.

### 3-2-1
**Three** copies, on **two** kinds of media, **one** in another place. For Sefa: on the server, on a storage in the administration building, and on an encrypted disk that leaves the hospital every week. One copy should be **offline**. An attacker who encrypts the server also encrypts every disk that is connected.

### How much may be lost?
Two numbers are decided by the management:

- **RPO**: how much data may we lose? With a backup every night: up to 24 hours.
- **RTO**: how long may the system be away? For example four hours.

If 24 hours are too much, save every hour or use replication to a second server. Replication is not a backup: an error is copied in the same second.

### The dump
```
mysqldump --defaults-extra-file=/root/.oc-backup.cnf \
  --single-transaction --routines --triggers \
  --databases ocadmin_dbo openclinic_dbo ocstats_dbo ikirezi \
  | gzip > /backup/openclinic-2026-12-15.sql.gz
```

- The file `/root/.oc-backup.cnf` contains user, password, address and port. It has the permission 600. A password on the command line is visible for every user of the machine.
- `--single-transaction` gives a consistent picture only for tables with the engine **InnoDB**. If your check shows MyISAM tables, use `--lock-tables` at a time when nobody works, or stop the application for the dump.
- Then encrypt the file before it leaves the server, for example with `gpg` or `age`.

### Check every day
A backup job that fails silently is the most frequent disaster. Check three things automatically: the file exists, it is not much smaller than yesterday, and it ends with the line `-- Dump completed`. Send a message in **both** cases. No message means: something is wrong.

### Restore
A backup that was never restored is a hope. Once per quarter, restore it on the second computer:

1. Install the same version of OpenClinic GA.
2. Load the dump, copy the folders.
3. Compare counts: persons, encounters, documents of yesterday.
4. Sign in, open three patients, open a scanned document.
5. Measure the time. This is your real RTO.
6. Delete the data from the test computer, or protect it like production.

::diagram flow | The way of a backup
Databases and folders > Dump at 01:00
Dump at 01:00 > Check: size and last line
Check > Message: good or bad
Check > Encrypted copy
Encrypted copy > Storage in another building
Encrypted copy > Disk outside the hospital: every week
Storage in another building > Restore test: every quarter
Restore test > Time and counts in the server book
* Message: Silence is an alarm.
* Restore test: Only this step proves that you have a backup.
::

::video y-backup

::steps Restore on the second computer
1. Take the newest backup from the storage, not from the server.
2. Check the checksum, and decrypt the file.
3. Make sure that the computer is not the production server: `hostname`.
4. Load the dump into the empty database server.
5. Copy documents and scans into the configured folders.
6. Start OpenClinic GA, and sign in with a test account.
7. Compare the counts and the newest entries with production.
8. Open three records with documents, and print one.
9. Write the duration, the counts and the problems into the server book.
::

::lab ocga-backup

::example 0 bytes
For 14 months the backup of Sefa ran every night at 01:00. The disk had been full for five months. The job wrote 0 bytes, and reported nothing, because nobody had asked it to. When the server died, the newest usable copy was from the spring. Today the job sends a message every morning: "Backup 14 Dec: 1.9 GB, complete, 412,310 encounters." The director receives it too. One morning she calls at 08:05: "Where is my message?" This is the best monitoring of the hospital.
::

::exercise Improve the plan
The plan: "Every Sunday, Peter copies the folder `/opt/openclinic` to a USB stick, which lies next to the server." Find six weaknesses, and write a better plan in six sentences.
::answer
Weaknesses: once per week means up to seven days of loss; copying the files of a running database gives a damaged copy; only one person; one medium; the same place; no encryption, no check and no restore test. Better: "A dump of the four databases is made every night at 01:00, and the documents are copied. The job checks size and last line, and sends a message to two people. The encrypted copy goes to the storage in the administration building. Every Friday an encrypted disk leaves the hospital, and another one comes back. In the first week of each quarter, Peter and Aisha restore the backup on the second computer, measure the time and write it into the server book. The key and the passwords are in the safe of the director."
::

::check
? Which statement about replication is correct?
* It is not a backup, because errors are copied too
- It replaces every backup
- It works without a second computer
> A deleted table is deleted on both sides within a second.

? How do you know that your backup works?
* You restored it and compared the counts
- The job exists
- The file has a nice name
> Only a restore is a proof.
::

::summary
- Save four databases, documents, scans, configuration and keys.
- Three copies, two media, one in another place, one offline.
- Check every night automatically, and treat silence as an alarm.
- Restore every quarter, and measure the time.
::

::read mariadb, mysql, nist-csf, ubuntu

@quiz
? Which parts belong into a complete backup?
* All four databases
* The folders with documents and scans
* The configuration files
- The wallpaper of the workstations
- The empty paper forms
> A database without documents is only half of the record.

? The table engine is MyISAM. Which backup is consistent?
* A dump with locked tables, while nobody works
- A dump with --single-transaction only
- A copy of the files while everybody works
- No backup is needed
> --single-transaction protects only InnoDB tables.

? Match the abbreviation with the question.
RPO == How much data may be lost?
RTO == How long may the system be away?
3-2-1 == How many copies, media and places?
PITR == Can we go back to an exact moment?
> The management decides RPO and RTO.

? You want only administrators to sign in during an update. Which key helps?
* enableMaintenance
- currency
- serverId
- cellPhoneCountryPrefix
> With the value 1, only system administrators can enter.

? In a default configuration, where are uploaded documents stored?
* In a folder inside the web application
- In the browser
- In the printer
- In the e-mail
> Remember this before you replace the application folder in an upgrade.

? No message from the backup job has arrived this morning. What does it mean?
* Something may be wrong, so I check now
- Everything is fine
- It is a holiday
- The backup was too good
> A good job reports success and failure.

@module Operate, protect and repair
Updates, attacks, slow days and black days.

@lesson Upgrades and security | 50 | Upgrades; Security
obj:
- Upgrade OpenClinic GA with a tested way back
- Reduce the attack surface of the server
- React to a security message

### Why upgrade?
A new release repairs errors, closes weaknesses and brings new functions. In 2026, a weakness was published with the number **CVE-2026-25860**. The message names versions up to 5.351.19, and it can be used when a signed-in person opens a prepared link. Such messages come regularly for every software. The question is not whether, but how fast you react. Read the release notes of the project before you decide, and ask the project if the notes do not mention the repair.

### The upgrade
OpenClinic GA has two parts that must fit together: the **program files** and the **structure of the database**. In release 5.213, the program compares its version with the version in the configuration. If the files are newer, the first system administrator who signs in sees the question: *A new version was detected. Do you want to update …?* After the confirmation, the structure is changed.

A safe order:

1. Read the notes for **all** versions between the old and the new one.
2. Do the complete upgrade on the second computer with a copy of the data. Measure the time.
3. Test the ten most important functions with real users.
4. Inform the wards: date, duration, paper procedure.
5. Set the maintenance mode, and check that nobody is working.
6. Make a backup, and check it.
7. Keep the old program folder **with its documents and scans** under another name.
8. Install the new version, copy documents, scans and own adaptations, start, sign in as administrator, confirm the update.
9. Test. Switch off the maintenance mode.
10. Decide after 30 minutes: continue or go back. Going back means: old files **and** old database.

### Reduce the attack surface
| Measure | Why |
|---|---|
| HTTPS, no direct access to Tomcat | Nobody listens on the cable |
| No access from the internet, only by VPN | Automatic attacks do not reach you |
| Pages for setup only for the administration network | A stolen password alone is not enough |
| Few administrators, each with a second normal account | A prepared link has less power |
| Database only on 127.0.0.1 | No direct theft |
| Updates of Ubuntu every month | Known holes are closed |
| Tomcat runs with an own user, not as `root` | An attack does not own the machine |
| Logs on another computer | Traces cannot be erased |

Nginx can limit the allowed addresses for a path with `allow 10.20.9.0/24; deny all;`. In OpenClinic GA, many setup pages are opened through one common address (`main.do?Page=system/…`), so a rule for the folder `/openclinic/system/` covers only a part. Test what your rule blocks, and what it does not. The profile of the user stays the most important protection.

### When a message arrives
1. Does it concern us? Compare the version.
2. How dangerous is it here? Is the system reachable from outside?
3. What can we do **today**: limit addresses, warn administrators, watch the logs?
4. When do we install the repair? Test first.
5. Write it down, and inform the management.

::diagram flow | A safe upgrade
Notes read > Test on the second computer
Test on the second computer > Notes read: problem found
Test on the second computer > Date agreed with the wards
Date agreed with the wards > Maintenance mode
Maintenance mode > Backup checked
Backup checked > New files and database update
New files and database update > Ten functions tested
Ten functions tested > Open for everybody
Ten functions tested > Way back: old files and old database
* Test on the second computer: With a copy of the real data, protected like production.
* Way back: Decide after 30 minutes, not after three hours.
::

::steps React to a security message
1. Write the number of the message, the date and the source.
2. Compare the affected versions with your version on the start page.
3. Ask: who can reach the system, and from where?
4. Take the fastest protection today, for example limit the administration pages.
5. Tell the administrators not to open links in e-mails while they are signed in.
6. Look in the logs for unusual requests since the publication.
7. Plan the test and the installation of the repair.
8. After the repair, remove temporary measures that disturb the work, and write a short report.
::

::example The folder that was replaced
On a Saturday, a technician replaces the program folder with the new version. The upgrade works, everybody is happy. On Monday the clinicians cannot open any scanned consent form. The scans were in a folder **inside** the old application, and he had deleted it to save space. The backup contained only the database. 2,300 forms are lost. Since then the upgrade plan has a line in red: "Rename, do not delete. Documents and scans are inside."
::

::exercise Write the plan
You upgrade from 5.247 to the current release on Saturday at 20:00. The test on the second computer took 50 minutes. Write the time plan with a decision point, and the message to the wards.
::answer
19:00 last reminder, paper forms on all wards. 20:00 maintenance mode, check for active users. 20:10 backup, check of size and last line, copy to the other building. 20:35 old folder renamed, new files installed, documents and scans copied, own adaptations. 20:50 start, sign in as administrator, confirm the update. 21:10 test of ten functions with one nurse, one laboratory technician and one pharmacist. **21:40 decision**: all ten work, or back. 22:15 latest end of the way back. Message: "On Saturday from 20:00 to at most 22:15 the system is not available. Use the paper forms in the red folder. The laboratory calls urgent results. From 22:15, please enter the paper forms, the latest until Sunday 12:00. Questions: 0555 0110."
::

::check
? What does the way back include?
* The old program files and the old database together
- Only the old files
- Only a restart
> The new structure of the database does not fit the old program.

? A weakness is published today. What do you do first?
* Compare the affected versions with your own, and see who can reach the system
- Install an unknown file at once
- Wait for the next year
> Then choose the fastest protection.
::

::summary
- An upgrade changes files and database. Test it on a copy.
- Backup, maintenance mode, test and decision point protect the hospital.
- Documents and scans may be inside the program folder. Rename, do not delete.
- Fewer doors, fewer rights and fast updates are the best protection.
::

::read ocga-project, nist-csf, owasp, nginx

@lesson Performance, troubleshooting and disaster recovery | 55 | Performance; Troubleshooting; Disaster Recovery
obj:
- Find the reason for a slow system
- Solve frequent failures in a fixed order
- Write and practise a disaster recovery plan

### Slow
"Slow" has four usual reasons: the network, the disk, the memory or one heavy question to the database. Measure before you act:

| Command | Question | Typical alarm |
|---|---|---|
| `ping` from the ward | Network? | more than 20 ms in the house, or losses |
| `df -h` | Disk full? | more than 85% |
| `free -h` | Memory? | swap is used permanently |
| `top` | Which program works? | `java` or the database at 100% for minutes |
| `SHOW FULL PROCESSLIST;` | Which query runs? | one query for 300 seconds |

A frequent reason is a big statistic at 10 o'clock in the morning. Move it to the night, or to the copy. Another one is the growth of tables with documents, messages and logs. The configuration offers limits for some of them, for example the number of days that HL7 messages are kept.

### Failures in a fixed order
Go from the bottom to the top: power, computer, network, database, Tomcat, proxy, application, user.

| Symptom | Probable reason | Check | Action |
|---|---|---|---|
| Browser: address not found | Name service, cable | `ping` the name and the address | Repair name or cable |
| *502 Bad Gateway* | Tomcat is not running | `curl -I http://127.0.0.1:10088` | Restart script, read the log |
| Page appears, sign-in gives an error | Database not reachable | Status of the database, log of Tomcat | Start the database, then the application |
| Everything stops at night | Disk full | `df -h`, `du -sh /opt/openclinic/*` | Remove old logs, never database files |
| Slow every day at 10:00 | Heavy report | List of running queries | Move the report |
| *Too many connections* | Connections are not released | Connection monitor | Restart Tomcat at a quiet moment, find the page |
| Words appear as codes | Labels missing after an update | Look at the translations | Synchronise the labels with the files |
| Strange letters | Character set | Test with a new name | Correct the connection before more data is saved |
| Document cannot be opened | Folder moved, or no permission | Configuration value of the folder | Restore folder and owner |
| Only one user has a problem | Account, profile | Test with another account | Course OCG 301 |
| Results of the analyser are missing | HL7 receiver, network | Table of incoming messages | Restart the receiver, check the port |
| Wrong time in documents | Time of the server | `timedatectl` | Switch on the time service |

Read the **last lines** of the log of Tomcat (`catalina.out`) first. The first message with `Caused by` is often the real reason. Copy the text before you restart. After the restart the trace is gone.

### Disaster recovery
Imagine the server room after a fire. The plan answers:

1. **Who** decides, who works, who informs? With telephone numbers on paper.
2. **What continues on paper?** Forms, numbers for patients, laboratory, pharmacy.
3. **Where** is the backup, the key, the installation package?
4. **On which computer** do we restore? It exists already.
5. **In which order**: network, database, application, laboratory, pharmacy, statistics.
6. **How** does the paper come back into the system, and who does it until when?
7. **After it**: what do we learn?

Practise it once per year on a Tuesday morning, not on a Sunday when nobody is there. The first exercise is always embarrassing. This is why we do it.

::diagram flow | A call at 02:40
Page not reachable > Is the server on?: ping
Is the server on? > Power and cable: no answer
Is the server on? > Tomcat answers?: yes
Tomcat answers? > Proxy and certificate: yes
Tomcat answers? > Database runs?: no
Database runs? > Disk full?: no
Database runs? > Restart Tomcat: yes
Disk full? > Make space, start database
Make space, start database > Restart Tomcat
Restart Tomcat > Test with an account
Power and cable > Second computer: hardware is broken
* Disk full?: Old logs and old local dumps, never database files.
* Second computer: The restore test showed that it works.
::

::steps Work on a failure
1. Write the time, and tell the wards to start the paper procedure after 15 minutes.
2. Ask: who has the problem, since when, what changed?
3. Check from the bottom to the top: power, network, disk, memory, database, Tomcat, proxy.
4. Copy the last 100 lines of the log into a file.
5. Change **one** thing, and test.
6. If it is not solved after 60 minutes, call the deputy or the support.
7. After the repair, test with a normal account: open a patient, save, print.
8. Tell the wards, organise the entry of the paper forms, and write one page about the failure.
::

::lab ocga-troubleshoot

::example The exercise on Tuesday
Sefa practises for the first time. The head of IT pulls the plug of the server at 09:00, with the permission of the director. At 09:04 the first ward calls. At 09:15 the paper forms are searched: they are locked in a room, and the key is with a colleague on leave. At 10:30 the restore begins. The password for the key of the backup is wrong. At 13:10 the system runs on the second computer. The plan said four hours. It took four hours and ten minutes, and there are 11 points on the list. At the second exercise in June it takes 95 minutes.
::

::exercise Two calls
(a) 07:50, all wards: "502 Bad Gateway". (b) 10:20, all wards: very slow, the laboratory cannot save. Write your first five steps for each.
::answer
(a) Write the time, inform the wards. `curl -I http://127.0.0.1:10088` on the server: no answer, so Tomcat is the problem and not the proxy. `df -h` and `free -h`. Look at the last lines of `catalina.out`, and copy them. Is the database running? Then start with the script of OpenClinic, and test. (b) Is it the network or the server? Open a page directly on the server. `top`: the database works at 100%. `SHOW FULL PROCESSLIST;` shows a report that has been running for 14 minutes. Who started it? Speak with the person, stop only this query, and look whether saving works again. Then move this report to the night copy, and write the limit into the rules.
::

::check
? The page says "502 Bad Gateway". Which component answers, and which one does not?
* The proxy answers, and Tomcat does not
- The database answers, and the browser does not
- The printer answers
> Test Tomcat directly on the server.

? What do you do before you restart?
* Copy the last lines of the log
- Delete the log
- Change three settings
> After a restart the trace may be gone.
::

::summary
- Measure network, disk, memory and queries before you act.
- Check from the bottom to the top, change one thing at a time, and save the log.
- The disaster recovery plan has names, places, order and paper forms.
- Practise on a working day, and measure the time.
::

::read nist-csf, mariadb, tomcat, prometheus

@quiz
? In which order do you search for a failure?
* Power, network, database, Tomcat, proxy, application, user
- User, colour, printer
- Always the application first
- By chance
> From the bottom to the top, nothing is forgotten.

? Match the command with the question.
df -h == Is a disk full?
free -h == Is there enough memory?
top == Which program is working hard?
SHOW FULL PROCESSLIST == Which query is running?
> Four commands answer most first questions.

? After an upgrade, a function does not work. The structure of the database was already changed. How do you go back?
* Old files and the backup of the old database
- Only the old files
- Delete the newest patients
- Restart twice
> Files and structure must fit together.

? Which measures reduce the danger of a prepared link for administrators?
* A second normal account for daily work
* No links from e-mails while signed in as administrator
- A brighter screen
- The same password for all
> The attack uses the rights of the person who clicks.

? The disk is full. Which files may you never delete?
* The files of the database
- Old local copies of logs that were saved elsewhere
- Temporary downloads
- Old dumps that were copied to another place
> Without them, the data is gone.

? A disaster recovery plan is only needed on paper. A practical exercise is not necessary.
= false
> The first exercise shows the missing key and the wrong password.

@exam
? Which operating systems does the project page name for the current Linux package?
* Ubuntu 22.04 and 24.04, 64 bit
- Every Linux from 2005
- Only Windows
- Android
> Look at the page for your release, because it changes.

? The browser reaches OpenClinic GA directly after the installation at which port?
# 10088
> Later the users come through HTTPS on port 443.

? Which steps protect a new server?
* Change the first administrator password at once
* Allow only HTTPS from the wards
* Keep the database on 127.0.0.1
- Publish the first password in the manual of the hospital
- Give every user the administrator account
> Three small steps close the biggest doors.

? A backup contains only openclinic_dbo. What is missing?
* Names, users and permissions from ocadmin_dbo
- The prescriptions
- Nothing
- The browser
> The four databases belong together.

? Match the file or value with its meaning.
restart_openclinic == Script that starts the application again
catalina.out == Log of Tomcat
serverId == Number of this installation
DocumentsFolder == Place of the uploaded documents
> You meet these names in every support call.

? Which option of mysqldump gives a consistent dump of InnoDB tables without stopping the users?
# --single-transaction | single-transaction
> For MyISAM tables you need a lock.

? Your restore test takes 6 hours. The management expects 4 hours. What do you do?
* Tell the management, and improve the plan or change the target
- Write 4 hours into the report
- Stop testing
- Buy a new mouse
> The measured time is the real one.

? The words on the screen appear as codes after an update. What is the first idea?
* The labels must be synchronised with the files
- The database is destroyed
- The users need new glasses
- The network is slow
> New versions bring new labels.

? A good certificate in the browser is enough. The firewall is not needed.
= false
> HTTPS protects the way. The firewall limits the doors.

? A report blocks the laboratory every morning. What is the best solution?
* Run it at night or on a copy of the database
- Forbid the laboratory to work
- Restart the server every morning
- Delete old results
> Heavy questions do not belong on the live system.

? When do you decide to go back in an upgrade?
* At the time that was agreed before, if a main function does not work
- When all users have complained
- Never
- After one week
> A decision point protects you from hoping.

? Which copy survives an attack that encrypts all connected disks?
* The offline copy in another place
- The copy on the same server
- The connected USB disk
- The replication
> One copy must not be reachable.

@assignment Operating manual for one server | 100 | 10
Write the operating manual for an OpenClinic GA server of a hospital with about 140 beds and 50 users at the same time. If you can, install a test server and take real outputs. Otherwise use the simulated laboratory. Never use real patient data or real passwords.

The manual contains: (1) the architecture with a drawing, versions and dependencies, (2) the hardware plan with a calculation of the disk for five years, (3) the installation as a protocol that another person can repeat, (4) the network drawing with ports, addresses and firewall rules, each with a reason, (5) the list of the configuration values that you changed, with old and new value, (6) the backup plan with script, check, places, RPO and RTO, and the protocol of a restore test, (7) the upgrade plan with times, tests and a decision point, (8) a troubleshooting table with at least twelve symptoms, and (9) the disaster recovery plan with roles, order and the paper procedure. Close with half a page: which three risks remain, and what would it cost to reduce them?

@rubric
- Architecture and installation | 20 | Another person can repeat the installation from the protocol
- Network and security | 20 | Only necessary doors are open, and each rule has a reason
- Backup and restoration | 25 | All parts are saved, checked and restored with a measured time
- Upgrade and troubleshooting | 20 | The plan has a test, a decision point and a realistic way back
- Disaster recovery and risks | 15 | Roles, order and paper procedure are clear, and risks are honest

@checklist Before a server goes live
- The first administrator password was changed, and two personal administrators exist
- HTTPS works from three wards, and port 10088 is closed
- The database cannot be reached from the wards
- OpenClinic GA starts by itself after a power failure
- Names with accents and special letters are saved correctly
- The backup runs every night and reports success and failure
- A restore on the second computer was successful, with counts and time
- Documents and scans are part of the backup
- The time service is running
- The certificate end date is in the calendar
- The server book, the passwords and the key are in the safe
- A deputy has done a restore alone

@trainer
Plan five days with a computer or virtual machine for each pair of participants. Prepare the installation package on local disks, because 30 downloads of more than 500 MB are not possible on most networks. Bring two spare network switches.

Day 1: architecture, planning, installation. Day 2: proxy, firewall, start. Day 3: databases, configuration, backup. Day 4: restore, upgrade, security. Day 5: failures and disaster exercise. On the fifth day you break the servers in the lunch break: fill a disk, stop the database, change the port in the proxy, remove the permission of the document folder. Each pair gets another failure and 30 minutes.

Insist on the server book. Let the pairs exchange their books on the third day and restore the server of the neighbours only with the written text. Nothing shows better what is missing. Explain clearly which statements come from the project and which are planning examples, and encourage the participants to read the notes of the newest release together. The simulated laboratory is a good warm-up in the evening. For the assessment, ask for a live restore with a measured time.

@glossary
- catalina.out: The log file of Tomcat
- Data source: The named connection from Tomcat to a database
- Dump: A text file with the content of a database
- InnoDB, MyISAM: Two storage engines of MySQL and MariaDB
- Maintenance mode: Only system administrators can sign in
- Reverse proxy: A web server that receives requests and passes them on
- RPO: The largest accepted loss of data, in time
- RTO: The largest accepted time without the system
- Server book: The diary of the server with every change
- Session time-out: The time until an inactive user must sign in again
- VPN: An encrypted connection into the hospital network
