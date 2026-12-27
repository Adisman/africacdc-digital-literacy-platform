@course omrs-401
academy: openmrs
code: OMRS 401
level: 4
levelname: Level 4 · Developer
title: OpenMRS 3 Development: APIs, Modules and Frontend
difficulty: Expert
version: OpenMRS 3 with Core v11 framework, openmrs-core 2.8, REST Web Services and FHIR2 modules
reviewed: December 2026
tags: REST API, FHIR R4, backend module, Java, Spring, React, TypeScript, routes.json, extensions, workspaces, testing
professions: ict, other
summary: Read and write clinical data through REST and FHIR, build a backend module and an O3 frontend module, and contribute tested code.
description: This course teaches software developers to extend OpenMRS without breaking it. You call the REST and FHIR interfaces, understand how the backend is built from services and modules, and write a small backend module. Then you create an O3 frontend module with TypeScript and React, place it in the patient chart as an extension, open it as a workspace, make it configurable and test it. The last lesson shows how to choose a supported way of integration and how to work with the community.
audience: Software developers and technical implementers who build integrations, modules or screens for OpenMRS 3.
prereq: Programming experience in JavaScript or TypeScript, or in Java; Basic knowledge of HTTP, JSON and Git; OMRS 201 or a good understanding of concepts, encounters and metadata
icon: 💻

@intro
Every implementation reaches a point where configuration is not enough. The ministry wants results from a laboratory machine in the chart. A programme needs a list that does not exist. A phone application should register patients. At this point somebody writes code, and the quality of this code decides how safe the record is for the next ten years.

This course shows the ways that OpenMRS supports. You begin with the web interfaces, because most needs can be solved from outside without touching the core. Then you look into the backend and build a module. After that, you write a frontend module and connect it with the patient chart. The examples are small on purpose. You can type them, run them and change them. The labs give you a simulated server for the interfaces, so you can start without an installation.

@outcomes
- Use the REST API to find, read, create and correct data
- Use the FHIR API and explain how resources map to OpenMRS objects
- Handle errors, paging, authentication and permissions correctly
- Explain the service layer, voiding, and the life of a backend module
- Create a backend module with a service, a privilege and a database change
- Create an O3 frontend module with a page, an extension, a workspace and a configuration schema
- Test a module at several levels
- Choose a supported integration approach and contribute to the community

@competencies
- Designs changes that respect permissions, history and terminology
- Reads a CapabilityStatement or a resource description before writing code
- Writes code that handles missing data, slow networks and errors
- Separates configuration from code, so that other sites can use the work
- Tests and documents each change so that it can be reviewed

@module The web interfaces
REST and FHIR are the two doors of the OpenMRS backend. You learn when to use each one, and how to write safely.

@lesson Read data with the REST API | 45 | REST APIs
obj:
- Build requests for resources and searches
- Choose the right representation for a response
- Handle sessions, permissions and paging

### The address
The REST API lives under `/openmrs/ws/rest/v1`. Each type of object is a resource:

```text
GET /openmrs/ws/rest/v1/patient?q=yusuf
GET /openmrs/ws/rest/v1/patient/{uuid}
GET /openmrs/ws/rest/v1/encounter?patient={uuid}&order=desc&limit=5
GET /openmrs/ws/rest/v1/obs?patient={uuid}&concept=CIEL:5089
GET /openmrs/ws/rest/v1/concept?q=malaria
```
Objects are identified by their **UUID**, never by the number in the database. The numbers are different on each server.

### Representations
The parameter `v` decides how much you receive.

| Value | You get |
|---|---|
| `ref` | Identifier, display text and a link. The default for lists |
| `default` | The usual properties. The default for one object |
| `full` | Almost everything, with audit information |
| `custom:(…)` | Exactly the properties that you name |

Use `custom` in programs. The answer is small, and the code shows which data it needs:

```text
/encounter?patient={uuid}&v=custom:(uuid,encounterDatetime,encounterType:(display),obs:(uuid,display,value))
```

### Sessions and permissions
You can sign in with the header `Authorization: Basic …`, and the server answers with a session cookie. `GET /session` tells you whether you are signed in, who you are and which privileges you have. An integration needs an own account with a role that has only the necessary privileges. Status **401** means "I do not know you", and **403** means "I know you, but you may not do this".

### Paging
Lists are cut into pages. The usual size is 50, and the server refuses more than 100. The answer contains `links` with `next` when more data exists. Follow this link until it is missing. A program that reads only the first page works in the test with ten patients and fails silently in the hospital with ten thousand.

::diagram sequence | A program reads the last weights of a patient
actors: Program | REST API | Service layer | Database
Program > REST API: GET obs, patient and concept
REST API > Service layer: asks for observations
Service layer > Service layer: checks Get Observations
Service layer > Database: query without voided rows
Database > REST API: rows
REST API > Program: JSON with results and links
::

::steps Explore a resource before you program
1. Call `GET /session` and check that you are signed in with the integration account.
2. Search for one training patient with `GET /patient?q=…`.
3. Read the patient with `v=full` once, and look at the names of the properties.
4. Write a `custom` representation with only the properties you need.
5. Ask for a list with `limit=2`, and follow the `next` link.
6. Try a request that the account must not be able to do, and check that you get 403.
7. Save the requests in your repository as documentation.
::

::lab omrs-rest-api

::example The export with exactly fifty patients
A dashboard shows 50 patients with diabetes in every hospital. Nobody notices for two months, because the number looks normal. The developer finds the reason in one minute after a nurse asks why all hospitals are equal. The program reads only the first page. After the change it follows the `next` links, and the numbers are 212, 87 and 340. Since then, each test in the project uses more data than one page can hold.
::

::exercise Write the request
You need the last three temperature values of a patient with the date, and nothing else. The concept has the mapping `CIEL:5088`. Write the address.
::answer
One solution: `/openmrs/ws/rest/v1/obs?patient={uuid}&concept=CIEL:5088&limit=3&v=custom:(uuid,obsDatetime,value)`. Check the order of the results on your server, because the resource decides it. If the newest value is not first, sort in the program or ask for more rows. Handle three cases: no value at all, fewer than three values, and a missing permission with status 403. If the server does not accept the mapping as a concept in this search, first look up the UUID with `/conceptreferences?references=CIEL:5088` or keep the UUID in the configuration.
::

::check
? Which representation is best in a production program?
* custom, with the properties that you need
- full, because it contains everything
- ref, for a single patient with all details
> It is fast and shows exactly what the code depends on.

? What does status 403 mean?
* The user is signed in but does not have the privilege
- The address is wrong
- The server is not started
> 401 is for users who are not signed in.
::

::summary
- Resources are addressed with UUIDs under `/ws/rest/v1`.
- Use custom representations in programs.
- Follow the `next` links until there is no more page.
- Give each integration an own account with few privileges.
::

::read openmrs-rest, o3-docs, openmrs-wiki

@lesson Write data safely | 45 | REST APIs
obj:
- Create an encounter with observations
- Correct and void data through the API
- Make an integration that can be repeated without duplicates

### Create an encounter
You create an object with `POST` to the resource. An encounter can carry its observations:

