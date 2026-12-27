@course bahmni-201
academy: openmrs
code: BAH 201
level: 2
levelname: Level 2 · Configuration and administration
title: Configuring and Administering Bahmni
difficulty: Advanced
version: Bahmni Standard and Lite 1.x with the standard configuration repository, December 2026
reviewed: December 2026
tags: Bahmni configuration, extension points, Initializer, forms, dashboards, privileges, reports, OpenELIS, Odoo, AtomFeed
professions: ict, data_officer, clinical_officer, other
summary: Configure Bahmni apps, master data, forms, dashboards, roles, reports and the connection between OpenMRS, OpenELIS and Odoo.
description: This course is for the person who shapes Bahmni for a hospital. You learn how the parts exchange data, how the configuration repository is built, and how to change apps, patient lists, forms, dashboards, print templates and reports without programming. You design roles, load master data from files, and connect laboratory, billing and imaging so that codes and prices stay the same in all systems.
audience: Implementers, hospital information officers and ICT staff who configure and administer Bahmni.
prereq: BAH 101 or experience as a Bahmni user; OMRS 201 for concepts, Initializer and roles (recommended); Reading and writing JSON, CSV and simple SQL
icon: 🧩

@intro
Two hospitals can both run Bahmni and still look completely different. One shows a growth chart on the first page, and the other shows a drug chart. One has a form for snake bites. In one, the clerk sees the price of an examination, and in the other nobody pays. None of this needs a change of the program. It is configuration.

In this course you take over the configuration of Mandi District Hospital. You work with a repository of JSON and CSV files, and with a test system on which you try each change. You learn where each setting lives, how to find the correct file quickly, and how to avoid the mistakes that stop the exchange between the systems. The course does not repeat the basics of OpenMRS. If words such as concept, encounter type or Initializer are new for you, read the course OMRS 201 first.

@outcomes
- Explain the architecture of Bahmni and the exchange of events between its systems
- Work with the configuration repository and its versions
- Change apps, tiles, patient lists and tabs with extension files
- Load and maintain master data with Initializer
- Build clinical forms and place them on dashboards
- Design roles with application and data privileges
- Keep tests, medicines and prices consistent in OpenMRS, OpenELIS and Odoo
- Configure and check reports

@competencies
- Finds the file and the setting that control a behaviour on the screen
- Changes configuration through files with a history and a test
- Protects data with the least access that a role needs
- Keeps identifiers the same across all connected systems
- Explains a report and its limits to the management

@module The machine room
Before you change a file, you need to know which system reads it, and what happens when one system informs another.

@lesson Architecture and the exchange of events | 45 | Architecture; OpenMRS Integration
obj:
- Draw the services of Bahmni Standard and Bahmni Lite
- Explain how a new patient or an order reaches the other systems
- Recognise a failed event and know who repairs it

### Services
Bahmni runs as a group of containers. The most important ones in **Bahmni Standard** are:

| Service | Task | Database |
|---|---|---|
| `proxy` | Entry for all web requests, HTTPS | – |
| `bahmni-web` | The clinical apps in the browser | – |
| `openmrs` | Medical record with the Bahmni modules | MySQL |
| `openelis` | Laboratory | PostgreSQL |
| `odoo` | Billing, purchase, stock | PostgreSQL |
| `odoo-connect` | Transfers events from OpenMRS and OpenELIS to Odoo | – |
| `dcm4chee`, `pacs-integration` | Image archive and its connection | PostgreSQL |
| `reports` | Runs reports, also in a queue | MySQL |
| `appointments`, `patient-documents`, `implementer-interface` | Special apps | – |
| `bahmni-config` | Delivers the configuration files to the others | – |

**Bahmni Lite** has a smaller set. It uses a simple laboratory app inside Bahmni and the billing program Crater instead of OpenELIS and Odoo.

### Which part is OpenMRS?
The service `openmrs` is an OpenMRS server with additional modules from Bahmni. Everything that you know about concepts, observations, encounters, roles and the REST and FHIR interfaces is valid here. The difference is the user interface and the additional rules for hospital work. For this reason, this course explains only what is special in Bahmni.

### Atom feeds
When a patient is registered, OpenMRS writes an **event** into a feed. The feed is a list of events with a number and an address. The other systems read the feed at short intervals, ask for the new content, and store what they need. In the other direction, OpenELIS writes an event when a result is validated, and OpenMRS reads it.

This design has a big advantage. If the laboratory system is stopped for an hour, no event is lost. It continues at the last number that it has read. The disadvantage: a delay of some seconds, and the possibility of a **failed event**. An event fails, for example, when a test in OpenMRS does not exist in OpenELIS. Failed events are kept in a table and must be repaired and repeated. There is an optional tool, the AtomFeed Console, to inspect them. It is not part of the default installation, and only administrators should use it.

::diagram sequence | A laboratory order from the clinic to the result
actors: Clinician | OpenMRS | OpenELIS | Laboratory
Clinician > OpenMRS: saves the order
OpenMRS > OpenMRS: writes an event into the feed
OpenELIS > OpenMRS: reads the feed and gets the order
Laboratory > OpenELIS: enters and validates the result
OpenELIS > OpenELIS: writes an event into its feed
OpenMRS > OpenELIS: reads the feed and gets the result
OpenMRS > Clinician: shows the result on the dashboard
::

::steps Check whether the exchange works
1. Register a training patient on the test system.
2. Search for the patient in the laboratory system after one minute.
3. Search for the patient in the billing system.
4. Order one test, and check that it arrives in the laboratory.
5. Enter and validate a result, and check the dashboard.
6. If one step fails, note the time, and look at the log of the service that should read the event.
7. Repeat this check after each change of tests, medicines or versions.
::

