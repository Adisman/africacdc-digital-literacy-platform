@course omrs-201
academy: openmrs
code: OMRS 201
level: 2
levelname: Level 2 · Implementer
title: Implementing and Configuring OpenMRS 3
difficulty: Intermediate
version: OpenMRS 3 Reference Application 3.x (checked with the documentation of release 3.8), Initializer 2.x
reviewed: December 2026
tags: O3 configuration, concepts, CIEL, Open Concept Lab, Initializer, form builder, roles, reporting, content packages
professions: ict, data_officer, clinical_officer, nurse, other
summary: Turn the needs of a facility into an OpenMRS 3 configuration with concepts, metadata, screens, forms, roles and reports.
description: This course teaches the work of an OpenMRS implementer. You learn how the backend, the frontend modules and the distribution fit together. Then you build the content of a system. You choose concepts, load metadata with Initializer, configure the O3 screens with JSON, design clinical forms with logic, define roles, and plan reports. Everything you do is kept in files, so that a change can be reviewed, repeated and undone.
audience: Implementers, health informatics officers, clinical super-users and ICT staff who configure OpenMRS for a facility, a programme or a country.
prereq: OMRS 101 or the same skills as an end user; Basic use of a text editor and of files and folders; No programming is needed, but you will read and write JSON and CSV
icon: 🛠️

@intro
OpenMRS is not a finished product that you install and use as it is. It is a platform. Somebody has to decide which data a clinic records, what the words mean, who may see what, and which reports leave the system at the end of the month. This person is the implementer.

The work sits between two worlds. Clinicians speak about patients, and developers speak about modules. An implementer understands both well enough to turn "we need to see at once who may have pre-eclampsia" into concepts, a form rule and a list. In this course you follow the implementation at Tamba District Hospital, an invented hospital with an outpatient clinic, a laboratory, a maternity ward and 60 beds. You will make decisions, write them in files, test them and explain them to users.

@outcomes
- Explain the architecture of OpenMRS 3 and the role of each part
- Find your way in the O3 ecosystem of frontend modules, content packages and distributions
- Choose, create and map concepts, and reuse the CIEL dictionary
- Load metadata with Initializer and keep it under version control
- Configure the O3 frontend with JSON files and the implementer tools
- Adapt registration, visits, queues, appointments and wards to a real workflow
- Build and publish clinical forms with skip logic, calculation and validation
- Design roles and privileges with the least access that is needed
- Plan and check reports that come from coded data

@competencies
- Translates a clinical requirement into configuration that can be tested
- Reuses standard terminology instead of inventing local terms
- Keeps every configuration change in files with a history
- Tests with realistic roles and training patients before users see a change
- Documents decisions so that another person can continue the work

@module How OpenMRS 3 fits together
Before you change anything, you need a picture of the machine. This module gives you two: the technical architecture and the ecosystem of parts.

@lesson The architecture of OpenMRS 3 | 40 | OpenMRS Architecture
obj:
- Name the four layers of an O3 system and what each one stores or does
- Follow a click from the browser to the database
- Decide in which layer a problem or a change belongs

### Backend and frontend are separate
OpenMRS 3 has two large parts. The **backend** is the OpenMRS Platform, written in Java. It consists of the core (`openmrs-core`) and of **modules** that add functions, such as REST web services, FHIR, queues, appointments and reporting. It runs in a web application server and stores data in a MariaDB or MySQL database.

The **frontend** is a **single-page application** (SPA). The browser loads it once and then asks the backend only for data. It consists of many small applications, called **frontend modules** or *ESMs*, for example patient registration, vitals or the order basket. The **app shell** loads them and puts them together.

The two parts talk through web interfaces. The frontend never touches the database. It sends requests to the **REST API** or to the **FHIR API**.

### Layers and responsibilities

| Layer | Contains | You change it when |
|---|---|---|
| Browser: app shell and frontend modules | Screens, buttons, workspaces | You want another layout, label or field |
| Gateway | Sends requests to the right service, handles HTTPS | You change the address or the certificate |
| Backend: core and modules | Rules, permissions, web services | You need another function or another version |
| Database | Patients, observations, metadata, settings | Almost never by hand |

A typical installation runs these parts as containers: gateway, frontend, backend and database.

### Data, metadata and configuration
OpenMRS distinguishes three things, and the difference decides how you work.

- **Data** is about patients: visits, encounters, observations, orders.
- **Metadata** describes the system: locations, encounter types, concepts, forms, identifier types, roles.
- **Configuration** is settings: *global properties* in the backend, and JSON files in the frontend.

An empty list on the screen is usually missing metadata. A wrong label or a missing button is usually frontend configuration. An error message with a number such as 403 is usually a permission.

::diagram layers | The layers of an O3 installation
Browser: App shell | Frontend modules | Configuration JSON
Gateway: HTTPS | Routing
Backend: REST | FHIR | Modules | Core
Database: Patient data | Metadata | Global properties
* App shell: Starts the application and loads the frontend modules when they are needed.
* Modules: Each backend module adds a function and its own web services.
* Global properties: Settings of the backend, stored as key and value.
::

::diagram sequence | What happens when a nurse saves vital signs
actors: Nurse | Frontend | Backend | Database
Nurse > Frontend: chooses Save and close
Frontend > Backend: sends an encounter with observations
Backend > Backend: checks login, privilege and valid ranges
Backend > Database: stores the encounter
Backend > Frontend: answers with the new encounter
Frontend > Nurse: shows the values in the chart
::

::steps Find the layer of a problem
1. Describe the problem in one sentence with the page and the user.
2. Ask whether it happens for one user, one location or everybody.
3. If a list is empty, look for missing metadata.
4. If a button is missing for one user only, look at the privileges.
5. If a button is missing for everybody, look at the frontend configuration.
6. If the page shows an error for every action, look at the backend log.
7. Write down the layer, the evidence and the next step.
::

::example An empty list of locations
At Tamba the location picker after the login shows no entry. The first idea is "the frontend is broken". The implementer checks the layer. All other pages work, and the administrator sees the ten locations in the backend. The picker shows only locations with the tag *Login Location*, and none of the ten has this tag. The solution is one column in a metadata file. No code was changed.
::

::exercise Which layer?
Say which layer you would look at first. (a) All users see the old logo. (b) The field "Referred by" is not in the registration form. (c) A laboratory user gets the answer 403 when she saves a result. (d) The list of visit types does not contain "Inpatient". (e) The site opens with the warning "not secure".
::answer
(a) Frontend configuration, the logo setting. (b) Frontend configuration of the registration module, and the person attribute type as metadata in the backend. (c) Backend permissions, because 403 means that the user is known but not allowed. (d) Metadata, the visit types. (e) Gateway, because the certificate is handled there.
::

::check
? Where are patients, observations and metadata stored?
* In the database, and only the backend reads and writes it
- In the browser
- In the JSON configuration file
> The frontend works with the REST and FHIR services of the backend.

? What are global properties?
* Settings of the backend, stored as key and value
- Data about patients
- The names of all frontend modules
> They control the behaviour of the core and of the modules.
::

::summary
- O3 has a browser application, a gateway, a backend and a database.
- The frontend consists of many small modules that the app shell loads.
- Data, metadata and configuration are changed in different ways.
- Find the layer first, then search for the solution.
::

::read o3-docs, openmrs-wiki, openmrs-code

@lesson The O3 ecosystem: modules, workspaces, extensions and distributions | 40 | O3 Ecosystem
obj:
- Explain frontend module, extension, slot, workspace and distribution
- Describe how a distribution is built from parts
- Find the right source for documentation, code and help

### Small applications that work together
Each **frontend module** has a name such as `@openmrs/esm-patient-registration-app`. You will see these names in the configuration. The word `esm` stands for the technical format, and `app` says that it shows something on the screen.

Three ideas make the screen flexible:

- An **extension** is a piece of the user interface, such as a table of allergies, a button or a menu entry.
- A **slot** is a place on a page that can hold extensions. The chart summary is a slot, and the tables in it are extensions.
- A **workspace** is a panel for one task, such as writing an order. Workspaces that belong together form a group.

An implementer can add, remove, reorder and configure the extensions in a slot without programming. This is how one hospital shows the growth chart on the first page and another does not.

### A distribution
Nobody installs all parts one by one. A **distribution** (distro) is a list of parts with fixed versions that were tested together: core, backend modules, frontend modules, metadata and configuration. The OpenMRS community publishes the **Reference Application**. It is a good starting point and a demonstration. A country or an organisation usually creates its own distribution on this basis.

**Content packages** bundle metadata, for example a set of locations, concepts and forms for antenatal care. A distribution can combine several packages, so that a clinical programme can be reused in another hospital.

### Why fixed versions matter
Frontend and backend must fit together. A frontend module can need a function that an older backend module does not have. If you update one part alone, a page can fail. For this reason, a distribution is updated as a whole, tested as a whole and released with a version number.

### Where to find help
- The O3 documentation explains configuration and development.
- The OpenMRS wiki has guides for implementers.
- **OpenMRS Talk** is the forum of the community. Search first, then ask with version, steps and error message.
- The code is on GitHub. The file `config-schema.ts` of a module shows every setting that it knows.

::diagram tree | What a distribution contains
Distribution
  Backend
    OpenMRS core
    Backend modules
  Frontend
    App shell
    Frontend modules
    Configuration JSON
  Content
    Content packages
    Own metadata
* Backend modules: For example REST, FHIR2, queues, appointments, Initializer.
* Frontend modules: For example registration, patient chart, laboratory.
* Content packages: Concepts, locations, forms and other metadata that can be reused.
::

::steps Describe the distribution of your facility
1. Open the system and look for the version in the footer or in the implementer tools.
2. Open the list of frontend modules in the implementer tools and note five names.
3. Open the list of backend modules and note the version of Initializer.
4. Ask where the repository of the distribution is kept.
5. Write one page with version, date of the last update and the person responsible.
::

::example One module updated alone
The ICT officer of a hospital reads about a new version of the appointments module and updates only this part of the frontend. The page now shows an error, because the backend module for appointments is two years old. The officer returns to the earlier version and plans an update of the complete distribution on a test server. It takes three weeks and gives no surprise on the day of the change.
::

::exercise Extension, slot or workspace?
Name the right word. (a) The panel in which you write a visit note. (b) The place in the chart that holds several small tables. (c) The table of conditions in this place. (d) The button that opens the order basket.
::answer
(a) Workspace. (b) Slot. (c) Extension. (d) The button is an extension too, or an icon that belongs to the workspace group. It opens a workspace. The question to ask is "Is this the place, the thing in the place, or the panel for a task?".
::

::check
? What is a distribution?
* A tested combination of core, modules, content and configuration with fixed versions
- A list of patients that is sent to the ministry
- The paper version of the system
> It is installed, tested and updated as a whole.

? How can an implementer remove a table from the patient summary?
* Change the extensions of the slot in the frontend configuration
- Delete the table from the database
- Ask every user to ignore it
> Extensions in a slot can be added, removed, ordered and configured.
::

::summary
- Extensions fill slots, and workspaces hold tasks.
- A distribution fixes the versions of all parts.
- Content packages make clinical content reusable.
- Ask the community with a precise description.
::

::read o3-docs, openmrs-code, openmrs-talk

@quiz
? A nurse saves a form and gets an error with the status 403. What does it mean?
* The user is signed in but does not have the privilege
- The server is not running
- The form does not exist
- The password is wrong
> 401 means not signed in, and 403 means signed in without permission.

? Which statements about the O3 frontend are correct?
* It consists of many small modules
* It gets its data through REST and FHIR
- It writes directly into the database
- It must be installed on each computer
> The browser loads the application from the server, and the backend handles all data.

? Match the item with its type.
A patient visit == Data
An encounter type == Metadata
A global property == Backend configuration
A JSON file for the logo == Frontend configuration
> The type decides how you change it.

? Why should you not update one frontend module alone on a production system?
* It may need a backend version that is not installed
- The browser does not allow it
- Users would lose their passwords
- The database would be deleted
> The parts of a distribution are tested together.

? Metadata in OpenMRS is normally retired, not deleted.
= true
> Old data may still refer to it, so the entry stays in the database but is not offered any more.

? The list of login locations is empty. What is the most likely reason?
* No location has the tag "Login Location"
- The printer is off
- The browser is too new
- The patient has no identifier
> The frontend filters locations by tag.

@module The dictionary: concepts and terminology
Concepts give meaning to every question and every answer. This module is about choosing them well.

@lesson Clinical concepts | 45 | Clinical Concepts
obj:
- Describe datatype, class, names, answers and sets of a concept
- Choose the right datatype for a question
- Explain why a used concept must not change its meaning

### Everything is a concept
In OpenMRS each question, each answer, each diagnosis, test and medicine refers to a **concept**. The collection of all concepts is the **concept dictionary**. An **observation** joins a patient, a concept (the question) and a value (the answer). "Weight" is a concept. The observation says that the weight of Halima was 61.5 kg on 14 March.

This model is very flexible. You can add a new question without changing the database. It is also strict. If two forms use two different concepts for the weight, the chart shows two half curves.

### Parts of a concept

| Part | Example | What it does |
|---|---|---|
| Fully specified name | Diastolic blood pressure | The unique name in one language |
| Short name and synonyms | DBP | Help to search and to save space |
| Datatype | Numeric, Coded, Text, Date, Boolean, N/A | Decides what an answer looks like |
| Class | Test, Diagnosis, Drug, Finding, Question, ConvSet, LabSet | Says what kind of thing it is |
| Units and ranges | mmHg, normal 60 to 80 | For numeric concepts only |
| Answers | Positive, Negative, Indeterminate | For coded concepts only |
| Set members | Haemoglobin, white cells, platelets | For concepts that group others |
| Mappings | SNOMED CT, LOINC, ICD-10 | Connect to standard codes |

### Choose the datatype
- A number that you want to calculate with is **Numeric**.
- A question with fixed answers is **Coded**. Each answer is a concept too.
- A yes or no question can be Coded with the answers yes and no, or **Boolean**.
- A name of a village or a comment is **Text**. Reports cannot count it well.
- A set, such as "Vital signs", has the datatype **N/A**.

The datatype cannot be changed in a reasonable way when data exists. Think first.

### Never change the meaning
Suppose the concept "Fever" was used for two years for "fever today". Now the programme needs "fever in the last 14 days". Do not rename the concept. All old answers would get a new meaning. Create or find another concept, and retire the old one if it is no longer needed.

::diagram tree | The concept behind a laboratory panel
Full blood count (LabSet, N/A)
  Haemoglobin (Test, Numeric, g/dL)
  White blood cells (Test, Numeric)
  Platelets (Test, Numeric)
Malaria rapid test (Test, Coded)
  Positive
  Negative
  Indeterminate
* Full blood count (LabSet, N/A): The set has no value of its own. The values are in the members.
* Malaria rapid test (Test, Coded): The answers are concepts too.
::

::steps Define the concepts for a new question
1. Write the question in the words of the clinician.
2. Ask what the answer will be used for: care, a report, an alert.
3. Decide the datatype and, for coded questions, the complete list of answers.
4. Search the dictionary for the concept, with synonyms and in the other languages.
5. Compare the description, the units and the answers, not only the name.
6. Reuse the concept if it fits. If not, look for it in a shared dictionary.
7. Write the concept identifier into the data dictionary of your project.
::

::example Three weights
A review at Lako finds three concepts: "Weight (kg)", "Weight" and "WEIGHT OF CHILD". The first is used in the vital signs, the second in the nutrition form and the third in the vaccination form. The growth chart reads only the first. For 412 children the curve has gaps, although their weight was measured. The team changes both forms to the first concept. The old observations are moved by a developer after a backup, with a written plan.
::