```json
{
  "patient": "5f6b2c1d-…",
  "encounterType": "67a71486-…",
  "location": "44c3efb0-…",
  "encounterDatetime": "2026-12-14T09:20:00.000+0300",
  "obs": [
    { "concept": "5088AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "value": 38.8 },
    { "concept": "5089AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA", "value": 61.5 }
  ]
}
```
The server answers with **201** and the new object. Three details cause most errors. The date needs the time zone. The value of a coded observation is the UUID of the answer concept, not its name. And the unit is fixed by the concept, so convert before you send. A device that measures in Fahrenheit must not send 101.8 to a concept in Celsius.

### Update and void
`POST /encounter/{uuid}` changes the properties that you send. When an observation changes, OpenMRS voids the old one and creates a new one that points to the previous version. For this reason, the UUID of an observation changes with each correction. Do not store it as a permanent key.

`DELETE /obs/{uuid}?reason=wrong+patient` voids the observation. The data stays in the database with the user, the date and the reason. The parameter `purge=true` really deletes and is almost never right for clinical data.

### Validation errors
If the data breaks a rule, the server answers with **400** and a message. It can contain `fieldErrors` with the name of the property. Show this message to the person who maintains the integration. Do not try the same request again without a change, because it will fail again. A network error or a 5xx status is different. Here you repeat later, with a growing pause.

### No duplicates
An integration will send the same message twice one day, for example after a timeout. Prepare for it:

1. Give each message an own identifier from the source system.
2. Before you create, search whether this identifier exists.
3. Store the identifier with the encounter or the order, for example the accession number of the laboratory.
4. Keep a log with the identifier, the time and the answer.

This property is called **idempotence**: sending twice has the same result as sending once.

::diagram flow | A safe write from a laboratory system
Result from the machine > Find patient by identifier
Find patient by identifier > Manual list: not exactly one match
Find patient by identifier > Find order by accession number: one match
Find order by accession number > Already stored: result exists
Find order by accession number > Create observation: new result
Create observation > Log the answer: 201
Create observation > Retry later: network or 5xx error
Create observation > Manual list: 400, rule broken
* Manual list: A person checks. The program never guesses a patient.
* Already stored: Nothing happens. This is what makes the message repeatable.
::

::steps Build a safe write
1. Describe the message with an example, the units and the codes.
2. Map each code to a concept, and put the map into a configuration file.
3. Find the patient by an identifier. Stop if there is no result or more than one.
4. Search for an existing entry with the identifier of the message.
5. Send the request, and check the status and the body.
6. Repeat only after network errors and 5xx answers.
7. Send every rejected message to a list that a person reads each day.
8. Test with a double message, a wrong unit and an unknown patient.
::

::example Two haemoglobin values, one test
After a short network failure the laboratory interface sends a result again. The first message had reached the server, only the answer was lost. The chart now shows two haemoglobin values with the same time. The clinician believes that the test was repeated, and trusts the value more than she should. With a search for the accession number before the write, the second message would have been ignored.
::

::exercise Choose the reaction
What does your program do with these answers? (a) 201. (b) 400 with a field error for `encounterDatetime`. (c) 401. (d) 503. (e) No answer after 30 seconds.
::answer
(a) Log the UUID and finish. (b) Do not repeat. Move the message to the manual list with the error text, and check the date format or the time zone. (c) Stop all messages and inform the administrator, because the account or the password is not valid. Repeating can lock the account. (d) Wait and repeat, for example after 1, 5 and 15 minutes. (e) You do not know whether the server stored the data. Search with the identifier of the message first, and send again only if nothing is found.
::

::check
? What happens to an observation when its value is corrected?
* The old one is voided and a new one with another UUID is created
- The value is overwritten without a trace
- The encounter is deleted
> The new observation points to the previous version.

? A request timed out. What is the right next step?
* Check whether the data was stored, then repeat if it was not
- Repeat at once five times
- Ignore it
> A timeout does not tell you whether the server did the work.
::

::summary
- Create encounters with their observations in one request.
- Convert units and codes before you send.
- Treat 4xx and 5xx answers in different ways.
- Make every write repeatable with an identifier from the source.
::

::read openmrs-rest, o3-docs, openmrs-code

@lesson FHIR integration | 45 | FHIR Integration
obj:
- Read and search patients, observations and encounters with FHIR
- Explain the mapping between FHIR and OpenMRS
- Decide between REST and FHIR

### The standard door
**FHIR** (Fast Healthcare Interoperability Resources) is an HL7 standard for the exchange of health data. The FHIR2 module offers OpenMRS data as FHIR R4 under `/openmrs/ws/fhir2/R4`. A system that knows FHIR can talk to OpenMRS without knowing its tables or its REST format.

```text
GET /openmrs/ws/fhir2/R4/metadata
GET /openmrs/ws/fhir2/R4/Patient?identifier=10007K2
GET /openmrs/ws/fhir2/R4/Observation?patient={uuid}&code=5089AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA&_sort=-date&_count=5
GET /openmrs/ws/fhir2/R4/Encounter?patient={uuid}&_revinclude=Observation:encounter
```
The first request returns the **CapabilityStatement**. It lists the resources and the search parameters that this server supports. Read it before you plan. It is more reliable than any document.

### How the objects map

| FHIR resource | OpenMRS object |
|---|---|
| Patient | Patient with person, names and identifiers |
| Encounter | Encounter **and** visit. The tag shows which one it is |
| Observation | Observation. A group becomes `hasMember` |
| Condition | Condition of the problem list, and diagnoses of an encounter |
| MedicationRequest | Drug order |
| MedicationDispense | What the pharmacy gave |
| ServiceRequest | Test order |
| Location, Practitioner, AllergyIntolerance, Immunization | The matching objects |

Not every resource can be written. Drug orders can be read as `MedicationRequest`, but creating orders needs the REST API. Check the CapabilityStatement of your version.

### Differences that surprise
- A search returns a **Bundle** with `entry` and `total`. The usual page has 10 entries. Follow the link with the relation `next`.
- A missing privilege can give status 500 with an `OperationOutcome` that names the privilege, and not 403 as in REST.
- A `PUT` needs the complete resource. Properties that you leave out can be removed. Use `PATCH` for one property.
- Codes appear with several `coding` entries, for example the CIEL code, LOINC and the UUID. Choose by the `system`, not by the position.

### REST or FHIR?
Use FHIR when another system is on the other side, when the resource is supported, or when you want to use existing tools. Use REST for metadata, orders, queues, appointments and everything that is special to OpenMRS. Many projects use both.

::diagram sequence | A phone application reads the last weight
actors: App | Login | FHIR API | OpenMRS
App > Login: user name and password
Login > App: session
App > FHIR API: Observation search, patient and code
FHIR API > OpenMRS: translates and checks the privilege
OpenMRS > FHIR API: observations
FHIR API > App: Bundle with entries and next link
::

::video y-exchange

::steps Plan a FHIR integration
1. Read the CapabilityStatement and list the resources that you need.
2. Check for each one: read, search, create, update.
3. Take one real example without personal data, and compare its codes with the partner.
4. Agree on identifiers: which `system` value names the patient number?
5. Write the searches with `_count` and `_sort`, and follow the next links.
6. Test errors: unknown patient, missing privilege, wrong code.
7. Write the mapping table and let a clinician confirm it.
::