::example One missing test, four hundred waiting results
On Monday the laboratory adds a new test to OpenELIS, but nobody adds it to OpenMRS. The first result of this test produces a failed event. Other results continue to arrive, so nobody notices. After two weeks a clinician asks why the new test never has results. The list of failed events shows 400 entries of the same kind. The test is added in OpenMRS with the same identifier, and the events are repeated. In the new procedure, one person adds each test in both systems on the same day.
::

::exercise Where is the problem?
New patients appear in the laboratory system but not in the billing system. Orders arrive in the laboratory, and results come back. Where do you look first, and what do you not need to check?
::answer
The feed of OpenMRS works, because the laboratory reads it. So OpenMRS and the laboratory do not need a check. Look at `odoo-connect`, the service that reads the feed for the billing system: is it running, what does its log say, can it reach OpenMRS and Odoo, and did the password of its account change? Then look at failed events of this service. Patients who were registered in the meantime will arrive when the problem is solved, because the reader continues at the last number that it has read.
::

::check
? The laboratory system was stopped for one hour. What happens to the orders of this hour?
* They are read from the feed when the system starts again
- They are lost
- The clinician must write them again
> The reader continues at the last event that it has processed.

? Which service transfers events to the billing system in Bahmni Standard?
* odoo-connect
- bahmni-web
- dcm4chee
> It reads the feeds and writes into Odoo.
::

::summary
- Bahmni is a group of services with own databases.
- The medical record is an OpenMRS server with additional modules.
- Systems exchange events through feeds that can be read later.
- Failed events must be found, repaired and repeated.
::

::read bahmni-docker, bahmni-wiki, openelis

@lesson The configuration repository: apps, tiles and tabs | 45 | Configuration
obj:
- Find the file that controls a part of the screen
- Read and change extension files
- Deliver a configuration to a test and a production system

### One repository for the hospital
All configuration of Bahmni is kept in a repository. The community publishes a **standard configuration** and a smaller one for clinics. Copy the one that is closest to your hospital, and give it your own name. Then change it step by step.

```text
openmrs/
├── apps/
│   ├── home/           app.json, extension.json, whiteLabel.json
│   ├── registration/   app.json, extension.json
│   ├── clinical/       app.json, extension.json, dashboard.json,
│   │                   visit.json, medication.json
│   ├── adt/  ipd/  ot/  appointments/  orders/  admin/
│   └── reports/        reports.json, sql/
└── i18n/               translations for each app
masterdata/configuration/   files for Initializer
openelis/                   settings of the laboratory
print-templates/            prescriptions, cards, letters
```

- **`app.json`** contains the settings of an app.
- **`extension.json`** contains what appears at certain places: tiles, tabs, lists, links.
- **`dashboard.json`** contains the boxes of the patient dashboard.

### Read an extension
```json
"observations": {
  "id": "bahmni.clinical.consultation.observations",
  "extensionPointId": "org.bahmni.clinical.consultation.board",
  "type": "link",
  "label": "Observations",
  "url": "concept-set-group/observations",
  "default": true,
  "order": 1,
  "requiredPrivilege": "app:clinical:observationTab"
}
```
The `extensionPointId` says **where** it appears, here on the consultation pad. The `order` gives the position. The `requiredPrivilege` says who sees it. With `default`, this tab opens first. A tile of the home page has the same structure in `home/extension.json`, and a patient list has it with a search handler and a label.

You remove a tab by deleting its entry, change the order with `order`, and hide it from some users with a privilege. No program code is needed.

### Text in several languages
Do not write a visible text directly when a `translationKey` exists. Add the key to the translation files in `i18n` for each language. The user can then switch the language.

### Delivery
The service `bahmni-config` delivers the files to the other services through a volume. For production you build an own image of your repository with a version number and write it into the `.env` file. On a development system you can mount your folder directly. Changes in the apps are visible after a reload of the browser. Changes in the master data need a restart of the service `openmrs`, because Initializer reads them at the start.

::diagram tree | Where do I find it?
Something on the screen
  Tile on the home page
    home/extension.json
  Patient list or tab
    clinical/extension.json
  Box on the dashboard
    clinical/dashboard.json
  Field in the registration
    registration/app.json
  Entry in a list
    masterdata
* masterdata: Locations, medicines, concepts and other entries are loaded by Initializer.
::

::steps Change the consultation tabs
1. Write down what should change and why, and who asked for it.
2. Open `clinical/extension.json` in a text editor and find the entry with the label.
3. Change `order`, or remove the entry, or set another privilege.
4. Check the file with a JSON validator.
5. Load it on the test system, reload the browser and clear the cache.
6. Test with a clinician account and with a nurse account.
7. Commit the change with the reason, and release a new version of the configuration.
::

::lab bahmni-extension-json

::example The tab that nobody used
The consultation pad at Mandi had eight tabs. A look at the data shows that Bacteriology was used three times in one year, because the hospital sends these samples to another town. The implementer removes the tab for clinicians and keeps it for the laboratory with a privilege. The clinicians now find Medications without searching. The change has six lines and took ten minutes, and the discussion with the laboratory took a morning.
::