::exercise Choose datatype and class
For each question, give the datatype, and the answers if it is coded: (a) Muac in mm, (b) HIV test result, (c) date of the last menstrual period, (d) name of the community health worker, (e) danger signs present.
::answer
(a) Numeric, unit mm, with limits, class Finding or Test. (b) Coded: positive, negative, indeterminate. "Not done" should be a separate question or an answer that the programme has agreed. (c) Date. (d) Text, or better a link to a person or provider if it is used for reports. (e) Coded with several answers allowed: unable to drink, vomits everything, convulsions, lethargic or unconscious. A simple yes or no would lose the information which sign was present.
::

::check
? What does an observation contain?
* A concept as the question and a value as the answer, for one person at one time
- Only free text
- A complete visit
> An observation is one fact.

? The meaning of a question must change. What is the correct way?
* Use another concept and keep the old data as it is
- Rename the old concept
- Delete all old answers
> Renaming would change the meaning of the data that was already collected.
::

::summary
- Each question and each answer is a concept.
- Datatype, class, units, answers and mappings define it.
- One meaning needs one concept in all forms.
- Never change the meaning of a concept that has data.
::

::read openmrs-wiki, o3-docs, ocl

@lesson Terminology management with CIEL and Open Concept Lab | 40 | Terminology Management
obj:
- Explain what CIEL and Open Concept Lab provide
- Use mappings to standard terminologies
- Plan the ownership and the updates of a dictionary

### Do not start with an empty dictionary
The **CIEL** dictionary (Columbia International eHealth Laboratory) contains tens of thousands of clinical concepts with names in several languages and with mappings to standard terminologies. Many OpenMRS implementations use it, and the Reference Application loads its concepts from it. When you use a CIEL concept, you also use its identifier. Other systems with the same identifier understand your data without a translation table.

Some codes appear in almost every project: `CIEL:5089` for weight in kilograms, `CIEL:5090` for height, `CIEL:5088` for temperature, `CIEL:5085` and `CIEL:5086` for systolic and diastolic blood pressure.

### Open Concept Lab
**Open Concept Lab** (OCL) is an open platform for managing terminology. You find sources such as CIEL there, choose the concepts that you need, and put them into a **collection**. You then release a version of the collection and export it. The export can be loaded into OpenMRS, for example through Initializer. The next release contains only the changes that you made and reviewed.

### Mappings
A **mapping** connects a concept with a code in another terminology.

| Terminology | Typical use |
|---|---|
| ICD-10 and ICD-11 | Diagnoses in statistics and for mortality |
| SNOMED CT | Detailed clinical terms. Check the licence for your country |
| LOINC | Laboratory tests and measurements |
| CIEL | Exchange between OpenMRS systems |

The type of the mapping matters. **SAME-AS** means equal. **NARROWER-THAN** means that your concept is more specific than the code. If you mark a narrow term as equal, a report can count the wrong cases.

### Governance: who decides?
A dictionary needs an owner. Without one, each project adds its own terms. A small terminology group is enough: a clinician, a laboratory person, a data person and the implementer. It answers requests within a fixed time, decides on new terms, writes the reason, and publishes a release two or four times a year.

::diagram flow | A new term on its way into the system
Request from the clinic > Search in the dictionary
Search in the dictionary > Use the existing concept: found
Search in the dictionary > Search in CIEL: not found
Search in CIEL > Add to the collection: found
Search in CIEL > Create a local concept: not found
Create a local concept > Add to the collection: with mapping
Add to the collection > Release and load: tested
* Create a local concept: The last choice. Document why it is needed.
* Release and load: First on the test server, then in production.
::

::steps Add a missing term in a clean way
1. Write the request with the clinical meaning and an example.
2. Search your dictionary, with synonyms and in another language.
3. Search CIEL in Open Concept Lab and compare the description.
4. Add the concept to your collection, with its answers and set members.
5. If nothing fits, create a local concept with a clear description and at least one mapping.
6. Release a new version of the collection and note what changed.
7. Load it on the test server, check the forms and reports, then load it in production.
::

::example The same disease with two codes
Two hospitals report severe malaria. The first uses the CIEL concept with a mapping to an ICD-10 code. The second created a local concept "Malaria grave" without a mapping. In the national data warehouse, the second hospital has zero cases of severe malaria for eight months. A mapping of one line solves the problem for new data. The old records need a correction, and the ministry has to explain the wrong graph.
::

::exercise Write a terminology rule
Write four rules for the terminology group of a hospital network with six sites. Think of requests, deadlines, naming and releases.
::answer
Example: (1) A new term is requested with a form that contains the meaning, an example and the report in which it is needed. (2) The group answers within ten working days and first looks for an existing CIEL concept. (3) A local concept has names in all working languages, a description and at least one mapping, and it is owned by the group and not by a site. (4) The collection is released every quarter, is tested for one week, and is loaded at all sites within one month. In an emergency such as an outbreak, a release can be made within two days with the agreement of two members.
::

::check
? What is the main benefit of CIEL concepts?
* Other systems that use the same identifiers can understand the data
- They make the server faster
- They remove the need for training
> Shared identifiers make data comparable without a translation table.

? Your concept "Severe malaria with anaemia" is more specific than the code "Severe malaria". Which mapping type fits?
* NARROWER-THAN
- SAME-AS
- BROADER-THAN
> The concept is narrower than the code.
::

::summary
- Start with a shared dictionary such as CIEL.
- Open Concept Lab manages collections and releases.
- Mappings need the correct type.
- A small group with rules keeps the dictionary clean.
::

::read ocl, openmrs-wiki, icd11, loinc, snomed

@quiz
? Which datatype fits the question "Danger signs present", where several signs can be chosen?
* Coded, with several answers allowed
- Numeric
- Date
- N/A
> Each sign is an answer concept, so it can be counted.

? A concept set for vital signs normally has the datatype N/A.
= true
> The set groups the members. The values are stored in the members.

? You find "Hemoglobin", "Haemoglobin" and "HGB" as three concepts with the same meaning. What is the problem?
* Results are spread over three concepts, so trends and reports are incomplete
- The screen becomes slower
- The laboratory cannot print
- There is no problem
> One meaning needs one concept. Spelling variants belong to the names of this concept.

? Match the terminology with its typical use.
LOINC == Laboratory tests and measurements
ICD-10 == Statistics of diagnoses
SNOMED CT == Detailed clinical terms
CIEL == Shared dictionary of OpenMRS sites
> A concept can have mappings to all of them.

? Which steps come before you create a local concept?
* Search your own dictionary with synonyms
* Search CIEL in Open Concept Lab
- Delete a similar concept
- Ask each nurse to create one
> A local concept is the last choice, and it needs a mapping.

? What happens to old observations when you rename the concept "Fever today" to "Fever in the last 14 days"?
* They get a wrong meaning
- They are deleted
- They are recalculated
- They stay correct
> The observation points to the concept, so its meaning changes with the concept.

@module Configure metadata, screens and workflows
Now you build. You work with files and not only with clicks, because files can be reviewed, repeated and undone.

@lesson Load metadata with Initializer | 45 | OpenMRS Configuration
obj:
- Explain why metadata belongs into files under version control
- Read and write a CSV file for Initializer
- Avoid the common mistakes with identifiers and retired items

### Configuration as files
You could create 40 locations by hand in the administration pages. Then the test server has other identifiers than production, nobody knows who changed what, and the work must be done again for the next hospital. The **Initializer** module solves this. You describe the metadata in files. When OpenMRS starts, Initializer reads the files and creates or updates the entries.

The advantages are practical: the files are kept in **Git**, each change has an author and a date, all sites get the same content, and a new server is ready after one start.