::lab omrs-fhir

::example The same number, another meaning
A research application searches the weight with the LOINC code 29463-7 and finds nothing for one hospital. The observations exist, but the concept of this hospital has no mapping to LOINC. FHIR can only show the codes that the dictionary contains. The fix is a mapping in the dictionary and not a change of the program. After that, the search works for all hospitals that use the same collection.
::

::exercise Which interface?
Choose REST or FHIR, and give the reason: (a) A national patient registry wants to receive new patients. (b) You create a new location for each new ward. (c) A dashboard shows vital signs of a patient. (d) A module places a drug order. (e) A vaccination app reads immunizations.
::answer
(a) FHIR, because Patient is well supported and the registry is another system. (b) Neither from a program, if possible: use Initializer. If it must be an interface, REST or the FHIR Location resource. (c) FHIR Observation is a good choice, and REST works too. (d) REST, because orders cannot be created through MedicationRequest in the current module. (e) FHIR Immunization, if the immunization settings are configured on the server.
::

::check
? What do you read first when you connect to an unknown FHIR server?
* The CapabilityStatement at /metadata
- All patients
- The source code of the browser
> It lists resources, interactions and search parameters.

? The search returns `total` 48 and ten entries. What do you do?
* Follow the link with the relation next until it is missing
- Use the ten entries
- Change the password
> A Bundle contains one page.
::

::summary
- FHIR offers standard resources for clinical data.
- Read the CapabilityStatement before you plan.
- Codes come from the mappings in the dictionary.
- Use REST for orders, metadata and OpenMRS functions.
::

::read openmrs-fhir2, fhir-r4, o3-docs, loinc

@quiz
? You need 4,000 observations. The server returns at most 100 per page. What is the correct method?
* Follow the next link until no link is returned
- Ask for limit=4000
- Send 40 requests at the same time without order
- Read only the first page
> The server decides the size of the page, and the link gives the next part.

? Which value do you send for a coded observation in REST?
* The UUID of the answer concept
- The word "Positive"
- The number of the answer in the list
- The colour of the answer
> Names change with the language, and numbers differ between servers.

? Which statements about FHIR in OpenMRS are correct?
* Visits and encounters both appear as Encounter resources
* The codes depend on the mappings in the dictionary
- Every resource can be created and deleted
- FHIR needs no permission
> The tag of an Encounter resource shows whether it is a visit or an encounter.

? The laboratory system reports glucose in mg/dL, and the concept uses mmol/L. What do you do?
* Convert the value before you send it
- Send it and add a note
- Change the unit of the concept
- Ignore the result
> The unit belongs to the concept. A wrong unit is a patient safety risk.

? An answer with status 503 can be repeated later without a change of the message.
= true
> It is a problem of the server and not of the content. Check for duplicates before you repeat.

? Match the status with the correct reaction.
201 == Store the identifier and continue
400 == Send the message to a person
401 == Stop and check the account
503 == Wait and repeat
> Treat errors by their cause.

@module The backend
Sometimes a new function has to live inside the server. This module explains the structure of the backend and shows how a module is built.

@lesson The backend: services, data and transactions | 45 | Backend Development
obj:
- Explain services, data access objects and domain classes
- Follow the rules for voided and retired objects
- Run a local backend for development

### From the request to the table
The backend is a Java application with Spring and Hibernate. A request passes these layers:

1. A **resource** or controller in a module receives the HTTP request.
2. It calls a **service**, such as `PatientService` or `EncounterService`. The service contains the rules and checks the privileges.
3. The service uses a **data access object** (DAO), which talks to the database through Hibernate.
4. **Domain classes**, such as `Patient`, `Encounter` and `Obs`, carry the data.

Always work with the services. A module that writes with its own SQL goes around the rules, the permissions, the history and the search index.

```java
EncounterService encounters = Context.getEncounterService();
Encounter encounter = encounters.getEncounterByUuid(uuid);
for (Obs obs : encounter.getAllObs()) {
    log.debug("concept {}", obs.getConcept().getUuid());
}
```
Do not write names, identifiers or values of patients into the log. Logs are read by more people than the record.

### Voided and retired
Clinical objects are **voided**, and metadata is **retired**. Many methods have a parameter such as `includeVoided`. The normal value is `false`. If you write a query yourself, exclude voided rows. Forgetting this is one of the most frequent errors in reports and integrations.

### Transactions
A service method runs in a transaction. Either all changes are stored, or none. If you create an encounter and an order together, do it in one service method. If the order fails, the encounter must not stay alone.

### Privileges
Service methods declare the privilege that they need:

```java
@Authorized("Manage Referrals")
Referral saveReferral(Referral referral);
```
A hidden button in the frontend does not protect data. The annotation does.

### A local backend
The fastest way is Docker: clone the reference distribution and run `docker compose up`. The REST API is then at `http://localhost/openmrs/ws/rest/v1`. The **OpenMRS SDK**, a Maven plugin, is better when you develop a backend module, because you can deploy the module again without a new image and connect a debugger.

::diagram layers | The layers of the backend
Interface: REST resources | FHIR providers | Controllers
Services: PatientService | EncounterService | OrderService | Your service
Data access: Hibernate DAO
Database: Tables | Liquibase changes
* Services: Rules, permissions and transactions live here.
* Data access: You rarely write here, except for your own tables.
::

::steps Set up a development backend
1. Install a current long-term version of Java, Maven, Git and Docker.
2. Install the SDK: `mvn org.openmrs.maven.plugins:openmrs-sdk-maven-plugin:setup-sdk`.
3. Create a server: `mvn openmrs-sdk:setup`, and choose the Reference Application 3.x.
4. Start it: `mvn openmrs-sdk:run -DserverId=<your server>`.
5. Open the REST session address and sign in.
6. Watch the log while you open a patient, and find the service that is called.
7. Write the versions of Java, core and modules into the README of your project.
::

::example The report that brought back the dead
A new report lists patients with overdue appointments. On the first day it contains 31 people who do not exist any more in the search: duplicates that were merged, and test entries that were voided. The developer had used an own SQL query and forgotten `voided = 0`. With the service method, voided rows would have been excluded. The report now uses the service, and a test creates a voided patient and checks that it does not appear.
::

::exercise Where does the rule belong?
A referral must not be saved for a patient who has died. A colleague puts the check into the React form. Is this enough? Where would you put it?
::answer
It is not enough. Other programs can call the REST API, and a second screen may forget the check. The rule belongs into the service, or into a validator that the service uses, so that every way of saving is covered. The check in the form is still useful, because the user sees the message before the request is sent. Write a test for the service with a deceased patient, and make sure that the REST API answers with a clear message and status 400.
::

::check
? Why should a module call EncounterService and not write SQL?
* The service checks rules and permissions and keeps the history
- SQL is not possible in Java
- The service is always faster
> Rules, permissions, audit data and the index depend on the service layer.

? What must a self-written query on clinical tables contain?
* A condition that excludes voided rows
- A sort by the name of the user
- A limit of one row
> Voided rows are cancelled or replaced entries.
::

::summary
- Requests go through resources, services and data access objects.
- Rules and permissions belong into services.
- Exclude voided data, and do not log patient data.
- Use Docker for a quick start and the SDK for backend modules.
::