::exercise Which file?
Name the file for each request: (a) The tile "Operation Theatre" should not be visible for the outpatient nurses. (b) The dashboard should show the growth chart. (c) The registration form should ask for the insurance number. (d) The hospital has a new ward. (e) The label "Disposition" should be "Next step" in English.
::answer
(a) The privilege of the tile is in `home/extension.json`. Better, check first whether the role of the nurses has `app:ot` and remove it there. (b) `clinical/dashboard.json`. (c) A person attribute type in the master data, and then `registration/app.json` for the place on the form. (d) The locations in the master data, with the tag for admission, and beds. (e) The translation file for the clinical app in `i18n`, because a translation key exists.
::

::check
? What does extensionPointId describe?
* The place where the extension appears
- The password of the user
- The number of the patient
> Several extensions can share the same place.

? You changed a location in the master data. When is it visible?
* After the restart of the OpenMRS service
- At once in every browser
- After midnight
> Initializer reads the files at the start.
::

::summary
- One repository holds all configuration, and it has versions.
- `extension.json` controls tiles, tabs and lists.
- `dashboard.json` and `app.json` control boxes and settings.
- App settings need a reload, and master data needs a restart.
::

::read bahmni-wiki, bahmni-docker

@quiz
? Where does a failed event usually come from?
* A code or test exists in one system but not in the other
- A user has a slow computer
- The patient has two names
- The printer has no paper
> The receiving system cannot store what it does not know.

? You want to change the order of the tabs on the consultation pad. Which property do you change?
* order
- label
- url
- id
> The number decides the position.

? Which statements about Bahmni Lite are correct?
* It uses OpenMRS for the medical record
* It has a simpler laboratory and billing function than Standard
- It has no medical record
- It needs dcm4chee to start
> Lite is made for smaller clinics.

? Match the file with its content.
home/extension.json == Tiles on the home page
clinical/dashboard.json == Boxes on the patient dashboard
masterdata/configuration/locations == Wards and rooms
reports/reports.json == List of reports
> Knowing the file saves most of the time.

? A change in extension.json needs a new version of the Bahmni program.
= false
> It is configuration. Users see it after they reload the page.

? Why do you copy the standard configuration into an own repository?
* So that your changes have a history and can be combined with later updates
- Because the original is secret
- To make it slower
- Because each user needs one
> You can compare your version with the original at any time.

@module Master data, forms and dashboards
You fill the system with the content of your hospital and make it visible in the right place.

@lesson Master data and the administration of Bahmni | 40 | Administration; Configuration
obj:
- Load master data from CSV files
- Choose between file, upload and manual entry
- Maintain lists such as locations, medicines and the address hierarchy

### Three ways to enter master data

| Way | Good for | Risk |
|---|---|---|
| Files for Initializer | Everything that must be the same on all systems | Needs discipline with identifiers |
| CSV upload in the Admin app | Large lists at the start, old data of patients | Difficult to undo |
| Manual entry in the administration pages of OpenMRS | One quick correction on a test system | Nobody can repeat it |

Use files as the normal way. The folder `masterdata/configuration` has one folder for each domain: `locations`, `drugs`, `concepts`, `conceptsets`, `bahmniforms`, `appointmentservicedefinitions`, `idgen`, `roles`, `privileges` and others.

### Locations in Bahmni
Bahmni uses location tags for its logic:

```csv
Uuid,Void/Retire,Name,Description,Parent,Attribute|id_prefix,Tags
72636eba-29bf-4d6c-97c4-4b04d87a95b5,,Mandi District Hospital,,,,Facility; Visit Location
1973e910-160e-42ef-9daf-3f020f62c4cf,,Registration Desk,,Mandi District Hospital,,Login Location
5b1f2c7e-0c1d-4e0a-9a37-5d1e6a7b8c01,,Children's Ward,,Mandi District Hospital,,Admission Location; Login Location
```
A place with the tag *Login Location* appears at the sign-in. A ward needs *Admission Location*, otherwise the InPatient app does not offer it. The *Visit Location* defines the building or the department to which visits belong.

### Address hierarchy
The list of regions, districts and villages is also a file. Ask the statistics office or the health information unit for the official list with codes. A list that was typed by hand has the same village in three spellings. Name one person who adds new villages.

### Medicines
Each medicine is an entry with a concept, a dosage form and a strength: "Amoxicillin 250 mg, dispersible tablet". The same product must exist in the billing system with the same identifier. Plan the names together with the pharmacist. The name must be clear, and the strength must always have a unit.

### The calendar of the administrator
Daily: failed events, and new requests. Weekly: users who left, new villages, new medicines. Monthly: the list of master data that is no longer used. Every quarter: a release of the configuration with a change log.

::diagram flow | A new medicine in a hospital with Bahmni
Request of the pharmacist > Check the national list
Check the national list > Concept and drug file: OpenMRS
Concept and drug file > Test system: restart
Test system > Appears in Odoo: with the same identifier
Appears in Odoo > Price and stock settings: pharmacy
Price and stock settings > Production: release
* Concept and drug file: Name, form, strength and unit.
* Price and stock settings: Belong to the billing system and not to OpenMRS.
::

::steps Add a ward with beds
1. Create the row for the ward with a new identifier, the parent and the tags for admission and login.
2. Commit the change, and restart the OpenMRS service of the test system.
3. Read the log and look for errors in the domain of the locations.
4. Create the beds of the ward in the bed management of the administration pages, with number and type.
5. Open the InPatient app and check that the ward and the beds are shown.
6. Admit and discharge a training patient.
7. Release the configuration, and write the number of beds into the documentation.
::

::example Paracetamol four times
The medicine search shows "Paracetamol", "PARACETAMOL 500", "Paracetamol tab 500mg" and "Panadol 500 mg". Each has its own stock in the billing system. The clinicians take any of them, and the pharmacy often sees "0 in stock" although 9,000 tablets are on the shelf. The pharmacist and the implementer choose one entry, retire the other three, and move the stock. The search now shows one line, and the monthly order is correct for the first time.
::