### One folder for each domain
```text
configuration/
├── locations/        locations.csv
├── encountertypes/   encountertypes.csv
├── visittypes/       visittypes.csv
├── roles/            roles.csv
├── concepts/         diagnoses.csv
├── ocl/              collection.zip
├── ampathforms/      triage.json
└── globalproperties/ settings.xml
```
Initializer loads the domains in a fixed order. Concepts come before the forms that use them. A CSV file has one row for each entry and a header that Initializer understands:

```csv
Uuid,Void/Retire,Name,Description,Parent,Tag|Login Location,Tag|Visit Location
7f1c0a52-3c55-4a7e-9f51-2b8f6f0f1a01,,Tamba District Hospital,Main site,,,TRUE
0b8e4b1e-6a1d-4f5b-8a55-6d1f2b7c9a02,,Outpatient Clinic,,Tamba District Hospital,TRUE,
```

### Rules that save trouble
- **Keep the UUID.** The UUID is the identity of the entry. If you leave it empty, each server creates another one, and a form that refers to it fails on the next site.
- **Retire, do not delete.** Set `Void/Retire` to `true`. If you only remove the row, the entry stays active in the database.
- **One change, one commit**, with a message that explains the reason.
- **Read the log after the start.** Rows with errors are reported there. The start does not always fail.
- Initializer remembers a checksum for each file. An unchanged file is not loaded again.

With Docker you mount your files into the distribution folder of the backend container, and they are copied into place at each start. Do not write into the running container. The change would be lost.

::diagram flow | From a decision to production
Decision in the team > Edit the CSV file: with UUID
Edit the CSV file > Commit in Git: reason in the message
Commit in Git > Start the test server: Initializer loads
Start the test server > Read the log: errors?
Read the log > Edit the CSV file: correct the row
Read the log > Check on the screen: no errors
Check on the screen > Release to production: planned time
* Read the log: Rows that fail are listed with the reason.
* Release to production: Take a backup first.
::

::steps Add a location with Initializer
1. Open the file with the locations in a text editor or in a spreadsheet, and save it as CSV with UTF-8.
2. Copy an existing row and create a new UUID for it.
3. Fill in the name, the parent and the tags.
4. Commit the change with a message such as "Add Maternity Triage, request 41".
5. Restart the test server and open the log.
6. Search the log for the word "locations" and for errors.
7. Sign in and check that the location appears where it should, and only there.
::

::example The form that failed on one site
A form works in Tamba and fails in Wote with the message that the encounter type was not found. In Wote the encounter type exists with the same name. The person at Wote had created it by hand, so it has another UUID. The form refers to the UUID. The team adds the encounter type with a fixed UUID to the file, moves the few encounters with a script, and agrees that nobody creates metadata by hand any more.
::

::exercise Find the errors in a file
A colleague sends this file for locations. What is wrong? Header: `Name,Uuid,Tag|Login Location`. Row 1: `Laboratory,,TRUE`. Row 2: `Old Store,5c1f…,` with the comment "row can be removed, the store was closed". Row 3: `Pediatrics, 9a2b…, yes`.
::answer
Row 1 has no UUID, so each server creates another one. Row 2 must not be removed. The column `Void/Retire` is missing and should be `true` for this row, otherwise the old store stays active. Row 3 uses "yes" instead of `TRUE`, so the tag is not set, and a space before the UUID can cause trouble. A `Parent` column would also be useful to show to which hospital the locations belong.
::

::check
? Why should each row have a fixed UUID?
* Forms and configurations refer to it, so it must be the same on all servers
- It makes the file longer
- It is the password of the location
> The UUID is the identity of the entry on every site.

? You no longer need an encounter type. What do you do in the file?
* Set Void/Retire to true and keep the row
- Remove the row
- Rename it to "old"
> Removing the row does not change the entry in the database.
::

::summary
- Initializer loads metadata from files at the start of OpenMRS.
- UUIDs must be the same on all sites.
- Retire entries in the file instead of removing them.
- Read the log after each start.
::

::read o3-docs, openmrs-wiki, openmrs-code

@lesson Configure the O3 frontend | 45 | O3 Frontend Configuration
obj:
- Write a valid JSON configuration for frontend modules
- Use the implementer tools to try a change
- Explain which configuration wins when there are several sources

### A JSON file with one key for each module
The frontend reads one or more JSON files when it starts. Each key is the name of a frontend module, and its value holds the settings that you want to change. Everything that you do not write keeps its default.

```json
{
  "@openmrs/esm-login-app": {
    "logo": { "src": "/openmrs/spa/tamba.png", "alt": "Tamba District Hospital" }
  },
  "@openmrs/esm-service-queues-app": {
    "defaultInitialServiceQueue": "Outpatient Triage",
    "waitTimeThresholds": [
      { "waitTimeInMinutes": 60, "color": "orange" },
      { "waitTimeInMinutes": 120, "color": "red" }
    ]
  }
}
```

JSON is strict. Names and text are in double quotes, there is no comma after the last item, and comments are not allowed. Check the file with a JSON validator before you use it.

### Where the file lives
The file must be reachable through the web server. In the Reference Application the variable `SPA_CONFIG_URLS` lists the addresses of the files. If you change a file, users see the new setting after they reload the page. A new build is not necessary.

### Which value wins
1. A **temporary** change from the implementer tools. It is valid only in your browser.
2. The configuration files, in the order of the list. A later file overrides an earlier one.
3. The default in the module.

A useful pattern is two files. The first contains the settings for the whole country, and the second contains the few differences of one hospital.

### The implementer tools
Users with the right permission can open the **Implementer Tools** at the bottom of the screen. You see each module with its settings, the description, the default and the source of the current value. You can change a value and see the effect at once. When you are satisfied, download the overrides and copy them into the file. Then clear the local configuration. If you forget this step, your browser shows something that nobody else can see.

### Change extensions in a slot
```json
{
  "@openmrs/esm-patient-chart-app": {
    "extensionSlots": {
      "patient-chart-summary-dashboard-slot": {
        "remove": ["programs-overview-widget"]
      }
    }
  }
}
```
You can use `add`, `remove`, `order` and `configure`. The names of slots and extensions are shown in the UI editor of the implementer tools. Take them from there, because they can change between versions.

::diagram layers | The sources of a frontend setting, strongest at the top
Temporary: Implementer Tools in one browser
File 2: Settings of the hospital
File 1: Settings of the country
Default: Values in the module
* Temporary: Useful for a test. Nobody else sees it.
* Default: Used when no file contains the setting.
::

::steps Change a setting safely
1. Open the implementer tools on the test system and search for the setting.
2. Read the description and the default.
3. Change the value and look at the page.
4. Download the overrides and copy the part into your configuration file.
5. Check the file with a JSON validator.
6. Commit the file, load it on the test system, and clear the local configuration.
7. Test with a normal user, not only with the administrator.
::

::lab omrs-o3-config

::example It works on my computer
An implementer shows the new waiting time colours to the hospital manager. They look perfect. The next day the manager opens the system on her own computer and sees no colours. The implementer had changed the value in the implementer tools and had never copied it into the file. Since then the team ends each change with two questions: "Is it in the file?" and "Did I clear my local configuration?".
::

::exercise Which value is shown?
The default of a setting is `false`. The country file sets it to `true`. The hospital file does not contain it. You changed it to `false` in your implementer tools last week. What do you see, what does a nurse see, and what should you do?
::answer
You see `false`, because the temporary value in your browser is the strongest. The nurse sees `true` from the country file. The hospital file has no influence, because it does not contain the setting. Clear your local configuration so that you see the same as the nurse. If the hospital really needs `false`, write it in the hospital file.
::

::check
? A change in the implementer tools is visible for whom?
* Only for you, in this browser
- For all users at once
- For all users after a restart
> To make it permanent, copy it into a configuration file.

? What happens if a setting is missing in all files?
* The default of the module is used
- The page does not open
- The setting is deleted
> Every setting has a default, so a file contains only the differences.
::