::read o3-docs, openmrs-code, openmrs-wiki

@lesson Build a backend module | 60 | Module Development; Backend Development
obj:
- Create the structure of a module with the SDK
- Add a table, a service, a privilege and a REST resource
- Package, install and upgrade a module

### Is a module really needed?
Ask first whether an existing module already does the work, whether a form and a report are enough, or whether an external program with the REST API can do it. A backend module must be maintained for each new version of the platform. Build one only when the function needs own data or rules inside the server.

### The structure
The SDK creates a project: `mvn openmrs-sdk:create-project`. The usual parts are:

| Part | Content |
|---|---|
| `api/` | Domain classes, services, data access, tests |
| `omod/` | Web part and the packaging. The result is a file with the ending `.omod` |
| `config.xml` | Id, name, version, required platform and modules, privileges |
| `liquibase.xml` | Changes of the database |
| `moduleApplicationContext.xml` | The Spring definition of the service |

### Declare what you need
```xml
<require_version>2.6.0</require_version>
<require_modules>
  <require_module>org.openmrs.module.webservices.rest</require_module>
</require_modules>
<privilege>
  <name>Manage Referrals</name>
  <description>Allows a user to create and change referrals</description>
</privilege>
```

### Database changes with Liquibase
Each change is a **change set** with an identifier and an author. It runs once on each server. Never edit a change set that was released. Add a new one.

```xml
<changeSet id="referral-20261214-1" author="tamba">
  <preConditions onFail="MARK_RAN"><not><tableExists tableName="referral_referral"/></not></preConditions>
  <createTable tableName="referral_referral">
    <column name="referral_id" type="int" autoIncrement="true"><constraints primaryKey="true"/></column>
    <column name="patient_id" type="int"><constraints nullable="false"/></column>
    <column name="reason" type="varchar(255)"/>
    <column name="uuid" type="char(38)"><constraints nullable="false" unique="true"/></column>
    <column name="voided" type="boolean" defaultValueBoolean="false"/>
  </createTable>
</changeSet>
```
The prefix of the table is the id of the module. This avoids conflicts with other modules. A table with clinical data needs the columns for the audit too: creator, date created, changed by, date changed, voided, voided by, date voided and void reason. The class `BaseOpenmrsData` in the core provides the matching properties.

### Service and interface
Write an interface with `@Authorized`, an implementation with `@Transactional`, and tests that use the in-memory test database of the platform. Then add a REST resource, so that the frontend can use it. Follow the pattern of an existing module, because the framework expects certain names and annotations.

### Install and upgrade
Build with `mvn clean install`. Copy the `.omod` file into the modules folder of the distribution, or list it in `distro.properties`. Do not install modules by hand on production. When you raise the version, the new change sets run at the next start.

::diagram tree | The files of a small referral module
referral
  api
    Referral.java
    ReferralService.java
    ReferralServiceImpl.java
    liquibase.xml
  omod
    config.xml
    ReferralResource.java
  tests
    ReferralServiceTest.java
* ReferralService.java: The interface with the privileges.
* liquibase.xml: Runs each change once on each server.
* config.xml: Declares versions, dependencies and privileges.
::

::steps Create and install a first module
1. Run `mvn openmrs-sdk:create-project`, and choose a platform module with a clear id.
2. Build it once without changes: `mvn clean install`.
3. Add the domain class and the change set, and check the table on a local server.
4. Add the service with one method and its privilege.
5. Write a test for the normal case, a test for a missing privilege and a test for a voided entry.
6. Add the REST resource and call it with a normal user.
7. Install the module on a test server through the distribution.
8. Raise the version, add a second change set, and check that the upgrade works.
::

::example The edited change set
A developer adds a column to a change set that is already installed at three hospitals. On her computer everything works, because she starts with an empty database. At the hospitals the server does not start: Liquibase finds that the content of the change set differs from the stored checksum. The team restores the old text and adds a new change set for the column. The rule is simple: what was released is history.
::

::exercise Module, form or external program?
Decide for each need: (a) Record the result of a home visit. (b) Send a text message one day before the appointment. (c) Prevent two active malaria orders for one patient. (d) Read values from a blood pressure device on the desk. (e) Print the monthly report of the ministry.
::answer
(a) A clinical form. No code is needed. (b) An external program that reads the appointments through the API each evening, or an existing messaging module. (c) A rule inside the server, because every way of ordering must respect it. First check whether the order entry already warns about active orders for the same drug. If a stricter rule is needed, a module is justified. (d) A small program or a frontend module that receives the value and fills the form. (e) The reporting module or a report on a copy of the database. Only one of five needs is a clear case for a backend module.
::

::check
? A released change set contains an error. What do you do?
* Add a new change set that corrects it
- Edit the old change set
- Delete the table by hand on each server
> Released change sets are never changed.

? What is an .omod file?
* The packaged backend module that is installed on the server
- A backup of the database
- A frontend configuration
> It contains the code, the configuration and the database changes of the module.
::

::summary
- Check for simpler solutions before you build a module.
- `config.xml` declares versions, dependencies and privileges.
- Liquibase change sets run once and are never edited after a release.
- Install modules through the distribution.
::

::read openmrs-wiki, openmrs-code, o3-docs

@quiz
? Where must the rule "no order for a deceased patient" be implemented?
* In the service layer of the backend
- Only in the React form
- In the style sheet
- In the user manual
> All ways of saving pass through the service.

? Which file declares the privileges and the required versions of a module?
* config.xml
- index.html
- routes.json
- docker-compose.yml
> routes.json belongs to the frontend.

? A service method creates an encounter and an order. The order fails. What should happen?
* Both changes are cancelled, because they are in one transaction
- The encounter stays
- The user must delete the encounter
- The server stops
> A transaction stores all changes or none.

? Which practices protect patient data in the code?
* No patient names in the log
* Authorized annotations on service methods
- Hidden buttons in the frontend as the only control
- Passwords in the source code
> Hidden buttons are for comfort. The server is the control.

? Liquibase change sets run again at each start of the server.
= false
> Each change set runs once and is recorded with a checksum.

? Match the class with its task.
Service == Rules, permissions and transactions
DAO == Reading and writing in the database
Domain class == Carries the data of an object
REST resource == Translates between JSON and objects
> This separation makes each part testable.

@module The O3 frontend
Now you build what the user sees. You create a module, place it in the chart, and make it configurable for other sites.

@lesson Create a frontend module | 50 | O3 Frontend Development
obj:
- Generate a module and run it against a backend
- Explain routes.json, index.ts and the config schema
- Load data with the framework hooks

### Generate it
A frontend module is a package with React and TypeScript. The community provides a generator:

```sh
npm create @openmrs/o3-app@latest active-referrals -- \
  --standalone \
  --package-name "@openmrs/esm-active-referrals-app" \
  --route "/active-referrals" \
  --route-component "ActiveReferrals"
cd openmrs-esm-active-referrals-app
corepack yarn install
corepack yarn start --backend http://localhost
```
Always write the scope `@openmrs/` in the first line. A package with a similar name but without the scope belongs to somebody else. The last command starts a development server that shows the complete O3 application, with your module from your computer and everything else from the backend.