::exercise File, upload or manual?
Choose the way and give the reason: (a) 1,900 villages at the start of the project. (b) A new colleague needs a user account today. (c) 24 appointment services for six clinics. (d) A spelling error in the name of one ward on production. (e) 30,000 patients from the old registration program.
::answer
(a) A file for Initializer, because the list is the same on all systems and will be updated. (b) Manual entry by the user administrator, because accounts are personal and belong to one system. The roles come from files. (c) Files, so that all clinics have the same structure. (d) A change in the file and a release, even if it takes one day longer. If you correct it by hand, the next restart may bring back the old name or create a second one. (e) CSV upload after cleaning the list, first on a test system, with a check for duplicates and a backup before the real upload.
::

::check
? A new ward does not appear in the InPatient app. What do you check first?
* The tag Admission Location
- The colour of the ward
- The number of patients
> The app offers only locations with this tag.

? What is the main risk of a CSV upload of old patients?
* Duplicates and errors enter the record in large numbers and are difficult to remove
- It takes too little time
- The file is too colourful
> Clean and test the list first.
::

::summary
- Files with fixed identifiers are the normal way for master data.
- Location tags control sign-in, visits and admission.
- One entry for each medicine, with form, strength and unit.
- Name an owner for villages, medicines and tests.
::

::read bahmni-wiki, openmrs-wiki, bahmni-docker

@lesson Clinical forms and dashboards | 45 | Clinical Forms; Configuration
obj:
- Build and publish a form in the Implementer Interface
- Add simple rules to a form
- Show form data on the dashboard

### The form builder of Bahmni
Bahmni has its own form builder. It is different from the one in OpenMRS 3. You open it with the tile **Implementer Interface**. You place controls on a canvas: a label, an observation, a section, a table or an image. Each observation control is connected with a **concept**. The datatype of the concept decides the field: a number, a date, buttons for coded answers, or text.

A form has a version and a status. **Draft** means that only the builder sees it. After **Publish** it appears in the Observations tab. If you change a published form, Bahmni creates a new draft version, and the old data stays with the old version.

For each control you can set properties: mandatory, allow notes, multiple answers, abnormal mark, and the position. Labels can be translated.

### Rules
Forms can react to values. The rules are small pieces of JavaScript in the form events, for example for showing a section only when a danger sign is present. Keep rules short. Write what the rule does in the documentation of the form, because the next administrator will not find it easily. Test the limits and empty values, as in every form.

### From file to file
Export the published form as a JSON file, and add it to `masterdata/configuration/bahmniforms`. Then the same form is loaded on every system. A form that exists only in the database of the test system will be lost one day.

### The dashboard
```json
"sections": {
  "allergies": { "type": "allergies", "displayOrder": 1 },
  "diagnosis": { "type": "diagnosis", "showCertainty": true, "displayOrder": 2 },
  "vitals": {
    "type": "vitals", "displayOrder": 3,
    "dashboardConfig": { "numberOfVisits": 5, "conceptNames": ["Vital Signs"] }
  }
}
```
Each section has a type, a position and its settings. Put the information for safety at the top: allergies, diagnoses, active medicines. A dashboard with 25 boxes hides more than it shows. Several dashboards are possible, for example "General" and "Diabetes", and each has its own tab.

### Print templates
Prescriptions, certificates and letters are templates in the repository. Print only the data that the reader needs. A sick note for an employer must not show the diagnosis.

::diagram flow | A form from the idea to the dashboard
Need of the clinic > Check the concepts
Check the concepts > Build a draft: Implementer Interface
Build a draft > Test with a clinician
Test with a clinician > Build a draft: change
Test with a clinician > Publish: accepted
Publish > Export as a file: repository
Export as a file > Add to the dashboard
Add to the dashboard > Release
* Check the concepts: Reuse CIEL concepts, and never create a second concept for the same question.
::

::steps Add a follow-up form for hypertension
1. List the questions with the clinicians, at most ten.
2. Find the concepts, and check datatype and answers.
3. Open the Implementer Interface and create a form with a clear name.
4. Place the controls in the order of the examination, and mark the mandatory ones.
5. Save the draft and test it with a training patient.
6. Publish it, export it, and put the file into the repository.
7. Add a box on the dashboard with the last three blood pressure values.
8. Release the configuration, and show the clinicians the change in five minutes.
::

::example Ninety seconds for the first answer
The first dashboard at Mandi had 22 boxes in the order in which the departments had asked for them. The allergies were in place 17. The team measures how long clinicians need to answer three questions: allergies, active medicines, last result. The average is 90 seconds. After the change, the three boxes are at the top, 9 boxes are on a second tab, and 5 are removed. The time is now 12 seconds.
::

::exercise Choose the boxes
A clinic for children under five wants an own dashboard. Choose six boxes and their order, and explain what you leave out.
::answer
One good choice: (1) allergies, because it is about safety, (2) weight and growth graph, (3) immunisations with what is due, (4) active medicines, (5) diagnoses of the last visits, (6) vital signs of today with temperature and breathing rate. Leave out radiology and surgery, because they are rare in this clinic and can be found on the general dashboard. Leave out the complete address. If the mother's data is needed, use the relationship and do not copy it. Test the order with two nurses and measure the time for typical questions.
::

::check
? A form was built on the test system and published there. Production does not have it. What was forgotten?
* To export it into the repository and to release the configuration
- To print it
- To delete the draft
> Only what is in the repository reaches all systems.