::summary
- One JSON key for each module, and only the differences from the default.
- Later files override earlier ones, and temporary changes override all.
- Try a change in the implementer tools, then move it into the file.
- Test with a normal user.
::

::read o3-docs, openmrs-code

@lesson Adapt registration, visits, queues and wards | 45 | OpenMRS Configuration; O3 Frontend Configuration
obj:
- Translate a described workflow into settings
- Configure fields and sections of the registration form
- Define queues, priorities, appointment services and wards

### Start from the workflow, not from the setting
Go to the facility and follow ten patients. Write down each step, who does it, what is written and how long the patient waits. Then decide which steps the system should support. A good configuration makes the correct way the easiest way.

### Registration
The registration form has sections and fields. The built-in sections are `demographics`, `contact`, `relationships` and `death`. You can change their order, hide a section and add your own fields.

```json
"@openmrs/esm-patient-registration-app": {
  "sections": ["demographics", "contact", "relationships", "additional"],
  "sectionDefinitions": [
    { "id": "additional", "name": "Additional details", "fields": ["referredBy"] }
  ],
  "fieldDefinitions": [
    { "id": "referredBy", "type": "person attribute",
      "uuid": "4dd56a75-14ab-4148-8700-1f4f704dc5b0",
      "label": "Referred by", "validation": { "required": false } }
  ]
}
```
A field of the type *person attribute* needs a person attribute type in the backend. This is a typical pair: metadata in Initializer and the display in the frontend file. Each additional field costs time for every patient. Ask for each one: "Who uses this answer, and for which decision?".

### Visits and queues
- **Visit types** are metadata. Two or three are enough at the start.
- **Queues** belong to a service and a location. Priorities and statuses are concepts. In the frontend you choose the colours and the waiting time limits.
- With `showServiceQueueFields`, the form for starting a visit can add the patient to a queue in one step.

### Appointments
Define a **service** for each clinic that gives appointments, with duration, days and a maximum load. Begin with the clinics that really use appointments. An appointment book that is only half used helps nobody.

### Wards and beds
Wards are locations with a tag for admission. Beds belong to a ward and have a type. The ward application shows patient cards, and you choose what a card contains, such as the last blood pressure. Too much information on a card hides the important part.

::diagram flow | From observation to configuration
Follow ten patients > Draw the workflow
Draw the workflow > Agree on roles: who does what
Agree on roles > Metadata: locations, queues, visit types
Metadata > Frontend file: fields, colours, order
Frontend file > Test with users: real tasks
Test with users > Draw the workflow: change
Test with users > Release: accepted
* Agree on roles: Each step needs a name of a role, not only of a department.
* Test with users: Let them do a task, and do not help too early.
::

::video v-o3-visit

::steps Configure the outpatient queue of a hospital
1. Draw the path of the patient from the gate to the pharmacy.
2. Mark the points where patients wait. Each one is a possible queue.
3. Define the services, for example triage, consultation and laboratory.
4. Define the priorities with the clinicians, and write the clinical meaning of each.
5. Create the locations, services and queues as metadata.
6. Set colours and waiting time limits in the frontend file.
7. Test one morning with the real staff and training patients, and correct what they report.
::

::example Fourteen fields that nobody read
A programme asks for 14 additional fields in the registration form. The clerk needs seven minutes for each new patient, and the queue reaches the street. The implementer asks for each field who used it in the last three months. For ten fields nobody can name a use. Four remain. The registration takes three minutes again, and the quality of the four fields is much better than before.
::

::exercise Write the metadata list
Tamba wants to register patients at the gate, see urgent cases first, send patients to triage, consultation, laboratory and pharmacy, and admit patients to a maternity ward with 12 beds. List the metadata that you need, before you touch the frontend.
::answer
Locations: hospital, registration, outpatient clinic with triage and consultation, laboratory, pharmacy, maternity ward, each with the right tags for login, visit and admission. Visit types: outpatient and inpatient. Services and queues: triage, consultation, laboratory, pharmacy. Priority concepts: emergency, urgent, not urgent. Status concepts: waiting, in service, finished. Encounter types: registration, triage, consultation, admission, transfer, discharge. Beds: 12 beds with a type in the maternity ward. Roles for the clerk, nurse, clinician, laboratory, pharmacy and ward staff.
::

::check
? What do you need for a new "Referred by" field in the registration form?
* A person attribute type in the backend and a field definition in the frontend configuration
- Only a new printer
- A new table in the database
> The metadata stores the value, and the configuration displays the field.

? What is the best question to ask when a new field is requested?
* Who uses the answer, and for which decision?
- Which colour should it have?
- Can we make it required at once?
> Fields without a use cost time and lower the quality of all data.
::

::summary
- Observe the workflow before you configure.
- Many functions need two parts: metadata and frontend settings.
- Every field has a cost for each patient.
- Test with the people who will use the screen.
::

::read o3-docs, openmrs-wiki, digital-principles

@quiz
? Which file change is visible after users reload the page, without a new build?
* A change in a JSON configuration file that is served by the web server
- A change in the Java code of a module
- A change in the operating system
- A new column in the database
> The frontend reads the configuration files when it starts.

? A row was removed from the CSV file of the visit types. The visit type is still offered. Why?
* Initializer does not delete or retire entries that are missing in the file
- The server is too slow
- The browser is offline
- CSV files are never read
> Keep the row and set Void/Retire to true.

? Which of these are valid reasons to keep configuration in Git?
* Each change has an author, a date and a reason
* A wrong change can be undone
* Several sites can use the same content
- Patients can read it
- It replaces the backup of the database
> Git keeps the history of the files. The patient data still needs a backup.

? Find the error: { "waitTimeInMinutes": 60, "color": "orange", }
* There is a comma after the last item
- The number must be in quotes
- The word color is not allowed
- The brackets must be square
> JSON does not allow a comma before the closing bracket.

? The setting is true in file 1 and false in file 2, and file 2 is later in the list. Which value do users see?
* False
- True
- The default
- An error message
> Later files override earlier files.

? Match the need with the part that you change.
New location == Metadata file for Initializer
Colour of a priority == Frontend configuration file
New answer for a coded question == Concept dictionary
Limit of results per page in REST == Global property
> Knowing the place saves hours of searching.

@module Clinical forms
A form is the place where clinical quality and data quality meet. You learn to design it, to build it and to protect it with rules.

@lesson Design a clinical form | 40 | Clinical Forms
obj:
- Turn a paper form or a guideline into a form design
- Create a form with the form builder
- Explain pages, sections, questions, types and renderings

### Design on paper first
Before you open the form builder, answer five questions. Who completes the form, and when? Which decision does it support? Which report needs which answer? What is already recorded elsewhere? What happens with the paper form?

Remove duplicates. If the weight was measured at triage, the antenatal form should show it or leave it out, not ask for it again.

Write a **data dictionary**: one row for each question with the text, the type of answer, the concept, the rule for showing it and the report that uses it. This table is the contract between the clinicians and you.

### The form builder
O3 has a form builder. Users with the right permission open it from the app menu or the administration page. It has an **interactive builder**, a **schema editor** with the JSON text, a **preview** and a page for **translations**. Create the form, look at the preview, save it, and **publish** it. Only published forms appear in the patient chart.

### Structure
- A **page** groups a large topic, such as "History".
- A **section** groups questions that belong together.
- A **question** has an `id`, a `label`, a `type` and `questionOptions`.

The **type** says what is stored. `obs` stores an observation. The **rendering** says how the field looks: `number`, `text`, `textarea`, `radio`, `select`, `checkbox`, `date`, `toggle` and others.

```json
{
  "id": "muac",
  "label": "MUAC (mm)",
  "type": "obs",
  "required": true,
  "questionOptions": {
    "rendering": "number",
    "concept": "1343AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "min": "60",
    "max": "500"
  }
}
```
The identifier of the concept must exist in your dictionary. Check it there. Do not copy identifiers from an example without looking them up.