### Three important files
- **`src/routes.json`** tells the app shell what the module provides: pages, extensions, modals and workspaces.
- **`src/index.ts`** connects the names in `routes.json` with the components, and loads them only when they are needed.
- **`src/config-schema.ts`** defines the settings, with type, default and description.

```json
{
  "backendDependencies": { "webservices.rest": ">=2.24.0" },
  "pages": [ { "component": "root", "route": "active-referrals" } ],
  "extensions": []
}
```

### Load data
Use the hooks of the framework. `useOpenmrsSWR` loads data, keeps it in a cache and tells you the state:

```tsx
const rep = 'custom:(uuid,encounterDatetime,encounterType:(display))';
export function useReferrals(patientUuid: string) {
  const url = patientUuid
    ? `${restBaseUrl}/encounter?patient=${patientUuid}&order=desc&limit=5&v=${rep}`
    : null;
  const { data, error, isLoading, mutate } =
    useOpenmrsSWR<{ results: Array<Referral> }>(url);
  return { referrals: data?.data.results ?? [], error, isLoading, mutate };
}
```
A component has four states, not one: **loading**, **error**, **empty** and **data**. Show each one. A white page during a slow connection looks like a broken system.

### Text, dates and style
Write every visible text through the translation function: `t('referrals', 'Referrals')`. Use the date functions of the framework, because countries use different calendars and formats. Build the screen with the components of the Carbon design system that O3 uses. The module then looks like the rest of the application and works with a keyboard and a screen reader.

::diagram flow | How a page of your module reaches the screen
routes.json > App shell: at the start
App shell > Loads the module: user opens the address
Loads the module > React component: from index.ts
React component > Hook: asks for data
Hook > Backend: REST or FHIR
Backend > React component: loading, error, empty or data
* App shell: Knows the pages of all modules, but loads the code only when it is needed.
::

::steps Build a first page
1. Generate the module and start it against a test backend.
2. Open the address of your page and change the title.
3. Write a hook that loads encounters with a custom representation.
4. Show the four states: loading, error, empty and data.
5. Put all texts into the translation function.
6. Disconnect the network and check the error state.
7. Commit the code with a README that explains how to start it.
::

::example The empty table that was an error
A page with referrals shows "No referrals" for every patient of one hospital. In truth the request failed with status 403. The component had treated the error like an empty list. For six weeks clinicians believed that nobody had been referred. The corrected component shows an error message with the reason, and a test simulates the failing request.
::

::exercise Find four weaknesses
A component does this: it calls `fetch('/openmrs/ws/rest/v1/encounter?patient=' + id + '&v=full')`, shows a table with the text "Date" and "Type", and formats the date with `new Date(x).toLocaleDateString('en-US')`. Name four problems.
::answer
(1) It uses `fetch` with a fixed path instead of `openmrsFetch` or `useOpenmrsSWR`, so the session handling and other base paths do not work. (2) `v=full` loads much more than needed. (3) The states loading, error and empty are missing. (4) The texts are not translatable. (5) The date format is fixed to US English. (6) There is no limit or paging, so a patient with many encounters makes the page slow.
::

::check
? What is the task of routes.json?
* It tells the app shell which pages, extensions and workspaces the module offers
- It contains the network routes of the hospital
- It stores the translations
> The app shell reads it at the start, and loads the code later.

? Which four states should a component show?
* Loading, error, empty and data
- Open, closed, new and old
- Red, yellow, green and blue
> Users must be able to see the difference between "nothing" and "not possible".
::

::summary
- Generate the module with the official tool, including the scope.
- routes.json declares, index.ts connects, config-schema.ts makes it configurable.
- Load data with the framework hooks and a custom representation.
- Show loading, error, empty and data.
::

::read o3-docs, openmrs-code, openmrs-rest

@lesson Extensions, slots and configuration | 45 | O3 Frontend Development
obj:
- Show a component in the patient chart as an extension
- Limit it with privileges and display conditions
- Write a configuration schema that other sites can use

### An extension in the chart
You want a small table with the last referrals on the patient summary. Declare it in `routes.json`:

```json
"extensions": [
  {
    "name": "recent-referrals-widget",
    "component": "recentReferrals",
    "slot": "patient-chart-summary-dashboard-slot",
    "privileges": ["Get Encounters"],
    "order": 5
  }
]
```
And connect the name in `index.ts`:

```ts
const moduleName = '@openmrs/esm-active-referrals-app';
const options = { featureName: 'referrals', moduleName };

export const recentReferrals = getAsyncLifecycle(
  () => import('./recent-referrals.extension'), options);

export function startupApp() {
  defineConfigSchema(moduleName, configSchema);
}
```
The slot gives the component a **state**, here the `patientUuid`. Your component receives it as a property.

A good name says what the extension does, not where it stands. "Recent referrals" is good, "summary page box 3" is not, because an administrator can move it to another slot.

### Privileges
If the user lacks one of the listed privileges, the extension is not shown. Remember that this is only for comfort. Pages are different: the property `privileges` of a page is not enforced, so check the access inside the page. The backend remains the real lock.

### Configuration schema
Everything that can differ between two sites belongs into the configuration: identifiers of concepts and encounter types, limits, labels, switches.

```ts
export const configSchema = {
  referralEncounterTypeUuid: {
    _type: Type.UUID,
    _default: 'dd528487-82a5-4082-9c72-ed246bd49591',
    _description: 'The encounter type that counts as a referral',
  },
  numberOfReferrals: {
    _type: Type.Number,
    _default: 5,
    _description: 'How many referrals are shown on the summary',
  },
};
```
Each entry has a type, a default and a description. The implementer sees them in the implementer tools. In the component you read them with `useConfig()`. A fixed UUID in the code is the most frequent reason why a module works only at the hospital where it was written.

::diagram layers | Who decides what is shown
Module: Component | routes.json | Defaults in the schema
Distribution: Which modules and versions
Configuration file: Add, remove, order | Own values
User: Privileges | Location
* Configuration file: An administrator can move or remove your extension without your help.
::

::steps Add a widget to the patient summary
1. Write the component with the property `patientUuid` and its four states.
2. Export it in `index.ts` with `getAsyncLifecycle`.
3. Declare the extension in `routes.json` with a slot and the privileges.
4. Move every identifier into the configuration schema with a useful description.
5. Start the development server, and open the patient summary.
6. Remove the extension with a temporary configuration in the implementer tools, and add it again.
7. Test with a user who does not have the privilege.
::

::example Written for one hospital
A widget with the last viral load works in the capital and shows nothing in the other provinces. The code contains the identifier of a local concept. The provinces use the CIEL concept. The developer moves the identifier into the configuration, sets the CIEL concept as the default, and writes one line in the file of the capital. The same module now runs at 60 sites.
::

::exercise What belongs into the configuration?
A widget shows the last three blood pressure values and marks values from 140/90 in red. List the settings that you would offer, with a default.
::answer
Concept for systolic pressure (default CIEL 5085), concept for diastolic pressure (default CIEL 5086), number of values (default 3), limit systolic (default 140), limit diastolic (default 90), and perhaps the title. The colour should not be a setting, because the design system defines it. Do not offer everything. Each setting must be explained, tested and kept for years. Ask for each one whether two real sites need different values.
::