? What should be at the top of a dashboard?
* Information for safety, such as allergies and active medicines
- The longest box
- The logo of the hospital
> The first seconds decide what the clinician notices.
::

::summary
- Bahmni has an own form builder in the Implementer Interface.
- Draft, publish, export and release are four different steps.
- Keep rules short and documented.
- Few boxes in a good order are better than many boxes.
::

::read bahmni-wiki, openmrs-wiki, smart-guidelines

@quiz
? Which tags does a ward need so that patients can be admitted and staff can sign in there?
* Admission Location
* Login Location
- Registration Desk
- Facility password
> The tags control where a location is offered.

? A published form gets a new question. What happens to old entries?
* They stay with the old version of the form
- They are deleted
- They are filled with zeros
- They move to another patient
> Forms have versions.

? Which entry for a medicine is best?
* Amoxicillin 250 mg, dispersible tablet
- Amox
- AMOXICILLIN new
- Antibiotic (yellow box)
> Name, strength with unit, and form make it clear.

? Order these places by importance on a dashboard, from the word that belongs to safety.
Allergies == Safety, at the top
Vital signs of today == Present state
Previous visits == History
Hospital logo == Not needed in the boxes
> Safety first, then today, then history.

? A sick note for the employer should contain the diagnosis.
= false
> Print only what the reader needs.

? The master data in the file and the entry on production are different after a manual correction. What can happen at the next restart?
* The old value can come back, or a second entry can appear
- Nothing can happen
- The server deletes the file
- The patients change
> Correct the file, not only the database.

@module Access, connections and reports
The last module covers who may do what, how the systems stay equal, and how the hospital sees its numbers.

@lesson Roles and permissions in Bahmni | 35 | Roles and Permissions; Administration
obj:
- Distinguish application privileges and data privileges
- Build roles for typical hospital functions
- Test and review access

### Two kinds of privileges
Bahmni uses the roles and privileges of OpenMRS and adds own privileges for its apps.

- **Application privileges** open an app or a tab: `app:registration`, `app:clinical`, `app:clinical:diagnosisTab`, `app:adt`, `app:ot`, `app:reports`, `app:admin`, `app:implementer-interface`.
- **Data privileges** allow the work behind it: `Get Patients`, `Add Visits`, `Add Orders`, `Get Observations`.

A role needs both. With `app:clinical` but without `Get Observations`, a user opens the app and sees errors. With `Get Observations` but without `app:clinical`, the user sees no tile but could still read data through the interface. For this reason, take away the data privilege if somebody must not see the data. Hiding the tile is not enough.

### Roles that build on each other
The standard configuration has roles that combine others, for example `Clinical-App`, `Clinical-App-Read-Only`, `InPatient-App` and `Doctor`. Look at them before you create new ones. Good roles describe a function:

| Role | Apps | Special |
|---|---|---|
| Front desk | Registration, appointments | No clinical tabs |
| Outpatient nurse | Registration, clinical | Observation tab only |
| Clinician | Clinical, inpatient, orders | All consultation tabs |
| Ward nurse | Clinical read only, inpatient | Bed management |
| Radiology staff | Orders, radiology upload | No medicines |
| Hospital manager | Reports | No single patients |

### Other systems have own users
OpenELIS and Odoo have own accounts and roles. A person who leaves the hospital must be removed in **all** systems. Keep one list with all accounts for each person. The accounts that the systems use for the exchange need strong passwords too. The default values from the example files must be changed.

### Provider
A clinician also needs a **provider** entry, because orders and notes carry the name of the provider. A user without this entry sees the message that no provider was found.

::diagram layers | Access in a hospital with Bahmni
Person: One name | One list of accounts
OpenMRS and Bahmni: Roles | app privileges | data privileges | Provider
OpenELIS: Own user | Own role
Odoo: Own user | Own groups
Service accounts: Exchange between systems | Strong passwords
* Service accounts: Never used by people, and changed when an administrator leaves.
::

::steps Create a role for radiology staff
1. Write the tasks: see the orders for images, upload, write the report.
2. Look for an existing role that is close to it.
3. Add the application privileges `app:orders` and `app:radiology-upload`.
4. Add only the data privileges that these apps need.
5. Create a test user with this role and a provider entry.
6. Do the three tasks, and try to write a prescription, which must fail.
7. Add the role to the CSV file, release it, and record the decision.
::

::example Everybody is a doctor
To "avoid problems", the first administrator gave the role Doctor to 74 of 90 users. A review finds a storekeeper who can change diagnoses and a trainee who can stop treatments. The team defines seven roles, moves the users in one week, and keeps one person on call for access problems. There are 11 calls in the first week and one in the fourth. The list of changes in the record now means something, because each name belongs to a function.
::

::exercise Which privileges are missing?
A ward nurse can open the InPatient app, sees the beds and can select a patient. When she chooses Admit, an error appears. The clinician with the same steps has no problem. What do you check, and how do you solve it without giving too much?
::answer
Compare the privileges of the two roles. The nurse can probably read beds and patients but lacks the privileges for changing: for example to add or edit visits, to add encounters, or to assign beds. Look at the message or the log, which often names the missing privilege. Add exactly this privilege to the role of the ward nurse, and test again with a test user. Do not give her the role of the clinician, because then she could also prescribe. Write the change into the file and not only into the database.
::

::check
? A user must not see laboratory results. The tile is hidden. Is this enough?
* No, the data privilege must be removed as well
- Yes, a hidden tile protects the data
- Yes, if the user is friendly
> The interface behind the screen checks data privileges.