### Good questions
Use the words of the guideline. Ask one thing in each question. Put the questions in the order of the examination. Use `radio` for up to five answers and `select` for more. Give the unit in the label.

::diagram tree | The structure of an O3 form
Form: Antenatal contact
  Page: Today
    Section: Pregnancy
      Last menstrual period (date)
      Expected date of delivery (calculated)
    Section: Danger signs
      Danger signs (checkbox)
  Page: Plan
    Section: Next contact
      Return date (date)
* Expected date of delivery (calculated): The form computes it from the date above.
* Danger signs (checkbox): Several answers are possible.
::

::steps Build and publish a first form
1. Write the data dictionary with at most ten questions and check each concept.
2. Open the form builder on the test server and create a new form with name, version and encounter type.
3. Add a page, a section and the questions.
4. Look at the preview after each question.
5. Save the form, and download the JSON file into your repository.
6. Publish it and open it for a training patient.
7. Save an entry, look at the chart, and check the stored values.
::

::example From two pages to one screen
The paper form for child nutrition has 58 fields. The design meeting shows that 19 are already in the registration, 12 are calculated by hand from other fields, and 9 were for a study that ended. The new form has 18 questions, and the system calculates the rest. A nurse completes it in three minutes. The first version of the design was simply the paper form on a screen, and it would have taken eleven.
::

::exercise Data dictionary for five questions
Write the dictionary rows for a tuberculosis screening: cough for two weeks or more, fever, night sweats, weight loss, and decision to test.
::answer
Each of the four symptoms: type `obs`, rendering `radio`, answers yes and no, coded concept from the dictionary, always shown, used in the monthly report "screened" and "presumptive". Decision: type `obs`, rendering `radio`, answers "test ordered", "not needed" and "referred", shown when at least one symptom is yes, required in this case, used in the report "presumptive patients tested". The person who completes the form is the triage nurse. The laboratory order itself is written in the order basket, not in the form.
::

::check
? What does the rendering of a question decide?
* How the field looks on the screen
- Who may open the form
- Which patients exist
> The type decides what is stored, and the rendering decides how it is displayed.

? A form was saved but does not appear in the patient chart. What is the most likely reason?
* It is not published
- The patient is too young
- The screen is too small
> Only published forms are offered in the chart.
::

::summary
- Design the form with a data dictionary before you build it.
- Pages, sections and questions give the structure.
- Type means what is stored, and rendering means how it looks.
- Save the JSON file in your repository and publish after the test.
::

::read o3-docs, openmrs-wiki, smart-guidelines

@lesson Form logic, validation, translation and versions | 45 | Clinical Forms
obj:
- Write skip logic, calculations and validation rules
- Translate a form
- Change a published form without damaging old data

### Skip logic
A question can be hidden when an expression is true. The names in the expression are the `id` values of other questions, or helpers such as `age` and `sex`.

```json
"hide": { "hideWhenExpression": "sex !== 'F' || age < 12" }
```
Read it aloud: hide this question if the patient is not female or is younger than 12. Always test both sides, for example a woman of 25 and a man of 25, and a girl of 11 and one of 12.

For coded answers the expression uses the identifier of the answer concept, not its name. Names change with the language, identifiers do not.

### Calculation
```json
"questionOptions": {
  "rendering": "date",
  "calculate": { "calculateExpression": "calcEDD(lmp)" }
}
```
The form engine has helpers such as `calcBMI(height, weight)` and `calcEDD(lmp)`. A calculation must handle missing values. Show the result as read only, so that nobody overwrites it.

### Validation
Validation stops an impossible value or warns about an unusual one. Use an **error** for "cannot be true", such as a delivery date before the last menstrual period. Use a **warning** for "possible but rare", such as an age of 13 in pregnancy. Too many errors make people invent data to continue.

```json
"validators": [
  { "type": "js_expression",
    "failsWhenExpression": "myValue && isDateAfterSimple(myValue, today())",
    "message": "The date cannot be in the future" }
]
```

### Translation
Labels can be translated in the translation builder or in a separate file. Translate with a clinician who works in the language. Test the length of the text on a small screen. The concepts stay the same in all languages, so the data can be compared.

### Versions
A published form has data. Follow these rules:

1. Do not change the `id` of a question. Other rules refer to it.
2. Do not use another concept for the same question without a plan for the old data.
3. Increase the version, write what changed, and keep the old file in Git.
4. Test on a copy of the system with old and new entries.
5. Inform the users before the change, with one picture of the new screen.

::diagram flow | A rule in the form, and how to test it
Read the guideline > Write the rule in words
Write the rule in words > Write the expression
Write the expression > Test inside the limit: must show
Write the expression > Test outside the limit: must hide
Test inside the limit > Test with an empty value
Test outside the limit > Test with an empty value
Test with an empty value > Clinician accepts: both results correct
* Test with an empty value: Many errors appear only when the first question is not answered yet.
* Clinician accepts: The person who owns the guideline confirms the behaviour.
::

::steps Add a rule to a form
1. Write the rule as a sentence, and let a clinician confirm it.
2. Find the `id` of each question in the rule.
3. Write the expression in the schema editor.
4. Test with a value on each side of the limit, and exactly on the limit.
5. Test with an empty value.
6. Save a new version and commit the file.
7. Write the test cases into the documentation of the form.
::

::lab omrs-form-schema

::example The rule that hid too much
A form should ask about pregnancy for women from 12 to 49 years. The expression says `age > 12`. For months nobody notices that girls of exactly 12 are never asked. A test with the values 11, 12, 49 and 50 would have found it in one minute. The team now writes these four values into the documentation of each age rule.
::

::exercise Error or warning?
Decide and give the limit: (a) systolic blood pressure 300, (b) temperature 34.5 °C, (c) date of birth in the future, (d) weight 180 kg for an adult, (e) gestational age 45 weeks.
::answer
(a) Error above about 260 or the limit of your device, because typing errors are much more likely. (b) Warning. Hypothermia exists and is dangerous, so the value must be possible, but the user should check it. (c) Error. It cannot be true. (d) Warning. It is possible, and an error would force the user to enter a false weight. (e) Error above 44 or 45 weeks according to your guideline, usually because the date is wrong. Agree on all limits with the clinicians and write them down.
::

::check
? What should you test for the rule "show from 12 to 49 years"?
* The ages 11, 12, 49 and 50, and an empty value
- Only the age 30
- Only what the clinician says is typical
> Errors hide at the limits and with missing values.

? Why use a warning instead of an error for an unusual but possible value?
* An error could force the user to enter a false value
- Warnings are more colourful
- Errors are not possible in O3
> Real patients can have rare values, and the system must allow them.
::

::summary
- Write a rule in words first, then as an expression.
- Test at the limits and with empty values.
- Use errors for impossible values and warnings for rare values.
- Keep question ids and concepts stable when a form has data.
::

::read o3-docs, openmrs-code, smart-guidelines

@quiz
? A pregnancy question must be hidden for men. Which expression fits?
* sex !== 'F'
- sex === 'F'
- age > 5
- hide everything
> The question is hidden when the expression is true, so it must be true for everybody who is not female.

? Where should the calculated BMI come from?
* From weight and height through a calculation in the form
- From the memory of the nurse
- From a second question "Please type the BMI"
- From the laboratory
> Calculated values are safer than values that are typed twice.

? Which changes to a published form are risky?
* Another concept for the same question
* A new id for a question that is used in rules
- A corrected spelling in a label
- A longer description in the documentation
> Both break the connection with old data or with other rules.

? What is a data dictionary for a form?
* A table that lists each question with its answer type, concept, rule and use
- A list of all patients
- A translation of the user manual
- A backup of the database
> It is the agreement between clinicians and implementers.

? Only published forms are available in the patient chart.
= true
> Save keeps the form. Publish makes it available to users.