::check
? Why should UUIDs be in the configuration and not in the code?
* Other sites can have other identifiers
- UUIDs are secret
- The code would be too short
> The default can be a shared concept, and a site can change it.

? A user does not see your extension because of a missing privilege. Is the data protected?
* Only if the backend also checks the privilege
- Yes, because it is not visible
- No system can protect data
> The user could call the interface directly.
::

::summary
- Extensions are declared in routes.json and connected in index.ts.
- Slots pass state such as the patient identifier.
- Put site-specific values into a schema with type, default and description.
- Frontend checks are for comfort, and backend checks are for security.
::

::read o3-docs, openmrs-code

@lesson Workspaces and forms in your module | 45 | O3 Frontend Development; O3 Ecosystem
obj:
- Register and open a workspace
- Save data and refresh the chart
- Protect unsaved work

### A panel for a task
A widget shows data, and a **workspace** collects it. The user presses *Add* in the widget, and a panel opens beside the chart. A workspace belongs to a **window**, and a window belongs to a **group**. In the patient chart you use the existing group and add your own window:

```json
"workspaces2": [
  { "name": "referral-form-workspace", "component": "referralForm", "window": "referral-form" }
],
"workspaceWindows2": [
  { "name": "referral-form", "group": "patient-chart", "width": "narrow" }
]
```
You open it with `launchWorkspace2('referral-form-workspace', { patientUuid })`. The older functions without the number 2 were removed in version 11 of the core. If you find them in an example on the internet, the example is old.

### The component
```tsx
export default function ReferralForm({ workspaceProps, closeWorkspace }: Props) {
  const { t } = useTranslation();
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    try {
      await saveReferral(workspaceProps.patientUuid, reason);
      showSnackbar({ kind: 'success', title: t('referralSaved', 'Referral saved') });
      await closeWorkspace({ discardUnsavedChanges: true });
    } catch (error) {
      showSnackbar({ kind: 'error', title: t('saveError', 'The referral was not saved'),
        subtitle: error?.message });
      setSaving(false);
    }
  };
  return (
    <Workspace2 title={t('newReferral', 'New referral')} hasUnsavedChanges={reason.length > 0}>
      {/* fields and buttons */}
    </Workspace2>
  );
}
```
Look at three details. `hasUnsavedChanges` makes O3 ask before the text is lost. The button must be disabled while the program saves, otherwise a double click creates two referrals. The error message stays visible and the text stays in the form, so the user can try again.

### Refresh the chart
After saving, the widget must show the new entry. Call the function `mutate` of the hook, or refresh all requests with the same address. A widget that shows old data after saving makes users enter the data twice.

### Use the form engine when possible
If the task is a set of questions, build a clinical form instead of code. An implementer can change it without you. Write an own workspace when the task needs a special interaction, for example a search in an external system or a drawing.

::diagram sequence | Saving a referral from a workspace
actors: User | Workspace | Backend | Widget
User > Workspace: writes the reason and saves
Workspace > Workspace: disables the button
Workspace > Backend: POST encounter
Backend > Workspace: 201 with the new entry
Workspace > Widget: refresh the data
Workspace > User: success message, panel closes
::

::steps Add a workspace to your widget
1. Write the form component inside `Workspace2` with a title.
2. Declare the workspace and its window in `routes.json`.
3. Export the component in `index.ts`.
4. Add a button to the widget that calls `launchWorkspace2`.
5. Save through a function with `openmrsFetch`, and handle errors.
6. Refresh the widget with `mutate`.
7. Test: double click, lost network, closing with unsaved text, and use with the keyboard only.
::

::example Three referrals in two seconds
A clinician presses *Save*, nothing seems to happen, and he presses two more times. The connection is slow. The hospital that receives the patients gets three referrals. The corrected form disables the button, shows a small progress sign, and the backend accepts an identifier that the form creates when it opens. Even if the message arrives twice, only one referral is stored.
::

::exercise Test plan for a workspace
Write six tests for a referral form that a tester without programming knowledge can do.
::answer
(1) Write a reason, save, and check that the new entry appears in the table at once. (2) Click the save button three times quickly, and check that only one entry exists. (3) Switch off the network, save, and check that the message is clear and the text is still there. Switch the network on and save again. (4) Write a text and close the panel. The system must ask. (5) Leave the required field empty and save. The field must show a message. (6) Do everything with the keyboard only. (7) Sign in as a user without the privilege: the button must not appear, and the direct address must not work.
::

::check
? What does hasUnsavedChanges do?
* O3 asks the user before the panel closes and the text is lost
- It saves the text automatically
- It deletes the text
> The workspace system needs to know when work is not saved.

? The widget does not show the new entry after saving. What is missing?
* The refresh of the cached data, for example with mutate
- A restart of the server
- A new installation of the browser
> The hook keeps data in a cache until you refresh it.
::

::summary
- Workspaces are declared with a window and a group.
- Disable the button while saving, and keep the text after an error.
- Refresh the data after a successful save.
- Prefer a clinical form when questions are enough.
::

::read o3-docs, openmrs-code

@quiz
? A module shows nothing at other hospitals. What do you check first?
* Whether identifiers are written directly in the code
- Whether the logo is too large
- Whether the users have new keyboards
- Whether the README is long enough
> Site-specific identifiers belong into the configuration.

? Which component state is missing if a 403 answer looks like "No data"?
* The error state
- The loading state
- The empty state
- The data state
> Errors and empty lists must look different.

? What do you use for a panel in which the user writes data in O3 with core version 11?
* A workspace with Workspace2 and launchWorkspace2
- A pop-up window of the browser
- An alert
- A page in another tab
> The older workspace functions were removed.

? Match the file with its purpose.
routes.json == Declares pages, extensions and workspaces
index.ts == Connects names with components
config-schema.ts == Defines settings with defaults
translations/en.json == Contains the English texts
> The generator creates all four files.

? Which practices prevent double entries?
* Disable the save button while the request runs
* Send an identifier that makes the request repeatable
- Ask users to click slowly
- Hide the success message
> Combine a measure in the screen with one in the backend.

? The property "privileges" on a page definition reliably blocks users without the privilege.
= false
> It is not enforced for pages. Check the access inside the page, and rely on the backend.

@module Quality and integration
Working code is not finished code. The last module is about tests, about choosing a way that will still work in five years, and about the community.

@lesson Test, release and contribute | 45 | Module Development; O3 Frontend Development
obj:
- Choose unit, integration and end-to-end tests
- Prepare a release that others can install
- Contribute a change to the community

### Three levels of tests
- **Unit tests** check one function, for example the calculation of the next visit. They are fast, and you write many.
- **Integration tests** check a component with a simulated backend. Does the table show the error state when the request fails?
- **End-to-end tests** use a real browser and a real backend: sign in, open a patient, save, see the entry. They are slow, so you write a few for the most important tasks.

```tsx
it('shows an error when the request fails', async () => {
  mockUseOpenmrsSWR.mockReturnValue({ data: undefined, error: new Error('403'), isLoading: false });
  render(<RecentReferrals patientUuid="p1" />);
  expect(await screen.findByText(/error/i)).toBeInTheDocument();
});
```
Test what the user sees, not how the code is built. A test that looks for a text or a button survives a change of the structure.