? A nurse leaves the hospital. Where must her access end?
* In the medical record, the laboratory system and the billing system
- Only in the medical record
- Nowhere, because the password expires one day
> Each system has own accounts.
::

::summary
- Application privileges open apps, and data privileges allow the work.
- Start from existing roles and describe functions, not persons.
- OpenELIS and Odoo have own users.
- Test each role with a test user, including what must fail.
::

::read bahmni-wiki, openmrs-wiki, nist-csf

@lesson Keep laboratory, billing and imaging in step | 45 | OpenMRS Integration; Billing; Inventory; Laboratory; Radiology and Imaging
obj:
- Decide which system is the source for each kind of data
- Add tests, medicines and services without breaking the exchange
- Check the connection with a daily routine

### One source for each kind of data

| Data | Source | Others |
|---|---|---|
| Patient | OpenMRS (Registration) | Copied to laboratory, billing, archive |
| Test and panel | OpenMRS concepts | Created in the laboratory and as a product in billing |
| Result | Laboratory system | Sent to OpenMRS |
| Medicine name, form, strength | OpenMRS | Created as a product in billing |
| Price, supplier, stock | Billing system | Not needed in OpenMRS |
| Image | Image archive | Link in OpenMRS |

If two systems can both change the same data, they will become different. Write this table for your hospital, and hang it in the ICT office.

### A new test, step by step
A test starts as a concept in OpenMRS, with units and ranges, and it belongs to a panel and a department of the laboratory. It is added to the set of all lab tests, so that clinicians can order it. An event tells the other systems. In OpenELIS the laboratory completes what only it knows: sample type, result type, normal ranges by age, and the order on the page. In Odoo the finance team sets the price. Then you test the complete way from the order to the result and the bill.

Never rename a test in only one system. Never delete a test that has results.

### Imaging
An order for an X-ray is sent by `pacs-integration` to the archive as a message in the format HL7. The machine reads its worklist from the archive. The identifier of the patient and the order number must be the same, otherwise the image cannot be found from the dashboard. Test each new machine with a training patient.

### The daily check
Five minutes in the morning: Do the services run? Are there failed events? Compare three numbers of yesterday: orders in OpenMRS and samples in the laboratory, validated results and results on dashboards, prescriptions and quotations. If the numbers are far apart, search for the reason on the same day.

::diagram flow | A new test in three systems
Request of the laboratory > Concept in OpenMRS: with units
Concept in OpenMRS > Event: feed
Event > Test in OpenELIS: sample type and ranges
Event > Product in Odoo: price
Test in OpenELIS > Trial order: training patient
Product in Odoo > Trial order
Trial order > Available for clinicians: all steps correct
* Trial order: From the order to the result, and to the bill.
::

::video y-exchange

::steps Add a new laboratory test
1. Collect name, unit, sample type, normal ranges, department and price from the responsible persons.
2. Search for an existing concept, and add the test to the correct panel and set.
3. Release it on the test system and wait for the exchange.
4. Complete the test in the laboratory system.
5. Set the price in the billing system.
6. Do a trial with a training patient: order, sample, result, validation, dashboard, quotation.
7. Release it on production in a quiet hour and repeat the trial.
8. Inform clinicians and laboratory in one message, with the date.
::

::example Two units for one test
The laboratory gets a new machine that reports creatinine in µmol/L. The old one used mg/dL. The technician changes the unit in OpenELIS only. On the dashboard, the curve of a patient jumps from 1.1 to 97 without a change of the kidneys, and a clinician stops a medicine. The correct way is a new test with the new unit, a clear name, and the end of the old one on a fixed day, with information for all clinicians.
::

::exercise Compare the numbers
Yesterday: 212 test orders in OpenMRS, 209 samples in the laboratory system. 198 validated results, 141 results on dashboards. 160 prescriptions, 158 quotations. What do you check first?
::answer
The large difference is between 198 validated results and 141 on the dashboards. 57 results did not arrive. Look for failed events between the laboratory system and OpenMRS, for example because of a test that is unknown in OpenMRS, and look at the time of the last successful transfer. If the transfer stopped at 14:00, the reason is a service or a password. If the missing results all belong to one test, it is a problem of the master data. The other two differences are small and may be cancelled orders. Inform the clinicians at once, and give critical results by phone until the exchange works again.
::

::check
? Where is the price of a test maintained in Bahmni Standard?
* In the billing system
- In the laboratory system
- In the clinical form
> Prices do not belong into the medical record.

? A test gets another unit. What is the safest way?
* Create a new test and end the old one on a fixed day
- Change the unit in one system
- Tell nobody
> Old results must keep their meaning.
::

::summary
- Define one source for each kind of data.
- A new test must be complete in all connected systems before clinicians use it.
- Do not rename or delete tests with results.
- Compare the numbers of the systems every morning.
::

::read openelis, bahmni-wiki, hl7v2

@lesson Reports in Bahmni | 40 | Reporting
obj:
- Choose and configure a report type
- Write a simple SQL report with parameters
- Check a report before it is used

### The Reports app
The users open the app, choose a report, a start date, an end date and a format, for example HTML, Excel, CSV or PDF, and run it. Large reports can be put into a **queue** and are ready later. This keeps the system fast during the day.

### Configuration
The file `reports.json` lists the reports. Each has a name, a type, the privilege and its settings:

```json
"DiagnosisCountReport": {
  "name": "Diagnosis Count Report",
  "type": "MRSGeneric",
  "requiredPrivilege": "app:reports",
  "config": { "sqlPath": "/etc/bahmni_config/openmrs/apps/reports/sql/diagnosisCount.sql" }
}
```