? Match the question with a good rendering.
Date of the last visit == date
Yes or no == radio
More than ten districts == select
Several danger signs == checkbox
> The rendering should make the correct answer quick and clear.

@module Access and reports
The last module protects the data and turns it into information.

@lesson Users, roles and privileges | 40 | User Administration; Roles and Permissions
obj:
- Explain user, provider, role and privilege
- Design roles with the least access that is needed
- Test access with a normal account

### Four words
- A **user** can sign in.
- A **provider** is the person who appears on encounters and orders. A clinician needs both, a user account and a provider record.
- A **privilege** is one permission, such as `Get Patients`, `Add Encounters` or `Edit Orders`.
- A **role** is a named set of privileges, for example "Triage Nurse". A role can inherit from another role.

The names of the privileges follow a pattern. `Get` means read, `Add`, `Edit` and `Delete` mean change, and `Manage` is for metadata. OpenMRS has built-in roles too. **System Developer** passes every check, so it is only for a few technical persons. The privileges of **Authenticated** apply to everybody who is signed in.

### Least privilege
Give each role only what the work needs. Start with the tasks and not with the list of privileges.

| Role | Can do | Cannot do |
|---|---|---|
| Registration clerk | Find and register patients, start visits | Read notes and results |
| Triage nurse | The above, record vital signs, manage queues | Prescribe |
| Clinician | Notes, diagnoses, orders, results | Manage users or metadata |
| Laboratory staff | Read orders, enter results | Prescribe |
| Records manager | Merge patients, void entries | Prescribe |
| System administrator | Users, roles, settings | Should not need clinical data every day |

Do not create one role for each person. Create roles for functions and give a person one or two of them.

### The screen is not the lock
The frontend hides buttons that a user may not use. This is for comfort. The real check is in the backend. If a user has the privilege to read notes, she can read them through the web service, even if no button is shown. So design the privileges first, and hide buttons second.

### The life of an account
Create accounts with a written request from the supervisor. Use a personal name, never "nurse1". Force a new password at the first sign-in, and use two-factor authentication for administrators if it is available. When somebody leaves or changes the department, retire the account on the same day. Do not delete it, because its name is on the records. Check the list of accounts every three months.

::diagram tree | Roles that build on each other
Authenticated
  Registration clerk
    Triage nurse
      Clinician
  Laboratory staff
  Records manager
System Developer
* Triage nurse: Inherits the tasks of the clerk and adds vital signs.
* System Developer: Passes every check. Only for technical persons, never for daily clinical work.
::

::steps Create and test a role
1. List the tasks of the function with the supervisor.
2. Choose the privileges for these tasks, and write down the reason for unusual ones.
3. Create the role, as metadata in a file if you use Initializer.
4. Create a test user with only this role and a provider record if needed.
5. Sign in as the test user and do each task of the list.
6. Try three tasks that must not be possible.
7. Add missing privileges one by one, and test again.
::

::example Tested as administrator
A new role for the laboratory was tested by the implementer with his own account, and everything worked. On Monday the laboratory could not save a single result. His account has the role System Developer, which passes every check, so the test proved nothing. The team now has one test user for each role and a list of ten tasks that is repeated before each release.
::

::exercise Too much or too little?
A hospital gives all nurses the role Clinician, "because the triage nurse sometimes needs to see results". What is the risk, and what do you suggest?
::answer
All nurses can now prescribe, discontinue orders and change diagnoses. An error or a shared password has a much larger effect, and the audit trail loses its meaning. Better: keep the role Triage nurse and add only the privilege to read observations and results, or create a small role "Read results" that can be given to the nurses who need it. Write the reason, test it with a test user, and review the assignment after three months.
::

::check
? Why should you not test permissions with an administrator account?
* The administrator passes every check, so a missing privilege stays hidden
- Administrators cannot sign in twice
- It is slower
> Test with an account that has only the role you want to check.

? A nurse leaves the hospital. What do you do with her account?
* Retire it on the same day
- Delete it with all her entries
- Give it to her successor
> Her name must stay on the records, but nobody should be able to sign in.
::

::summary
- Users sign in, providers appear on records, roles bundle privileges.
- Start from tasks and give the least access that is needed.
- The backend is the real lock.
- Test with a user who has only the role, and retire old accounts at once.
::

::read o3-docs, openmrs-wiki, nist-csf

@lesson Reporting and analytics | 45 | Reporting and Analytics
obj:
- Define an indicator before you build a report
- Name the ways to get reports out of OpenMRS
- Check a report against the records

### Start with the definition
"Number of malaria patients" can mean five different things. A report needs a definition with these parts: who is counted, which event, which period, which place, which date decides, and how repeated visits are handled. Write it as a sentence: "Patients of all ages with a confirmed malaria diagnosis in an outpatient visit that started in the month, counted once for each visit, by the location of the visit."

### Ways to get reports

| Way | Good for | Who builds it |
|---|---|---|
| Patient lists and dashboards in O3 | Daily work and follow-up | Implementer |
| Reporting module of the backend | Registers and monthly indicators | Implementer with SQL knowledge |
| SQL on a copy of the database | Analysis and data quality checks | Data analyst |
| Flattened tables and a business intelligence tool | Dashboards with many years of data | Data team |
| Export to the national HMIS | Aggregate numbers for DHIS2 | Implementer and HMIS team |

Do not run heavy queries on the production database during the day. Use a copy or a separate reporting server. A large query can stop the registration.

### How the data looks in tables
Observations are stored in the table `obs`, one row for each fact, with columns such as `person_id`, `concept_id`, `obs_datetime`, `value_numeric` and `value_coded`. Encounters are in `encounter`, visits in `visit`, and people in `person`. Three rules are important:

1. Always exclude voided rows: `voided = 0`.
2. Join with the concept by its identifier, not by its name.
3. Decide which date you use. `date_created` says when the row was written, and `obs_datetime` or `encounter_datetime` says when the care happened.

### Check the report
Take one facility and one week. Count the cases by hand in the records and compare. If the numbers are different, look for a pattern: late entries, open visits, two concepts for one question, or a wrong date. Only then show the report to the management.

::diagram flow | From the record to the national report
Coded data in O3 > Definition of the indicator
Definition of the indicator > Report query: on a copy
Report query > Check by hand: one week
Check by hand > Definition of the indicator: difference found
Check by hand > Monthly report: numbers agree
Monthly report > DHIS2: aggregate numbers only
* Definition of the indicator: Who, what, when, where, and how often a person counts.
* DHIS2: Receives totals, not names of patients.
::

::steps Build a report that people can trust
1. Write the definition and let the programme manager sign it.
2. List the concepts, encounter types and dates that are needed.
3. Check that the forms really collect these data as coded answers.
4. Write the query on a copy of the database, without voided rows.
5. Compare the result for one week with a manual count.
6. Explain each difference, and correct the query or the definition.
7. Publish the report with its definition, its date and its owner.
::

::lab omrs-sql-report

::example The report that was too good
The first report on hypertension control shows that 91% of the patients reach the target. The doctor does not believe it. A manual count shows that the query used only patients with a blood pressure in the last month. Patients who did not come back were missing. The new definition counts all patients who were enrolled at the start of the period. The result is 47%. This number is less pleasant and much more useful.
::

::exercise Write a definition
Write a complete definition for "pregnant women with four antenatal contacts", so that two people would build the same report.
::answer
One possible definition: "Women whose pregnancy ended (delivery, stillbirth or other end) in the reporting quarter and who had at least four antenatal encounters with the encounter type *Antenatal* during this pregnancy, on four different days, at any location of the hospital. The denominator is all women with a pregnancy that ended in the quarter and at least one antenatal encounter. The deciding date is the date of the end of the pregnancy. Voided encounters are excluded." The definition says who, what, when and where, and how repeated contacts are handled. It also shows what is not known: contacts at other facilities.
::