Current O3 modules use Vitest and React Testing Library, and Playwright for the browser tests. Backend modules use JUnit with the test classes of the platform.

### Before you publish
1. All tests run automatically for each change.
2. The version follows the rule *major.minor.patch*. A change that breaks something raises the first number.
3. The README explains what the module does, the settings, the needed backend modules with versions, and how to start it.
4. The licence is clear. OpenMRS uses the Mozilla Public License 2.0 with a healthcare disclaimer.
5. No secret and no patient data is in the repository, also not in the history or in test files.

### Contribute
Work that only you maintain becomes expensive. If a function is useful for others, offer it. Talk first: describe the need on OpenMRS Talk or in a squad call. Then create a small **pull request** with a title, the reason, screenshots and tests. Expect questions. A review is help and not criticism. Small changes are accepted much faster than large ones.

::diagram flow | From an idea to a released change
Need of a hospital > Discuss on Talk: does it exist?
Discuss on Talk > Small pull request: agreed
Small pull request > Automatic tests
Automatic tests > Review: green
Automatic tests > Small pull request: red
Review > Small pull request: questions
Review > Merged and released: approved
Merged and released > Your distribution: new version
* Discuss on Talk: Often somebody has the same need or a solution.
* Your distribution: You get the function back with every update.
::

::steps Prepare a pull request
1. Create a branch with the number of the ticket.
2. Make one change only, and write or extend the tests.
3. Run the checks of the repository on your computer.
4. Read your own change line by line as if it came from a stranger.
5. Write what changed, why, and how to test it, with a picture before and after.
6. Open the pull request and answer questions within two days.
7. After the release, update the version in your distribution and test it.
::

::example The fork that grew old
A project copied the patient chart module and changed 40 files. In the first year this was fast. After two years the original had 300 improvements and 11 security corrections, and none could be taken over. The team needs four months to return. It offers 6 of the 40 changes to the community, moves 20 into the configuration, and deletes the rest, because nobody uses them.
::

::exercise Which test level?
Choose the best level: (a) The function that calculates the age in months. (b) The table shows "No referrals" when the list is empty. (c) A nurse can register a patient, start a visit and record vital signs. (d) A voided referral is not returned by the service.
::answer
(a) Unit test with several dates, also 29 February and the last day of a month. (b) Integration test of the component with a simulated answer. (c) End-to-end test, because it crosses many modules. (d) Integration test of the backend service with the test database. If (c) fails, the other tests help you to find the place.
::

::check
? Why should tests look for texts and buttons and not for internal names?
* They check what the user experiences and survive changes of the structure
- Texts never change
- It is the only possible way
> Tests that depend on internals break without a real error.

? What comes first when you want to contribute a new function?
* A discussion with the community about the need
- A pull request with 5,000 lines
- A copy of the repository under your name
> Somebody may already have a solution or a plan.
::

::summary
- Write many unit tests, some integration tests and a few end-to-end tests.
- Publish with a version, a README, a licence and no secrets.
- Contribute small changes with a clear reason.
- A fork costs more every year.
::

::read openmrs-code, openmrs-talk, github-actions, o3-docs

@lesson Supported ways to integrate | 40 | O3 Ecosystem; FHIR Integration
obj:
- Compare the ways to connect OpenMRS with another system
- Choose an approach that survives an upgrade
- Name ways that you should avoid

### The choices

| Way | Good for | Effort for upgrades |
|---|---|---|
| Configuration and forms | New questions, screens, lists | Low |
| FHIR API | Exchange with other health systems | Low |
| REST API | Functions of OpenMRS, metadata, orders | Low to medium |
| Interoperability layer such as OpenHIM | Several systems, routing, log, security | Medium, but in one place |
| Frontend module | New screens and tasks | Medium |
| Backend module | Own data and rules in the server | High |
| Direct access to the database | Reading on a copy for reports | High, and never for writing |

Choose the first line that solves the problem.

### Events or questions
There are two patterns. In the first, a program asks at intervals: "What is new since 10:00?". This is **polling**. It is simple and can be repeated. In the second, OpenMRS informs others when something happens. This is **event-based**. It is faster, but it needs a queue that keeps messages when the other side is not available. For many needs, a question every five minutes is enough.

### Agreements before code
An integration is a contract between two teams. Write down: which data, in which direction, with which identifiers and codes, how often, who is informed about an error, what happens when one side is not available, and who pays for the change when a format changes. Most failed integrations failed here and not in the code.

### Ways to avoid
- Writing into the tables of OpenMRS.
- Reading web pages and extracting the text, because each new version breaks it.
- One administrator account for all integrations.
- A copy of the core or of a community module with private changes.
- Two systems that both change the same data without a rule for conflicts.

::diagram layers | Choose the highest layer that solves the problem
1 Configuration: Forms | Lists | JSON settings
2 Interfaces: FHIR | REST
3 Middleware: OpenHIM | Message queue
4 Frontend module: Page | Extension | Workspace
5 Backend module: Service | Table | Rule
Avoid: Writing SQL | Copied core
* 1 Configuration: Changes without a developer.
* 5 Backend module: Must be tested with each new version of the platform.
::

::steps Choose the way for a new integration
1. Describe the need with one real example from the clinic.
2. Go through the layers from the top and stop at the first that works.
3. List the data, the codes and the identifiers with the other team.
4. Decide polling or events, and how a lost message is found.
5. Write the behaviour for the four errors: unknown patient, wrong code, no connection, double message.
6. Create an own account with the necessary privileges only.
7. Agree on monitoring, on contacts and on the test before each upgrade.
::

::example The laboratory that could not wait
A project plans a backend module to receive results from the laboratory system. The estimate is four months. A colleague goes through the layers and finds that the laboratory system can send FHIR messages, that the national OpenHIM is already running, and that a small mapping service of 200 lines is enough. After three weeks the first result arrives. At the next upgrade of OpenMRS nothing has to be changed, because only public interfaces are used.
::

::exercise Judge an architecture
A supplier proposes: "Our pharmacy software writes the dispensed medicines directly into the OpenMRS tables. It is fast and needs no interface." Give three reasons against it and one alternative.
::answer
(1) The rules, permissions and history of OpenMRS are bypassed, so nobody can see who entered what, and wrong data is not rejected. (2) The search index and caches do not know the new rows, so users see old data. (3) The tables can change with every upgrade, and then the software writes wrong data or fails. (4) The supplier gets a database account that can read all patients. Alternative: the software sends `MedicationDispense` resources through the FHIR API, or calls the REST API, with an own account and an identifier for each message, through the interoperability layer of the country if there is one.
::

::check
? Which way needs the least work at an upgrade?
* Configuration and the public interfaces
- Private changes in the core
- Writing into the tables
> Public interfaces are kept stable, and internal structures are not.

? What should be written before the first line of integration code?
* An agreement about data, codes, identifiers, errors and contacts
- The user manual of the server
- The logo of the project
> Unclear agreements are the main reason for failed integrations.
::

::summary
- Start with configuration, then interfaces, then modules.
- Polling is simple, and events are fast but need a queue.
- Write the agreement before the code.
- Never write into the tables of another system.
::