| Type | Gives |
|---|---|
| `visits` | A list of visits with chosen attributes |
| `obsCount` | How often a concept was recorded, by age group |
| `IpdOpdVisitCount` | Number of outpatient and inpatient visits |
| `ipdPatients` | A list of inpatients |
| `formBuilder` | The entries of a form |
| `MRSGeneric` | The result of your own SQL query on OpenMRS |
| Others | Reports on the laboratory and the billing database |

Use a built-in type if it fits. SQL needs maintenance after each change of the system.

### SQL with dates
Your query uses the placeholders `'#startDate#'` and `'#endDate#'`. Bahmni replaces them with the dates that the user has chosen.

```sql
SELECT l.name AS "Department", COUNT(DISTINCT v.visit_id) AS "Visits"
FROM visit v
JOIN location l ON l.location_id = v.location_id
WHERE v.voided = 0
  AND CAST(v.date_started AS DATE) BETWEEN '#startDate#' AND '#endDate#'
GROUP BY l.name
ORDER BY "Visits" DESC;
```
Exclude voided rows. Give the columns names that managers understand. Test on a copy of the database with a period of one year. A query that needs ten minutes for a month will stop the system one day.

### Meaning and privacy
Write below each report who is counted and which date decides. Do not put names into reports that are sent by e-mail. For small numbers, a person can be recognised even without a name. A report about HIV in a village with two cases is not anonymous.

### National reports
Many hospitals send monthly totals to DHIS2. Agree with the health information unit on the definitions, compare the first three months with the hand count, and only then stop the paper.

::diagram flow | A report that people can trust
Question of the manager > Definition: who, when, where
Definition > Built-in type fits?
Built-in type fits? > Configure it: yes
Built-in type fits? > Write SQL: no
Configure it > Compare with a hand count
Write SQL > Compare with a hand count
Compare with a hand count > Release with explanation
* Compare with a hand count: One department and one week are enough to find most errors.
::

::steps Add a report to the Reports app
1. Write the definition with the person who needs the report.
2. Check whether a built-in type gives the answer.
3. If not, write the SQL file and test it on a copy of the database.
4. Add the entry to `reports.json` with a clear name and the privilege.
5. Load the configuration on the test system, and run the report for one week.
6. Compare it with a hand count, and correct the definition or the query.
7. Release it, and write a short explanation for the users.
::

::example Two numbers for the same question
The outpatient report shows 3,120 visits, and the finance report shows 2,870 patients for the same month. The director thinks that one of them is wrong. Both are correct. The first counts visits, and the second counts people with at least one bill. Children under five do not pay and are missing in the finance report. The team writes one sentence under each report, and the discussion never comes back.
::

::exercise Find the errors in the query
`SELECT COUNT(*) AS n FROM visit JOIN encounter ON encounter.visit_id = visit.visit_id WHERE visit.date_started > '2026-11-01'`. The report should show the number of visits in a chosen period. Name four problems.
::answer
(1) The join with `encounter` counts each visit as often as it has encounters. Leave out the join or use `COUNT(DISTINCT visit.visit_id)`. (2) Voided visits are included. Add `visit.voided = 0`. (3) The date is fixed, and there is no end date. Use the placeholders for start and end. (4) The sign `>` with a date without a time includes the first of November only partly in other cases and is easy to misunderstand. Use `CAST(date_started AS DATE) BETWEEN … AND …`. (5) The column name `n` says nothing to the reader.
::

::check
? What are '#startDate#' and '#endDate#'?
* Placeholders that Bahmni replaces with the dates of the user
- Comments
- Names of patients
> The same query works for each period.

? Why should large reports run in the queue?
* They do not slow down the clinical work
- They become more correct
- They need no permission
> The result is available later in the app.
::

::summary
- `reports.json` defines the reports, their types and privileges.
- Prefer built-in types, and use SQL when they are not enough.
- Use placeholders, exclude voided rows, and test the speed.
- Explain each report and protect small numbers.
::

::read bahmni-wiki, dhis2-implement, who-rhis

@quiz
? A role has app:clinical but no privilege to read observations. What does the user see?
* The app opens, but data is missing or an error appears
- Everything works
- The user cannot sign in
- The laboratory stops
> Application and data privileges are both needed.

? Which system is the source for the stock of a medicine in Bahmni Standard?
* Odoo
- OpenMRS
- OpenELIS
- The browser
> OpenMRS knows the medicine, and Odoo knows how much is left.

? Which steps belong to the introduction of a new test?
* Concept with unit in OpenMRS
* Sample type and ranges in the laboratory system
* A trial from the order to the result
- Deletion of all old results
- A new password for all clinicians
> The test must be complete everywhere before it is used.

? A report counts each visit several times. What is a frequent reason?
* A join with encounters without counting distinct visits
- The hospital has too many patients
- The printer repeats pages
- The date is written in words
> One visit has several encounters.

? Match the report type with its result.
IpdOpdVisitCount == Number of outpatient and inpatient visits
formBuilder == Entries of a form
MRSGeneric == Result of an own SQL query
ipdPatients == List of inpatients
> Built-in types are easier to maintain than SQL.

? Failed events between systems should be checked every day.
= true
> A small difference on one day becomes hundreds of missing results after two weeks.

@exam
? Which service must be restarted so that Initializer loads changed master data?
* openmrs
- proxy
- bahmni-web
- dcm4chee
> Initializer is a module of OpenMRS.

? A nurse should see only the Observations tab. How do you do it?
* Give the role only the privilege for this tab and remove the others
- Ask her not to click the others
- Delete the other tabs for everybody
- Make the screen smaller
> Each tab has its own privilege in the extension file.