::check
? Which condition must almost every query on OpenMRS tables contain?
* Exclude voided rows
- Sort by the colour of the location
- Only patients with a phone number
> Voided rows are corrected or cancelled entries.

? A report by month should show when the care happened. Which date do you use?
* The encounter or observation date
- The date when the row was created
- The date of the last backup
> Late entries have a creation date after the care.
::

::summary
- Define an indicator in a complete sentence before you build it.
- Use a copy of the database for heavy queries.
- Exclude voided rows, use identifiers, and choose the right date.
- Compare with a manual count before you publish.
::

::read openmrs-wiki, o3-docs, dhis2-implement, who-rhis

@quiz
? Which role should almost nobody have on a production system?
* System Developer
- Registration clerk
- Triage nurse
- Laboratory staff
> It passes every privilege check.

? A button is hidden for a user in O3. Is the data safe from this user?
* Only if the user also lacks the privilege in the backend
- Yes, a hidden button is enough
- Yes, if the user is new
- No system can protect data
> The backend check is the real control.

? Match the privilege with its effect.
Get Patients == Read patient data
Add Encounters == Create new encounters
Manage Locations == Change metadata
Purge Patients == Delete permanently
> The first word tells you the kind of access.

? A query counts observations but includes voided rows. What is the effect?
* The number is too high, because corrected entries are counted
- The number is always zero
- The server deletes the rows
- There is no effect
> A corrected value has a voided old row and a new row.

? Which parts belong to the definition of an indicator?
* Who is counted
* The period and the deciding date
* How repeated visits are handled
- The favourite colour of the manager
- The name of the computer
> Without these parts, two people get two different numbers.

? A clinician can sign in but does not appear in the list of providers for an order. What is missing?
* The provider record that is linked to the person
- A stronger password
- A new patient
- An appointment
> The account is for the sign-in, and the provider record is for the clinical identity.

@exam
? A list in O3 is empty for all users, but the backend works. What do you check first?
* Whether the metadata for this list exists and has the right tag or status
- Whether the monitors are clean
- Whether the patients are registered twice
- Whether the database can be deleted
> Empty lists are usually missing or wrongly tagged metadata.

? A new question about smoking is needed. What is the best first step?
* Search the dictionary and CIEL for an existing concept
- Create a text field
- Change the concept "Alcohol use"
- Write the answer in the visit note
> Reuse keeps the data comparable.

? Which file belongs to the backend metadata of an antenatal programme?
* encountertypes.csv
- config for the logo
- the certificate of the web server
- the list of browser versions
> Encounter types are metadata and are loaded by Initializer.

? Your configuration works on the test server. On production the same form cannot find its encounter type. What is the most likely cause?
* The encounter type has another UUID on production
- The production server uses more memory
- The form is too long
- The nurses use another keyboard
> Entries that were created by hand get another UUID on every server.

? Which statement about the implementer tools is correct?
* A change there is temporary and only visible in the same browser
- A change there is saved for all users
- They can only be used by patients
- They replace the configuration file
> Move the change into the file and clear the local configuration.

? Which value do you use in a skip rule for a coded answer?
* The identifier of the answer concept
- The name in the current language
- The colour of the button
- The position in the list
> Names change with the language, identifiers do not.

? A nurse needs to read laboratory results but must not prescribe. What do you do?
* Give her role the privilege to read observations or results
- Give her the role Clinician
- Give her the administrator password for the afternoon
- Print all results for her
> Add the smallest access that solves the task.

? An answer that is typed as free text can be counted as reliably as a coded answer.
= false
> Spelling, language and wording make free text difficult to count.

? You want colours for waiting times over 60 and 120 minutes. Where do you set this?
* In the frontend configuration of the service queues module
- In the concept "Waiting"
- In the operating system
- In the patient record
> The setting is a list of limits and colours in the JSON file.

? Which steps belong to a safe change of a published form?
* Increase the version and describe the change
* Test with old and new entries on a test system
* Keep question ids stable
- Change the form at noon on the production system without telling anybody
- Delete the old encounters
> A form with data needs a careful change.

? What is the correct order for a new indicator?
* Definition, data check, query, manual comparison, publication
- Query, publication, definition
- Publication, manual comparison, query
- Manual comparison, publication, definition
> The definition comes first, and nothing is published before the comparison.

? Why is a distribution updated as a whole?
* Frontend and backend modules must have versions that work together
- The licence demands it
- It saves electricity
- The patients prefer it
> Mixed versions can break pages.

@assignment Configure a small clinic | 100 | 8
Tamba District Hospital opens a hypertension clinic every Tuesday and Thursday. Patients are referred from the outpatient clinic, get an appointment, are measured by a nurse, see a clinician, and return every four weeks. The manager wants to know each month how many patients are enrolled, how many came, and how many have a blood pressure below 140/90 mmHg.

Prepare a configuration package. It contains (1) a drawing of the workflow with roles, (2) a data dictionary for a follow-up form with at most twelve questions, including the concept identifiers from CIEL or a note where you would request one, (3) the CSV files for the locations, the encounter type and the visit type, with UUIDs, (4) the JSON of the form with one skip rule, one calculation and one validation, (5) a frontend configuration file with at least two settings that this clinic needs, (6) a table of roles and privileges, (7) the definitions of the three indicators, and (8) a test plan with ten test cases and the expected results. If you have a test server, add screenshots with training patients.

@rubric
- Workflow and data dictionary | 20 | The path of the patient, the roles and the use of each question are clear, and no question is asked twice
- Metadata files | 20 | The CSV files have correct headers, unique UUIDs, parents and tags, and could be loaded
- Form and frontend configuration | 25 | The JSON is valid, and the skip rule, calculation and validation are correct at the limits
- Access design | 15 | Each role has only the access that it needs, with reasons for special cases
- Indicators and tests | 20 | The definitions are complete, and the test cases cover limits, empty values and a normal user

@checklist Before you hand over a configuration
- Every change is in a file and in Git, with a reason
- All UUIDs are fixed and the same on every server
- No local concept was created without a search in CIEL
- The log of the last start shows no Initializer errors
- The JSON files were checked with a validator
- My local configuration in the implementer tools is cleared
- Each role was tested with a user who has only this role
- Each form rule was tested at the limits and with empty values
- The indicators were compared with a manual count
- The users were informed and trained before the change
- A backup exists and the way back is written down

@trainer
This course needs a test server for every two participants, or one server with separate training patients. Prepare a Git repository with a small configuration that already starts without errors. Give the participants the paper forms and registers of a real clinic without patient data, because invented examples hide the difficult questions.

A good rhythm is half theory and half work. Module 2 is the most abstract, so use the game "Which concept?": show ten short clinical sentences, and let groups find the question concept, the answer and the datatype. In module 3 let every participant break the JSON file once and repair it. This removes the fear of the first error message.

Check two habits all the time: is the change in the file, and was it tested with a normal user? For the assessment, load the CSV and JSON files of the participants on a clean server. Files that do not load without errors go back for correction. Invite a clinician for the last half day, because the participants must defend their form in front of the person who will use it.

@glossary
- App shell: The base of the O3 frontend that starts the application and loads the modules
- Frontend module: A small application that provides one part of the O3 screens
- Extension: A piece of the user interface that is shown in a slot
- Slot: A place on a page that can hold extensions
- Distribution: A tested combination of core, modules, content and configuration
- Content package: A bundle of metadata that can be reused in several distributions
- Initializer: The module that loads metadata from files when OpenMRS starts
- UUID: A unique identifier that stays the same on every server
- Global property: A setting of the backend, stored as key and value
- CIEL: A shared concept dictionary that many OpenMRS sites use
- Open Concept Lab: An open platform for managing and sharing terminology
- Mapping: The link between a concept and a code in another terminology
- Implementer tools: The panel in O3 in which you inspect and try settings
- Privilege: One permission, such as reading patients or adding encounters