::read openhim, openmrs-fhir2, ohie, o3-docs

@quiz
? A new question must be asked at every antenatal visit. Which way do you choose?
* A change of the clinical form
- A new backend module
- A new frontend module
- A direct change in the table obs
> The highest layer that solves the problem is configuration.

? Which data must never be in the repository of a module?
* Passwords
* Real patient data in test files
- The licence
- The README
> Remember that the history of Git also keeps deleted files.

? Two systems both correct the phone number of patients. What must be defined?
* Which system is the owner, and what happens in a conflict
- Which system has the nicer screen
- Nothing, both can write
- The size of the table
> Without a rule, the systems overwrite each other.

? A pull request with 60 changed files and no description was not reviewed for months. What would help?
* Split it into small changes with a reason and tests
- Send it again every day
- Remove the tests
- Make it larger
> Reviewers accept what they can understand.

? Put each test into its level.
Function that adds days to a date == Unit test
Component with a simulated answer == Integration test
Browser signs in and saves vital signs == End-to-end test
> Many fast tests at the bottom, few slow tests at the top.

? A question every five minutes for new results is called polling.
= true
> It is simple, and a missed run can be repeated.

@exam
? Which request returns only the identifier and the date of the last five encounters?
* GET /encounter?patient={uuid}&order=desc&limit=5&v=custom:(uuid,encounterDatetime)
- GET /encounter?v=full
- POST /encounter/5
- DELETE /encounter?limit=5
> The custom representation names the properties.

? Your account can read patients but gets 403 for encounters. What do you ask the administrator?
* To add the privilege for reading encounters to the role of the integration
- To give you the role System Developer
- To restart the server
- To send you the password of a clinician
> Ask for the smallest access that solves the task.

? An integration received a timeout for a write. Which steps are correct?
* Search for the message identifier on the server
* Send again only if nothing was stored
- Send ten times at once
- Assume that it worked
> A timeout does not say whether the data was stored.

? Which FHIR resource represents a drug order of OpenMRS?
* MedicationRequest
- Medication
- Observation
- Appointment
> MedicationDispense describes what the pharmacy gave.

? What is wrong with a fixed encounter type UUID in a React component?
* Other sites may use another encounter type, so it belongs into the configuration
- UUIDs cannot be used in TypeScript
- It makes the screen red
- Nothing
> Offer a setting with a default and a description.

? A module adds a column for the third release. What do you do in Liquibase?
* Add a new change set
- Edit the first change set
- Ask each hospital to run SQL
- Delete the table and create it again
> Released change sets stay as they are.

? The frontend hides the button "Delete". A user without the privilege can still never delete data, whatever the backend does.
= false
> Without a check in the backend, the user can call the interface directly.

? Which file would you open to find out why an extension is not shown at all?
* routes.json, and the configuration of the slot
- The file with the logo
- The backup script
- The certificate
> Check the name, the slot, the privileges and the configuration.

? Which statements describe good error handling in a form?
* The text of the user stays in the form
* The message explains what happened
- The panel closes and the text is lost
- The error is only written into the browser console
> The user must know the state and be able to try again.

? Match the need with the way.
New question in a visit == Clinical form
Exchange with a national registry == FHIR API
Own table with rules in the server == Backend module
Panel with a search in another system == Frontend workspace
> Choose the highest layer that solves the need.

? Why does O3 prefer the hooks of the framework to plain fetch?
* They handle the base address, the session, the cache and the states
- They are shorter to write in every case
- They work without a server
- They replace the backend
> Shared functions keep all modules consistent.

? Which licence question matters when you publish a module?
* Which licence applies, and whether all used parts are compatible with it
- Whether the logo is round
- Whether the module has more than ten files
- Whether the hospital has internet
> OpenMRS uses the Mozilla Public License 2.0 with a healthcare disclaimer.

@assignment A small extension of OpenMRS 3 | 100 | 14
Build one useful extension for OpenMRS 3 and document it so that another developer can install it. Choose one of these tasks, or propose your own with the agreement of the trainer: (a) a widget on the patient summary that shows the last referrals with a workspace to add a new one, (b) a small service that reads new laboratory results from a file and writes them safely through the REST API, or (c) a program that sends new patients as FHIR resources to another FHIR server.

Hand in (1) the description of the need with an example from a clinic, (2) the reason for the chosen way, using the layers of the last lesson, (3) the code in a Git repository with README, licence and version, (4) the configuration with defaults and descriptions, and no site-specific identifiers in the code, (5) at least five automatic tests, including one error case and one double message or double click, (6) a table with the behaviour for four errors, and (7) a short video or screenshots that show the normal case and one error. Use training data only. If you do not have a server, use the simulated interfaces of the labs and describe what you could not test.

@rubric
- Need and design | 15 | The need is real, and the choice of the way is justified with the layers
- Correct use of interfaces | 25 | Representations, paging, codes, units and privileges are handled correctly
- Safety and robustness | 20 | Errors, double messages and missing data are handled, and no patient data is logged
- Configuration and reuse | 15 | Site-specific values are settings with a type, a default and a description
- Tests and documentation | 25 | Five meaningful tests run, and another developer can install the work with the README

@checklist Before you release an OpenMRS extension
- The need cannot be solved with configuration or a form
- The code uses only public interfaces and services
- Each integration has its own account with few privileges
- All site-specific identifiers are in the configuration
- Loading, error, empty and data states are visible
- Double messages do not create double entries
- Units and codes are converted and tested
- No patient data appears in logs, tests or examples
- Automatic tests run for each change
- README, licence, version and change log are complete
- The module was tested with a user who is not an administrator
- An upgrade of the platform was rehearsed with the module

@trainer
Participants come with different languages. Let Java developers and web developers work in mixed pairs, and give each pair one complete task. The first day covers the interfaces, the second the backend, the third and fourth the frontend, and the fifth the assignment. Prepare the Docker images and the package cache on a local mirror, because the downloads are large.

Use the simulated servers of the labs for the first hour. All participants can start immediately, and errors in the installation do not take the time of the course. After that, connect the development server to a local backend. The public demonstration server is shared by many people and changes often, so do not depend on it during a course, and never enter personal data there.

For code review, exchange the repositories between the pairs. Each pair writes three questions and one improvement. Look especially for fixed identifiers, missing error states and missing tests for double messages. A participant passes when another pair can install the work with the README and without help.

@glossary
- REST: A style of web interfaces with resources, addresses and the methods GET, POST and DELETE
- FHIR: The HL7 standard for the exchange of health data as resources
- Representation: The amount of detail that the REST API returns for an object
- CapabilityStatement: The description of what a FHIR server supports
- Bundle: A FHIR resource that contains a list of other resources
- Idempotence: Sending a message twice has the same result as sending it once
- Service layer: The part of the backend with the rules, permissions and transactions
- Omod: The file format of an OpenMRS backend module
- Liquibase: A tool that applies changes of the database once and in order
- Extension: A component that is shown in a slot of O3
- Workspace: A panel for a task beside the patient chart
- Config schema: The definition of the settings of a frontend module
- Pull request: A proposal to add a change to a repository, with a review
- Polling: Asking at regular intervals whether something is new