? What is the best place for a new clinical form after it was tested?
* The configuration repository, and then a release
- Only the test database
- A USB stick
- An e-mail to the users
> The repository is the source for all systems.

? A patient registered this morning cannot be found in the laboratory system, but patients of yesterday can. What does this show?
* The exchange probably stopped during the night or this morning
- The patient has the wrong age
- The laboratory system has no patients
- The browser is old
> Look at the time of the last event that was read.

? Which changes can break the exchange between the systems?
* A test is created only in the laboratory system
* The password of the exchange account is changed in one place only
- A new box on the dashboard
- A new translation of a label
> Both sides must know the same codes and the same password.

? You want the tile "Reports" only for managers. Where is this controlled?
* In the privilege of the tile and in the roles of the users
- In the SQL file
- In the address hierarchy
- In the drug file
> The tile has `requiredPrivilege`, and the role gives the privilege.

? The dashboard should show the last five visits of vital signs. Where do you set this?
* In dashboard.json, in the settings of the section
- In the password file
- In the sample label
- In the operating system
> Each section has its own settings.

? Bahmni uses its own form builder, which is different from the form builder of OpenMRS 3.
= true
> Forms are not exchanged between them without a conversion.

? Which reasons speak against a manual change of master data on production?
* It cannot be repeated on other systems
* The file and the database become different
- It is forbidden by the browser
- It makes the patient list longer
> Change the file and release it.

? Match the problem with the first place to look.
New patients missing in billing == Log of odoo-connect
New ward not offered for admission == Tags of the location
Tab visible for the wrong users == requiredPrivilege in extension.json
Report counts too many visits == SQL query and voided rows
> A good first place saves hours.

? A manager asks for the names of all HIV patients in an e-mail. What do you do?
* Refuse, and offer totals through a protected report according to the rules
- Send the list at once
- Send only the first names
- Print the list and put it on the desk
> Give the information that is needed for the task, in a protected way.

? How many tablets should the drug file say for "Metformin 500 mg" so that everybody understands the entry?
* None, the entry needs name, strength with unit and form, not the pack size
- 1,000
- One box
- As many as the pharmacy has
> The pack size belongs to the billing and stock system.

@assignment Configuration package for a new clinic | 100 | 9
Mandi District Hospital opens a clinic for sickle cell disease with a weekly session, its own room, two laboratory tests that are new for the hospital, and one new medicine. Prepare the configuration package for Bahmni.

Hand in: (1) a table with the source system for each kind of data in this clinic, (2) the CSV rows for the location with tags, the appointment service and the medicine, with identifiers, (3) the design of a form with at most twelve questions and the concepts, (4) the JSON section for a dashboard with six boxes in a justified order, (5) the JSON entry for one new tab or patient list with a privilege, (6) a role table for clerk, nurse, clinician and laboratory, with application and data privileges, (7) the plan for the two new tests in OpenMRS, OpenELIS and Odoo, with the trial, (8) the definition and the SQL or the built-in type for a monthly report, and (9) a test protocol with ten cases, including two that must fail.

@rubric
- Master data and sources | 20 | Identifiers, tags, units and sources are complete, and nothing is defined twice
- Form and dashboard | 25 | Questions are necessary, concepts are correct, and the order of the boxes supports safe work
- Extensions and roles | 20 | JSON is valid, and each role has the least access with tested exceptions
- Connected systems | 20 | The tests are complete in all systems, and the trial covers order, result, dashboard and bill
- Report and test protocol | 15 | The definition is clear, voided rows are excluded, and failed cases are included

@checklist Before a Bahmni configuration goes to production
- All changes are in the repository with a version and a change log
- JSON files were checked with a validator
- The log after the restart shows no errors of Initializer
- Location tags are correct for sign-in, visits and admission
- New tests and medicines exist in all connected systems
- A trial from order to result and bill was successful
- Each role was tested with a test user, also for actions that must fail
- Service accounts have changed passwords
- New forms were exported into the repository
- Reports were compared with a hand count
- Users were informed about the change and the date

@trainer
The course works best with one Bahmni Standard test system for every four participants, because the services need a lot of memory. If this is not possible, use Bahmni Lite for modules 1 and 2, and show the laboratory and billing systems on one shared server. Give every group its own branch in the configuration repository.

Begin with a treasure hunt. Show ten screenshots of a Bahmni system, and let the groups find the file that controls each marked element. After this exercise, participants no longer fear the size of the repository. In module 2, invite a clinician and a pharmacist for the discussion about forms and medicine names.

Plan one session in which you break the exchange on purpose, for example with a test that exists in only one system, and let the participants find it with the comparison of numbers. For the assessment, load the package of each group on a clean system. Judge how many of the ten test cases work without a manual correction. Repeat that no real patient data may be used on training systems.

@glossary
- Extension point: A place on the screen where configured elements appear
- Tile: An app on the home page
- Atom feed: A list of events that other systems read
- Failed event: An event that the receiving system could not process
- odoo-connect: The service that transfers events to the billing system
- OpenELIS: The laboratory system of Bahmni Standard
- Odoo: The system for billing, purchase and stock in Bahmni Standard
- Crater: The billing program of Bahmni Lite
- Implementer Interface: The app with the form builder of Bahmni
- Display control: A box on the patient dashboard
- Application privilege: A permission that opens an app or a tab
- Service account: An account that is used by a program and not by a person
- Address hierarchy: The list of regions, districts and villages in levels
- MRSGeneric: A report type that runs an own SQL query
