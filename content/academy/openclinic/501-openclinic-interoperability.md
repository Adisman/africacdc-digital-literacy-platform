@course ocga-501
academy: openclinic
code: OCG 501
level: 5
levelname: Level 5 · Data and interoperability
title: OpenClinic GA Database and Interoperability
difficulty: Expert
version: Tables, interfaces and settings read in the source code of release 5.213. Check each interface in your own release before you build on it
reviewed: December 2026
tags: SQL, database, data model, data quality, import, export, HL7, FHIR, DHIS2, OpenMRS, LOINC, integration
professions: developer, itsupport, hmis, admin
summary: Read the database of OpenClinic GA, improve data quality, exchange data safely, and plan honest integrations with laboratories, DHIS2, FHIR systems and OpenMRS.
description: This course is for people who connect OpenClinic GA with other systems or build reports on its data. You learn the data model with persons, encounters, documents and items, write SQL, find and repair quality problems, and plan imports and exports. Then you study the interfaces: what is built in, what needs an integration, and what would be custom development. You send requests to a simulated FHIR interface that behaves like the release that we studied, map a laboratory result to FHIR, read an HL7 message, and design an architecture for a district.
audience: Developers, database administrators, interoperability specialists, HMIS officers with SQL experience, and technical partners.
prereq: OCG 101 and OCG 401; Basic SQL and JSON; The course on interoperability in the Advanced Digital Health Academy is a good addition
icon: 🔗

@intro
"Does OpenClinic GA support FHIR?" In a meeting this question gets a fast yes. In the project it gets a longer answer: which resource, in which direction, with which search parameters, in which release, and tested by whom? The difference between these two answers is often six months and half of the budget.

This course gives you the longer answers. We read the source code of one release of OpenClinic GA and wrote down what is really there. For every interface you see one of three words: **built in**, **integration** or **custom development**. You learn to look into the database yourself, so that you never depend on a promise. The training database uses the names of real tables with 110 invented patients. The FHIR interface in the laboratory is a simulation, and it copies the behaviour that we found, including one surprise.

@outcomes
- Explain the data model of OpenClinic GA and find data in it
- Write SQL queries for lists, indicators and checks
- Find, measure and repair data quality problems at the source
- Plan an import and an export with mapping, test and protection
- Distinguish built-in interfaces, integrations and custom development
- Describe the HL7 exchange with laboratory systems
- Use the FHIR interface, and map results to FHIR resources
- Design integrations with DHIS2 and OpenMRS

@competencies
- Never writes to a clinical database outside the application
- Proves an interface with a test before promising it
- Designs integrations that survive a failure of the network
- Protects patient data in every export

@module The data model and SQL
Where is the data, and how do you read it?

@lesson Database administration and the data model | 45 | Database Administration; Data Models
obj:
- Describe the most important tables and their identity
- Explain how clinical forms are stored
- Work with the database without endangering it

### Persons and accounts: ocadmin_dbo
- `Admin`: the person. `personid` is the key, `immatnew` the record number, `natreg` the national number, and there are names, gender and `dateofbirth`.
- `AdminPrivate`: addresses and telephone numbers with their period of validity.
- `Users`, `UserProfiles`, `UserProfilePermissions`: accounts and rights.
- `Services`: the tree of departments.

### Care: openclinic_dbo
| Area | Tables |
|---|---|
| Encounters | `OC_ENCOUNTERS`, `OC_ENCOUNTER_SERVICES` (ward, bed, responsible person with begin and end) |
| Diagnoses | `OC_DIAGNOSES`, reasons for encounter in `OC_RFE` |
| Clinical documents | `Healthrecord`, `Transactions`, `Items` |
| Laboratory | `LabAnalysis` (catalogue), `RequestedLabAnalyses` (requests and results) |
| Pharmacy | `OC_PRODUCTS`, `OC_PRODUCTSTOCKS`, `OC_BATCHES`, `OC_PRODUCTSTOCKOPERATIONS`, `OC_PRESCRIPTIONS` |
| Finance | `OC_PRESTATIONS`, `OC_DEBETS`, `OC_PATIENTINVOICES`, `OC_INSURARS` |

### The identity of an object
Many tables use two columns: the **server ID** and the **object ID**. Together they form the UID, for example `1.156`: object 156 of server 1. Two hospitals with different server IDs can bring their data together without a conflict. This is the reason why the server ID is never changed.

### Clinical forms
A form is not a table of its own. One patient has one `Healthrecord`. Each document is one row in `Transactions` with type, date, user and version. Each field of the document is one row in `Items` with a type and a value.

This pattern is called **entity, attribute, value**. The advantage: a hospital creates a new form without changing the database. The disadvantage: a document with 60 fields has 60 rows, all values are text, and queries need care.

### Rules for the work with the database
1. **Read, never write.** The application knows rules that the database does not know: versions, counters, stock levels. A quick `UPDATE` can damage them. Correct in the application.
2. Work on a **copy**.
3. Use a personal account that can only read.
4. Export only the columns that you need.
5. Save your queries with date, purpose and definition.

::diagram flow | How a clinical document is stored
Admin > Healthrecord: one per person
Healthrecord > Transactions: one per document
Transactions > Items: one per field
Admin > OC_ENCOUNTERS: one per contact
OC_ENCOUNTERS > OC_DIAGNOSES
OC_ENCOUNTERS > OC_ENCOUNTER_SERVICES: ward and bed
OC_ENCOUNTERS > OC_DEBETS: services to pay
* Items: Every value is text. The type tells what it means.
* OC_ENCOUNTERS: The UID contains the server ID and the object ID.
::

::steps Find where a value is stored
1. Register an invented patient on a test system, with an unusual value, for example a weight of 61.37 kg.
2. Write down the time.
3. Look in `Transactions` for the newest rows of this time.
4. Take the transaction ID, and list its rows in `Items`.
5. Find the row with 61.37, and write down the type.
6. Repeat it with a second patient to be sure.
7. Write the result into your data dictionary: name on the screen, table, type, unit.
::

::example The fast correction
A nurse entered 40 births for the wrong month. A technician helps with one line of SQL: `UPDATE … SET … WHERE …`. The report is right. Three weeks later the hospital sees that the documents have no trace of the change, the synchronisation with the regional server sends the old data again, and one of the 40 rows was a birth from another month. The correction takes two days. In the application, 40 corrections would have taken 50 minutes.
::

::exercise Which tables?
In which tables do you find: (a) all beds in which Samuel was during his stay, (b) the arm circumference that a nurse entered in a nutrition form, (c) who prescribed a medicine, (d) which department the user Omar works in?
::answer
(a) `OC_ENCOUNTERS` for the stay and `OC_ENCOUNTER_SERVICES` with one row for each ward and bed, with begin and end. (b) `Transactions` for the document and `Items` for the field. You need the type of the item, which you find with the method in the steps. (c) `OC_PRESCRIPTIONS`, with the person or user ID, and then `Admin` or `Users` for the name. (d) In `ocadmin_dbo`: `Users` and the table that connects users with services. The name of the department is in `Services`, and its translation can be a label.
::

::check
? What does the UID 1.156 mean?
* Object 156 on server 1
- Version 1 of patient 156
- 1.156 kg
> Server ID and object ID form the identity.

? Where do you correct wrong clinical data?
* In the application
- With UPDATE in the database
- In the exported file
> The application keeps versions, counters and rules.
::

::summary
- Persons are in ocadmin_dbo, and care is in openclinic_dbo.
- The UID consists of server ID and object ID.
- Forms are stored as transactions with items: one row per field.
- Read on a copy, with a personal account, and never write.
::

::read ocga-code, mariadb, mysql

@lesson SQL and data relationships | 55 | SQL; Data Relationships
obj:
- Write queries with filters, joins and groups
- Find missing relations with a left join
- Calculate typical hospital indicators

### The relations
```
Admin.personid        ←  OC_ENCOUNTERS.OC_ENCOUNTER_PATIENTUID
OC_ENCOUNTERS.…_UID   ←  OC_DIAGNOSES.OC_DIAGNOSIS_ENCOUNTERUID
Services.serviceid    ←  OC_ENCOUNTERS.OC_ENCOUNTER_SERVICEUID
LabAnalysis.labcode   ←  RequestedLabAnalyses.analysiscode
```

The training database is a simplified copy: some tables have fewer columns than in the real system, and the ward is directly in the encounter. The way of thinking is the same.

### Filter and count
Admissions per outcome:

```sql
SELECT OC_ENCOUNTER_OUTCOME, COUNT(*) AS n
FROM OC_ENCOUNTERS
WHERE OC_ENCOUNTER_TYPE = 'admission'
GROUP BY OC_ENCOUNTER_OUTCOME
ORDER BY n DESC;
```

The empty outcome is `NULL`. It means "not known", often because the patient is still in the hospital. `NULL` is not equal to anything, so write `IS NULL`, never `= NULL`.

### Join
The five most frequent diagnoses of admitted patients:

```sql
SELECT d.OC_DIAGNOSIS_CODE, d.OC_DIAGNOSIS_LABEL, COUNT(*) AS n
FROM OC_DIAGNOSES d
JOIN OC_ENCOUNTERS e ON e.OC_ENCOUNTER_UID = d.OC_DIAGNOSIS_ENCOUNTERUID
WHERE e.OC_ENCOUNTER_TYPE = 'admission'
GROUP BY d.OC_DIAGNOSIS_CODE, d.OC_DIAGNOSIS_LABEL
ORDER BY n DESC
LIMIT 5;
```

A diagnosis is counted once per encounter. If one encounter has two diagnoses, it appears in both rows. The sum can therefore be larger than the number of admissions.

### What is missing?
Encounters **without** a diagnosis need a `LEFT JOIN`:

```sql
SELECT e.OC_ENCOUNTER_UID, e.OC_ENCOUNTER_BEGINDATE
FROM OC_ENCOUNTERS e
LEFT JOIN OC_DIAGNOSES d ON d.OC_DIAGNOSIS_ENCOUNTERUID = e.OC_ENCOUNTER_UID
WHERE d.OC_DIAGNOSIS_OBJECTID IS NULL;
```

`LEFT JOIN` keeps every encounter. Where no diagnosis exists, its columns are `NULL`. This is the most useful pattern for quality checks.

### Length of stay
In MySQL and MariaDB you write `DATEDIFF(end, begin)`. The laboratory in this course uses SQLite, where it is `julianday(end) - julianday(begin)`:

```sql
SELECT s.name, COUNT(*) AS admissions,
       ROUND(AVG(julianday(e.OC_ENCOUNTER_ENDDATE) - julianday(e.OC_ENCOUNTER_BEGINDATE)), 1) AS days
FROM OC_ENCOUNTERS e
JOIN Services s ON s.serviceid = e.OC_ENCOUNTER_SERVICEUID
WHERE e.OC_ENCOUNTER_TYPE = 'admission' AND e.OC_ENCOUNTER_ENDDATE IS NOT NULL
GROUP BY s.name;
```

Decide what one day means. A patient who comes at 20:00 and leaves at 08:00 has a stay of 12 hours, 1 night and, for many hospitals, 1 day. A patient who comes and leaves on the same day has 0 in this query. Write your rule under the table.

### Read a query aloud
Before you trust a query, read it aloud in normal words: "For each ward, the number of finished admissions and the average number of nights." If the sentence is not the question of the manager, the query is wrong, even if it runs.

::diagram layers | The order in which a query is processed
1. FROM and JOIN: Which tables, connected by which key
2. WHERE: Which rows stay
3. GROUP BY: Which rows belong together
4. HAVING: Which groups stay
5. SELECT: Which columns and calculations
6. ORDER BY and LIMIT: In which order, and how many
* 2. WHERE: Filter rows before they are grouped.
* 4. HAVING: Filter groups, for example more than one record.
::

::steps Build a query
1. Write the question as one sentence with a definition.
2. List the tables, and draw the keys on paper.
3. Begin with one table and `LIMIT 10`.
4. Add one join, and look at the number of rows. Did it grow unexpectedly?
5. Add the filter, then the group, then the calculation.
6. Check three rows by hand in the application.
7. Compare the total with an independent number.
8. Save the query with the question, the definition, the date and your name.
::

::lab ocga-sql

::example The mortality that doubled
A new analyst reports a hospital mortality of 24%. The month before it was 12%. The director is shocked. The query had a join to the diagnoses, and each person who died had about two diagnoses. So every death was counted twice, but patients who recovered often had only one diagnosis. `COUNT(DISTINCT e.OC_ENCOUNTER_UID)` gives the right number. The simple check in step 4 would have shown it: the number of rows had grown after the join.
::

::exercise Read the query
What does this query answer, and what is wrong with the interpretation "26% of our patients have diabetes"?

```sql
SELECT COUNT(DISTINCT e.OC_ENCOUNTER_PATIENTUID) * 100.0 /
       (SELECT COUNT(*) FROM Admin)
FROM OC_DIAGNOSES d
JOIN OC_ENCOUNTERS e ON e.OC_ENCOUNTER_UID = d.OC_DIAGNOSIS_ENCOUNTERUID
WHERE d.OC_DIAGNOSIS_CODE LIKE 'E11%';
```
::answer
It answers: which percentage of all registered persons had at least one encounter with a coded type 2 diabetes? It does not say how many of our patients **have** diabetes. Persons without a visit are in the denominator, for example relatives, staff or people who were registered once. Patients whose diabetes was not coded are missing in the numerator, and other types (E10, E14) are not included. A better denominator would be persons with at least one encounter in the period. Write the definition under the number.
::

::check
? Which join shows encounters without a diagnosis?
* LEFT JOIN with a check for IS NULL
- JOIN
- No join is needed
> A normal join removes exactly the rows that you are looking for.

? How do you search for empty end dates?
* WHERE OC_ENCOUNTER_ENDDATE IS NULL
- WHERE OC_ENCOUNTER_ENDDATE = NULL
- WHERE OC_ENCOUNTER_ENDDATE = 'empty'
> NULL is not equal to anything.
::

::summary
- Know the keys before you write a join.
- LEFT JOIN with IS NULL finds what is missing.
- Look at the number of rows after every join, and use DISTINCT with thought.
- A query needs a sentence, a definition and a check by hand.
::

::read mariadb, mysql, ocga-code

@quiz
? Where are the fields of a clinical form stored?
* One row per field in the table Items
- One column per field in the table Admin
- In the browser
- In the invoice
> The pattern is called entity, attribute, value.

? Which SQL condition finds encounters that are still open?
* OC_ENCOUNTER_ENDDATE IS NULL
- OC_ENCOUNTER_ENDDATE = 0
- OC_ENCOUNTER_ENDDATE LIKE 'open'
- OC_ENCOUNTER_ENDDATE = NULL
> NULL means "not known".

? The number of rows doubles after a join. What does it mean?
* One row of the first table has several partners in the second one
- The database is faster
- The hospital has twice as many patients
- The query is finished
> Count DISTINCT encounters, or group before you join.

? Why does a UID contain a server ID?
* Data of several hospitals can be brought together without a conflict
- It makes the number longer
- It is the port of the server
- It shows the price
> Object 156 exists on many servers, but 1.156 only once.

? A quick UPDATE in the database is the best way to correct clinical data.
= false
> Versions, counters and synchronisation are handled by the application.

? Match the question with the part of the query.
Only admissions == WHERE
One line per ward == GROUP BY
Only wards with more than 20 admissions == HAVING
The largest number first == ORDER BY
> WHERE filters rows, and HAVING filters groups.

@module Data quality and exchange
Can you trust the data, and how does it move safely?

@lesson Data quality | 40 | Data Quality
obj:
- Measure quality with clear dimensions
- Write checks as queries with an expected result
- Repair the reason and not only the symptom

### Five questions
| Dimension | Question | Example in OpenClinic GA |
|---|---|---|
| Complete | Is something missing? | Encounter without a diagnosis |
| Correct | Is it possible? | Weight 610 kg, birth in the year 2062 |
| Consistent | Do two places say the same? | Outcome "died", and a visit three weeks later |
| Unique | Is it there once? | Two records of one person |
| Timely | Is it there in time? | Admission entered four days later |

### Checks as queries
A check has a name, a query, a limit and an owner. For example: "Open admissions longer than 60 days, expected 0, head nurse of the ward."

```sql
SELECT OC_ENCOUNTER_UID, OC_ENCOUNTER_SERVICEUID, OC_ENCOUNTER_BEGINDATE
FROM OC_ENCOUNTERS
WHERE OC_ENCOUNTER_TYPE = 'admission'
  AND OC_ENCOUNTER_ENDDATE IS NULL
  AND OC_ENCOUNTER_BEGINDATE < '2026-10-01';
```

OpenClinic GA itself contains quality checks. In the DHIS2 mapping file of one country we found checks such as *visits closed without an outcome*, *missing data in the delivery form* and *deliveries recorded for men*. The idea is excellent: the same tool that produces the report also shows the errors, before the report leaves the hospital.

### Possible duplicates
```sql
SELECT lastname, firstname, dateofbirth, COUNT(*) AS n
FROM Admin
GROUP BY lastname, firstname, dateofbirth
HAVING COUNT(*) > 1;
```

This finds only exact copies. *Mwangi* and *Muangi* stay hidden. Compare also the telephone number, the first letters and similar dates. The decision is made by a person with both records on the screen, and the merge is done in the application.

### Repair the reason
A list of 200 errors is not a success. Ask five times why: Why is the diagnosis missing? The clinician does not close the visit. Why? The list is hidden. Why? The default page is the calendar. Change the default page, and the error disappears for ever.

Give the people their own result: "Medical ward: 96% complete, last month 88%." Praise works better than a list of names at the wall.

::diagram cycle | The quality cycle
Define a check with an owner
Run the query
Show the result to the owner
Find the reason
Change the workflow
Measure again
* Define a check with an owner: Name, query, limit, person.
* Change the workflow: A field, a page, a rule, a training.
::

::steps Build a quality dashboard
1. Choose five checks that matter for care or for the report.
2. Write each one as a query on the copy, and test it with known errors.
3. Set a limit and an owner for each check.
4. Run the checks every night, and save the number with the date.
5. Send each ward only its own list, with record numbers and without diagnoses.
6. Talk about the largest number once per month, and look for the reason.
7. Change one thing in the workflow.
8. Remove a check that has been at zero for a year, and add a new one.
::

::example The 1 January
A check of the dates of birth at Sefa shows: 38% of all adults were born on 1 January. The reason is simple. Many people know only the year, and the form demands a complete date. The date is not wrong, but it is not exact. The hospital introduces a mark "only the year is known", and the reports use age groups. Nobody has to invent a birthday any more, and a birthday greeting on 1 January is no longer sent to 11,000 people.
::

::exercise Write three checks
Write a name, a condition and an owner for: a laboratory request that nobody answered, a stock that is wrong, and an insurance that will cause trouble.
::answer
(1) "Request older than 24 hours without a result": result date is empty and the request date is older than one day. Owner: head of the laboratory. Every morning. (2) "Negative stock or expired batch with a quantity": level below 0, or expiry date before today and level above 0. Owner: pharmacist. Every week. (3) "Invoice for an insurance without a member number, or with an insurance that ended before the encounter". Owner: head of the cash desk. Every day, while the patient is still in the house.
::

::check
? Which dimension is hurt when a dead patient has a new visit?
* Consistent
- Timely
- Unique
> Two places in the system contradict each other.

? A check finds 200 missing diagnoses every month. What is the best next step?
* Find the reason in the workflow, and change it
- Enter 200 diagnoses yourself
- Remove the check
> Otherwise you will find 200 again next month.
::

::summary
- Complete, correct, consistent, unique and timely are the five questions.
- A check has a name, a query, a limit and an owner.
- Duplicates are proposed by a query and decided by a person.
- Repair the workflow, and show people their progress.
::

::read who-dqa, who-rhis, ocga-code

@lesson Data import and export | 45 | Data Import and Export
obj:
- Plan an import with mapping, test and control
- Export data with the smallest set of personal data
- Use the export functions that exist

### Import
Imports happen at the beginning (old patient lists, products, prices) and later (results, staff lists). The way is always the same:

1. **Understand** the source: columns, codes, empty values, date format, character set.
2. **Clean** it at the source or in a copy, never "during" the import.
3. **Map** each column to a field: name, type, unit, code table, rule for empty values.
4. **Test** with 20 rows that contain all difficult cases.
5. **Load** everything on the test system, and count.
6. **Compare** 50 random records by hand.
7. **Load** in production at a quiet time, after a backup.
8. **Keep** the source file, the mapping and the protocol.

For products, prices or staff, a file with a clear structure and the import pages of the system or a tool of the developer can be used. For **patients**, count duplicates before the import. An old list with 30,000 names brings about 2,000 doubles into the new system, if nobody looks.

Never import clinical data by writing directly into the tables. Ask the project for the supported way, or enter the most important data by hand: allergies, chronic diseases, current medicines. For many hospitals this is the better way, because a clinician looks at the data again.

### Export
| Purpose | Way | Personal data |
|---|---|---|
| Report for the ministry | Statistics, DHIS2 export | No, only numbers |
| Resistance surveillance | Export for WHONET | Follow the national rules |
| Insurance | Invoices and lists | Only the agreed columns |
| Research | Query on the copy | After ethics approval, without names |
| Move to another system | Dump or prepared export | Everything, strictly protected |

### Minimum
Before every export ask: which **columns**, which **rows**, for **how long**, for **whom**? Replace the date of birth by the age, the village by the district, and the record number by a random number. Three harmless facts together, for example age 97, village and rare disease, can identify a person.

A file is encrypted before it leaves the server. The password goes another way than the file. Write each export into a register: date, content, receiver, purpose, date of deletion.

::diagram flow | A safe export
Request with a purpose > Is it allowed?
Is it allowed? > Refused: no legal basis
Is it allowed? > Smallest set of columns: yes
Smallest set of columns > Names replaced by random numbers
Names replaced by random numbers > Second person checks
Second person checks > Encrypted file
Encrypted file > Receiver
Encrypted file > Register of exports
Register of exports > Deleted on the agreed date
* Is it allowed?: Law, contract, ethics approval.
* Second person checks: Opens the file and searches for names in comments.
::

::steps Import a product list
1. Get the list from the pharmacist as a file, with a signature under the version.
2. Look at the columns: name, strength, form, unit, package, price. Are strength and unit in separate columns?
3. Search doubles by generic name and strength.
4. Write the mapping: column, field, example, rule for empty values.
5. Test with 20 products: tablet, syrup, injection, decimal price, name with an accent.
6. Load the full list on the test system. Compare the count and the sum of all prices.
7. Let the pharmacist check 30 products on the screen.
8. Load it in production after a backup, and file mapping and protocol.
::

::example The price with a comma
The price list from the finance office contains `1.250,50`. The import program reads the point as a decimal sign and stops at the comma: 1.25. For one morning, all expensive services cost less than the cheap ones. The sum of all prices would have shown it: 4.1 million in the file, and 38,000 in the system. Comparing one sum takes ten seconds.
::

::exercise The smallest export
A university asks: "For a study about malaria in children, please send us all your data of the year." What do you answer, and which columns could be enough?
::answer
Ask for the ethics approval, the permission of the management, the exact question, and a data agreement with the date of deletion. Then offer the smallest set: random number per patient, age in months, sex, month of the visit, district (not village), malaria test done and result, diagnosis code, admission yes or no, length of stay, outcome. No names, record numbers, telephone numbers, exact dates of birth or free text, because comments often contain names. If only numbers are needed for the question, send a table with counts, and suppress groups with fewer than five children.
::

::check
? What is the best protection against an import with wrong numbers?
* Compare counts and sums between file and system
- Import at noon
- Trust the program
> Ten seconds that find a wrong decimal sign.

? Which data can identify a person without a name?
* Age 97, village and a rare disease together
- The number of beds
- The month of the report
> Combinations identify people.
::

::summary
- Every import has a mapping, a test with difficult rows, counts and a protocol.
- Clinical data is not written directly into the tables.
- An export contains the smallest set, is checked by a second person, encrypted and registered.
- Combinations of harmless facts can identify a person.
::

::read ocga-code, digital-principles, ocga-project

@quiz
? Match the check with the dimension.
Encounter without a diagnosis == Complete
Weight of 610 kg == Correct
Two records of one person == Unique
Admission entered four days later == Timely
> Each dimension needs its own query.

? A quality check needs a name, a query, a limit and …
* an owner
- a colour
- a password
- a price
> A list without a person does nothing.

? You import 3,000 products. Which steps find a wrong decimal sign?
* Compare the sum of all prices between file and system
* Let the pharmacist check 30 products on the screen
- Look at the size of the file
- Import the file twice
> A comparison of sums takes ten seconds.

? A partner wants an export "with everything, to be safe". What is your answer?
* The smallest set of columns and rows that fits the purpose, with a legal basis
- Everything, on a USB disk
- Only the names
- No answer
> Data that was not exported cannot be lost.

? The query for duplicates shows two records with the same name and date of birth. What happens next?
* A person compares both records, and merges them in the application if there is a proof
- The program deletes the older one
- Both are deleted
- Nothing, names are never the same
> A wrong merge mixes two medical histories.

? The names were removed from an export. So it can be sent by e-mail without protection.
= false
> Age, village and a rare disease can identify a person. Encrypt the file, and send the password another way.

@module The connections
What is built in, what needs an integration, and what somebody would have to develop.

@lesson Integration architecture and API capabilities | 55 | Integration Architecture; API Capabilities
obj:
- Classify an interface as built in, integration or custom development
- Describe the interfaces that exist in the code of OpenClinic GA
- Test an interface before you promise it

### Three words
- **Built in**: the function is part of the release. You configure and test it.
- **Integration**: the pieces exist, but something between them is necessary: a mapping, a middleware, a script, an agreement.
- **Custom development**: somebody must write and maintain a program.

Use these words in every proposal. A sentence such as "OpenClinic GA has FHIR" without them is a trap for both sides.

### What we found in release 5.213

| Interface | Status | Details |
|---|---|---|
| FHIR R4 at `/fhir/*`, resource **Patient** | Built in | Read, search, create, update |
| FHIR **ImagingStudy** | Built in | Read, search |
| FHIR **ServiceRequest** for laboratory orders | Partly | Reading one order works. Search returns an empty list, create and update do nothing |
| FHIR Observation, Condition, Encounter, MedicationRequest | Not found | Custom development |
| `/api/getPatient`, imaging worklist | Built in | Small services for special tasks |
| Pages under `/api` for invoices and pharmacy operations | Built in | Lists and transfer, XML |
| HL7 v2.5.1 for the laboratory | Built in | Orders out, results in |
| DHIS2 export with mapping files | Built in, needs mapping | Configured per country |
| WHONET export, SMS, mobile money, DICOM/PACS | Built in, depends on configuration | Check in your release |
| Exchange with OpenMRS or an OpenHIE architecture | Integration | Needs middleware |

Newer releases can contain more. Look at the versions history, and test.

### The FHIR interface
- **Address**: `https://YOUR-SERVER/openclinic/fhir`
- **Sign-in**: HTTP Basic with the number or alias of an OpenClinic user who has the right `mpi.api.select`. Create an own account for each connected system.
- **Errors**: `[E-KHIN.01]` missing or invalid sign-in, `[E-KHIN.02]` user not allowed, `[E-KHIN.03]` user has no API right.
- **Danger**: the configuration value `enableFHIRAuthentication` with `0` opens the interface **without any sign-in**. It must be 1. Check it.
- **Limit**: a search returns about 100 patients, unless the configuration says otherwise.

A patient needs at least one identifier with `use` = `secondary`, the number of the health facility, together with a name. If this identifier is already known, the server answers with 422 and the ID of the existing patient.

### Architecture
Connecting every system with every other one creates a net that nobody can repair: with 6 systems, up to 15 connections. A middle layer, for example OpenHIM, receives all messages, checks the sign-in, writes a log, translates and passes them on. For two systems, a small script can be enough. From the third system on, think about a middle layer.

Four questions for every connection:

1. Who **owns** the data? Only one system may change it.
2. What happens when the network is **down**? Queue, repeat, alarm.
3. How do both sides recognise the same **patient, test, place**?
4. Who sees an **error**, and who repairs it on Sunday?

::diagram flow | A middle layer in the district
OpenClinic GA > Middle layer: patients by FHIR
OpenClinic GA > Laboratory system: orders by HL7
Laboratory system > OpenClinic GA: results by HL7
Middle layer > Patient index of the district
Middle layer > Log and alarm
OpenClinic GA > DHIS2: monthly numbers
* Middle layer: Signs in, translates, repeats and writes a log.
* DHIS2: Receives numbers and no names.
::

::video y-exchange

::steps Test an interface before you promise it
1. Write the need in one sentence: which data, which direction, how often.
2. Look for the interface in the release that the hospital **uses**.
3. Read the capability statement of the FHIR server, or the documentation.
4. Send one request with invented data on a test system.
5. Try three bad cases: wrong sign-in, missing field, same record twice.
6. Compare the result in the database and on the screen.
7. Write the status: built in, integration or custom development, with the proof.
8. Ask the project about the plans for this interface before you build your own.
::

::lab ocga-fhir-api

::example The filter that did nothing
A developer searches for women with the family name Mwangi: `/Patient?family=mwangi&gender=female`. He gets the list, and prints invitations for a screening. The third envelope goes to Mr Ibrahim Mwangi. In the release that the hospital uses, the filter for male works, and the filter for female is ignored. You see this in the source code, or in ten seconds with a test. The developer now checks the gender in his own program too, and reports the finding to the project. Trust an interface as you trust a new colleague: friendly, and with a check in the first weeks.
::

::exercise Classify
Classify each wish for a hospital with release 5.213: (a) the district index gets all new patients every day, (b) a tablet application reads the last blood results through FHIR, (c) an analyser sends results automatically, (d) the insurance company can look up whether a patient is admitted.
::answer
(a) Integration: Patient is built in, but the index needs a process that finds new patients, a middle layer or script, and an agreement about identifiers. (b) Custom development: we found no Observation resource. Alternatives: read from a copy of the database through a small own service, or ask the project. (c) Built in with configuration: HL7 with the codes of the analyser, plus a middleware of the producer for most devices. (d) Custom development, and first a legal question: may the insurance company know it? Perhaps a paper confirmation is enough.
::

::check
? What does "integration" mean in this course?
* The pieces exist, but a mapping, middleware or agreement is needed between them
- Everything works after one click
- Somebody must write a new hospital system
> It needs time, money and an owner.

? Which value of enableFHIRAuthentication is safe?
* 1
- 0
- It has no meaning
> With 0, the interface is open without a sign-in.
::

::summary
- Say for every interface: built in, integration or custom development.
- In release 5.213, FHIR covers Patient and ImagingStudy, and laboratory orders only for reading.
- Each connected system has an own account with the smallest right.
- Plan ownership, failures, identity and alarms for every connection.
::

::read ocga-code, fhir-r4, openhim, ohie-arch

@lesson HL7 and laboratory integration | 45 | HL7; Laboratory Integration
obj:
- Read an HL7 v2 message
- Describe the way of an order and a result
- Solve typical problems between analyser and system

### Why HL7 version 2?
Most laboratory systems and middlewares speak HL7 v2, a text format from the 1980s. It is not beautiful, but it works in thousands of laboratories. A message has **segments** (lines), and each segment has **fields** separated by `|`. Parts of a field are separated by `^`.

A shortened result message with invented data:

```
MSH|^~\&|LIS|SEFA|OC|SEFA|20261215091500||ORU^R01^ORU_R01|77012|P|2.5.1
PID|1||7731^^^SEFA^PI||YUSUF^HALIMA||19920614|F
OBR|1|1.90455|L-3311|718-7^Haemoglobin^LN|||20261215084000
OBX|1|NM|718-7^Haemoglobin^LN||6.4|g/dL|12.0-15.0|LL|||F
```

| Segment | Meaning |
|---|---|
| `MSH` | Header: sender, receiver, time, type `ORU^R01`, number, version |
| `PID` | Patient: number, name, date of birth, sex |
| `OBR` | The request to which the result belongs |
| `OBX` | One result: type, code, value, unit, normal range, flag (`LL` = very low), status (`F` = final) |

### The way in OpenClinic GA
In release 5.213, OpenClinic GA uses HL7 version 2.5.1:

1. The clinician requests a test. The sample gets a number.
2. OpenClinic GA sends an **order** (`OML^O33`) to the laboratory system or the middleware. It waits in a table until it is confirmed: *created, sent, acknowledged* or *error*.
3. The analyser measures. The middleware sends a **result** (`ORU^R01`).
4. OpenClinic GA confirms the message with an `ACK` and stores it: *received, message, processed*.
5. The value appears in the laboratory module, and still needs the validation of a person.

The configuration defines the address and port of the receiver, the code system (for example LOINC), whether unknown codes are accepted, and after how many days old messages are deleted.

### Codes are the bridge
The analyser says `HGB`, OpenClinic GA says `HB`, and LOINC says `718-7`. The mapping must be complete and **signed by the laboratory**. Check the **unit** too: `6.4 g/dL` and `64 g/L` are the same, `6.4 g/L` would be deadly.

### Typical problems

| Problem | Reason | Solution |
|---|---|---|
| No results since the morning | Middleware or port is down | Connection test, queue table, restart |
| Result without a patient | Wrong or unread bar code | List of unmatched results, manual decision |
| Value 10 times too high | Unit | Mapping of units, test sample |
| Result comes twice | No confirmation (`ACK`) was received | Check by message number |
| New test is missing | Code not in the mapping | Procedure for new tests |

An automatic connection is faster, but the second validation stays. A wrong tube is measured perfectly by a machine.

::diagram sequence | One blood sample between two systems
actors: OpenClinic GA | Middleware | Analyser
OpenClinic GA > Middleware: order OML^O33
Middleware > OpenClinic GA: ACK
Analyser > Middleware: asks for the test of the bar code
Middleware > Analyser: haemoglobin
Analyser > Middleware: 6.4 g/dL
Middleware > OpenClinic GA: result ORU^R01
OpenClinic GA > Middleware: ACK
* Middleware: Translates between the language of the analyser and HL7.
* OpenClinic GA: The result waits for the validation of a person.
::

::steps Bring an analyser into service
1. Get the interface description of the producer: protocol, port, codes, units.
2. Decide whether a middleware is needed. Often the producer offers one.
3. Make the mapping table: analyser code, OpenClinic code, LOINC, unit, factor. Let the laboratory sign it.
4. Connect in the laboratory network, with a firewall rule only for these two addresses.
5. Send 20 samples with known values. Compare paper and screen.
6. Test the bad cases: unknown bar code, cable out for ten minutes, same message twice.
7. Work for one week with both ways: automatic and by hand.
8. Decide who looks at the list of unmatched results every morning.
::

::example The clock of the analyser
Every evening from 23:00 to midnight, results are missing. They appear the next day under the wrong date. The clock of the analyser is one hour ahead. The order from 23:10 gets a result from "tomorrow 00:10", and the system looks for it in the wrong day. The repair takes one minute: all devices get the time from the same time server. Finding it took nine days. Since then "What time is it on each device?" is the first question.
::

::exercise Read the message
Look at the message in this lesson. Who is the patient? Which value was measured, is it dangerous, and is it final? Which two fields help to find the original request? What would you check if the unit were `g/L`?
::answer
Halima Yusuf, born 14 June 1992, female, number 7731 of the hospital SEFA. Haemoglobin 6.4 g/dL. The normal range is 12.0 to 15.0 and the flag is `LL`, so it is critically low, and somebody must call the ward. The status `F` means final. The request is found by the fields of `OBR`: number of the order `1.90455` and number of the laboratory `L-3311`. With the unit g/L, 6.4 would not be compatible with life. So it is an error of the unit or of the mapping: stop the automatic transfer of this test, measure a control sample, correct the mapping, and look for earlier wrong results.
::

::check
? Which segment contains the measured value?
* OBX
- MSH
- PID
> Observation segment: one line per result.

? Is a second validation still necessary with an automatic analyser?
* Yes, a machine does not know whether the tube belongs to the patient
- No, machines never make errors
- Only on Sundays
> The value can be correct and belong to another person.
::

::summary
- HL7 v2 messages consist of segments and fields.
- OpenClinic GA sends orders and receives results with HL7 2.5.1, with confirmations in both directions.
- Codes and units are mapped and signed by the laboratory.
- Unmatched results need a daily look and an owner.
::

::read hl7v2, loinc, openelis, ocga-code

@lesson FHIR and DHIS2 integration | 55 | FHIR Integration; DHIS2 Integration Architecture
obj:
- Map data of OpenClinic GA to FHIR resources
- Plan the monthly export to DHIS2
- Check and explain differences between the systems

### From tables to resources
FHIR describes health data as **resources** in JSON. A possible mapping:

| OpenClinic GA | FHIR resource | Important elements |
|---|---|---|
| `Admin` | Patient | identifier, name, gender, birthDate |
| `OC_ENCOUNTERS` | Encounter | status, class (outpatient or inpatient), period, subject |
| `OC_DIAGNOSES` | Condition | code with ICD-10, subject, encounter |
| `RequestedLabAnalyses` with a result | Observation | code with LOINC, valueQuantity, effectiveDateTime |
| `OC_PRESCRIPTIONS` | MedicationRequest | medication with ATC, dosage, subject |

Only the first line is built in. The others are your own work, if a project needs them. A small service that reads from the copy of the database and creates resources is better than a change of the program, because it survives the next upgrade.

An example for a laboratory result:

```json
{
  "resourceType": "Observation",
  "status": "final",
  "code": { "coding": [ { "system": "http://loinc.org", "code": "718-7", "display": "Hemoglobin [Mass/volume] in Blood" } ] },
  "subject": { "reference": "Patient/7731" },
  "effectiveDateTime": "2026-12-15T08:40:00+01:00",
  "valueQuantity": { "value": 6.4, "unit": "g/dL", "system": "http://unitsofmeasure.org", "code": "g/dL" }
}
```

Three frequent errors: the value as text (`"6.4"`), the unit missing, and a status `final` for a result that is not validated yet (`preliminary`).

### DHIS2
DHIS2 needs **numbers**, not patients: "Malaria confirmed, under 5 years, female, November, Sefa: 38".

OpenClinic GA has a page **Manage DHIS2** and mapping files in XML. A mapping contains:

- the **data set** and its type: encounters, diagnoses or fields of a form
- the **data elements** with the UID from DHIS2
- the **category option combinations** with the UID, for example age and sex
- the unit to count: patients or encounters
- the **organisation unit**, from the DHIS2 code of the service or the hospital

The mapping depends on your national DHIS2, so it is work for the ministry and the hospital together. If your country has no file yet, begin with **one** report of ten numbers.

### A safe monthly process
1. The month is closed, and quality checks are at zero or explained.
2. The export is produced for a **test** instance.
3. The records officer compares ten numbers with the paper or with SQL.
4. It is sent to the national system.
5. DHIS2 answers with a summary: imported, updated, ignored, conflicts. **Read it.** Ignored values are lost values.
6. The responsible person looks at the result **in DHIS2**, and confirms.

If numbers differ, ask in this order: same period, same definition, same age groups, same place, late entries. In most cases it is the definition.

::diagram flow | From the encounter to the national dashboard
Encounter and diagnosis > Quality checks
Quality checks > Mapping: data elements and categories
Mapping > Test instance
Test instance > Mapping: difference found
Test instance > National DHIS2: approved
National DHIS2 > Import summary read
Import summary read > Confirmed by the records officer
Import summary read > Mapping: ignored values
* Mapping: Made by hospital and ministry together.
* Import summary read: Ignored values are lost values.
::

::steps Start a DHIS2 export
1. Choose one report with about ten data elements.
2. Get the UIDs of data set, data elements, categories and organisation unit from the DHIS2 team.
3. Write a table: number in the report, definition in OpenClinic GA, SQL query, UID.
4. Let the records officer and the DHIS2 team sign the definitions.
5. Create the mapping, and send the data of an old month to the test instance.
6. Compare with the report that was sent on paper for this month, and explain each difference.
7. Work for three months with both ways.
8. Stop the paper only after a written decision.
::

::lab ocga-fhir-map

::example 38 or 41?
For November, OpenClinic GA counts 38 children with confirmed malaria. The paper report says 41. The two teams argue for a week. Then somebody asks: "What is under five?" The paper counts children until the day before the sixth birthday, and the system until the day before the fifth. Three children were five years old. Both numbers are right for different questions. The definition now stands in the first line of the report, and the discussion never came back.
::

::exercise Plan the first export
Choose five data elements for the maternity. For each one write the definition, the source in OpenClinic GA and one quality check.
::answer
(1) Deliveries: encounters with a delivery document in the month; check: no delivery for a male patient. (2) Live births: babies with the mark "born alive"; check: live births plus stillbirths is not smaller than deliveries. (3) Caesarean sections: delivery type; check: compare with the theatre book. (4) Deaths of mothers: outcome "died" in the maternity or a death audit; check: each case is confirmed by the head of the department. (5) Birth weight below 2,500 g: weight field; check: weight between 500 and 6,000 g. Count babies for births and mothers for deliveries, otherwise twins cause a difference.
::

::check
? Which status does a laboratory result have before the second validation?
* preliminary
- final
- finished
> Final means that it was validated.

? DHIS2 reports: imported 46, ignored 4. What do you do?
* Look at the four ignored values and their reason
- Nothing, 46 is enough
- Send it again until it says 50
> A wrong UID or a closed period is a typical reason.
::

::summary
- Map tables to resources with standard codes, correct units and an honest status.
- In the release that we studied, only Patient and ImagingStudy are ready for exchange.
- The DHIS2 export needs a mapping that hospital and ministry sign.
- Read the import summary, and search the difference in the definition first.
::

::read fhir-r4, dhis2-api, dhis2-implement, loinc

@lesson OpenMRS integration, reporting and analytics | 50 | OpenMRS Integration Architecture; Reporting and Analytics
obj:
- Design an exchange between OpenClinic GA and OpenMRS
- Choose the right place for reports and analysis
- Build an indicator that others can repeat

### When do two systems live side by side?
Often the hospital works with OpenClinic GA, and the HIV clinic in the same building uses OpenMRS, because a national programme supplies it. The patient is one person and has two numbers.

There is no built-in connection between the two. It is an **integration project**. Before you build it, ask whether it is needed: perhaps one system can do both tasks, or a printed summary is enough for 20 patients per month.

### Start with the patient
Most projects should begin with **one** thing: the same patient.

1. The registration of the hospital is the **source** of the identity.
2. A new patient is sent through the middle layer to the other system, with FHIR *Patient*. Both sides can do this: OpenClinic GA with its interface, and OpenMRS with its FHIR module.
3. Each system stores the number of the other one as an **additional identifier**.
4. If two records look similar, a person decides.

Only when this works for three months, add a second thing, for example laboratory results or a summary. Clinical notes are the last step, and often they are not needed.

### Agreements
| Question | Example of a decision |
|---|---|
| Who may change the date of birth? | Only the central registration |
| What happens with a merged record? | A message with both numbers, and a manual check |
| Which data may go to the HIV clinic, and back? | After the law. The result of an HIV test never goes back automatically |
| Who repairs a wrong link? | The records office, within one working day |

### Reporting and analytics
A production system is built for one patient, fast. Analysis asks for thousands, slowly. Separate them:

- **Built-in reports**: daily lists and standard statistics.
- **Copy of the database** (every night): SQL, dashboards with tools such as Power BI or Metabase.
- **Data store** with cleaned tables, if many questions return: one table for encounters, one for results, one for stock movements, with clear names.

An indicator needs a card: name, purpose, numerator, denominator, source, frequency, owner and limits. For example: "Bed occupation, medical ward: occupied bed days divided by available bed days (beds × days), from the encounters, monthly, head nurse. Limit: extra beds in the corridor are not included."

::diagram flow | One patient in two systems
Registration in OpenClinic GA > Middle layer
Middle layer > Search in OpenMRS: name, date of birth, number
Search in OpenMRS > New patient created: nothing found
Search in OpenMRS > Records linked: certain
Search in OpenMRS > Work list for a person: not certain
Work list for a person > Records linked
Records linked > Each system keeps both numbers
New patient created > Each system keeps both numbers
* Middle layer: Repeats when the other side is not reachable.
* Work list for a person: The machine proposes, and a person decides.
::

::steps Plan the exchange of patients
1. Count how many patients use both systems, and how often a missing link harms them.
2. Write the smallest useful step in one sentence.
3. Decide which system is the source of each field.
4. Check the legal basis, especially for sensitive programmes.
5. Test both FHIR interfaces with invented patients.
6. Build the middle layer: queue, repetition, log, alarm.
7. Link the existing patients: rules for certain, possible and not equal, and a team for the middle group.
8. Work with 100 patients, measure wrong and missing links, and only then open it for all.
::

::lab ocga-interop

::example Seven minutes
In Sefa, the HIV clinic had 1,900 patients in OpenMRS. The plan for a complete exchange had 14 types of data and cost 180,000. The team asked the nurses what they really miss. The answer: the telephone number, because patients change it at the main desk, and the date of an admission. These two pieces of information were built in six weeks. The nurse now sees in the morning which of her patients were admitted during the night. She walks over with the medicines: seven minutes. The other 12 types of data were never missed.
::

::exercise Write an indicator card
Write the card for "Laboratory turnaround time". Which result do you expect to be difficult?
::answer
Name: turnaround time for haemoglobin, emergency requests. Purpose: patients with severe bleeding get a decision in time. Numerator: requests with a validated result within 60 minutes. Denominator: all emergency requests for haemoglobin in the month, including those without a result. Source: request time, reception time and validation time in the laboratory table, copy of the night. Frequency: weekly for the laboratory, monthly for the management. Owner: head of the laboratory. Limits: the time of taking the blood is often missing, and results that were called but validated later appear as late. Difficult: requests without a result. If you leave them out, the worst cases disappear, and the indicator looks good.
::

::check
? What is the first thing to exchange between two clinical systems?
* The identity of the patient
- All clinical notes
- The price list
> Everything else needs a correct link.

? Why does analysis run on a copy?
* Heavy queries would slow down the care
- The copy is more beautiful
- The law forbids queries
> Production serves one patient at a time, and fast.
::

::summary
- OpenClinic GA and OpenMRS have no ready connection. It is an integration project.
- Begin with the patient, one source for each field, and a work list for uncertain cases.
- Separate daily reports, a copy for SQL and a store for repeated analysis.
- Every indicator has a card with numerator, denominator, source and limits.
::

::read openmrs-fhir2, openhim, ohie, powerbi

@quiz
? Match the wish with the word.
Search a patient through FHIR == Built in
Send monthly numbers with a national mapping == Built in, needs a mapping
Link patients with OpenMRS through a middle layer == Integration
Read blood results as FHIR Observation == Custom development
> This is the status in the release that we studied.

? Which answer comes from the FHIR server when the sign-in is missing?
* An error with [E-KHIN.01]
- All patients
- A picture
- The price list
> If you get data without a sign-in, enableFHIRAuthentication is 0. Correct it at once.

? In OBX|1|NM|718-7^Haemoglobin^LN||6.4|g/dL|12.0-15.0|LL|||F: what does LL mean?
* The value is critically low
- The laboratory is closed
- The liquid is lost
- Late and long
> The ward must be called.

? Which steps belong to a safe DHIS2 export?
* Quality checks before the export
* A comparison on a test instance
* Reading the import summary
- Sending the list of patients with names
- Changing numbers until they look good
> DHIS2 aggregate data sets need numbers.

? Six systems are connected directly, each with each other. How many connections can this be?
# 15 | fifteen
> 6 × 5 / 2 = 15. A middle layer needs 6.

? The first step of an exchange between two clinical systems should be all clinical notes.
= false
> Begin with the identity of the patient.

@exam
? Where do you find the ward and the bed of an inpatient stay with begin and end?
* OC_ENCOUNTER_SERVICES
- LabAnalysis
- OC_PRODUCTS
- UserProfiles
> One encounter can have several rows, one per ward and bed.

? Which query pattern finds laboratory requests without a result?
* WHERE resultvalue IS NULL
- WHERE resultvalue = NULL
- WHERE resultvalue = '0'
- ORDER BY resultvalue
> NULL means that no value exists.

? A value in the table Items is always …
* text, and its type tells what it means
- a number
- a date
- a picture
> Convert it with care before you calculate.

? Which points belong to an import plan?
* Mapping of each column
* Test with difficult rows
* Comparison of counts and sums
- Import into production first
- Writing directly into the clinical tables
> The test system comes before production.

? Which FHIR resources were available for search with results in release 5.213?
* Patient and ImagingStudy
- Observation and Condition
- All resources
- None
> ServiceRequest can only be read by its ID.

? A FHIR client creates a patient that already exists with the same facility identifier. What happens?
* The server refuses with 422 and names the existing patient
- A duplicate is created
- The old patient is deleted
- The server stops
> Use the returned ID, and link the records.

? Match the HL7 segment with its content.
MSH == Sender, receiver, time and type
PID == Patient
OBR == The request
OBX == One result
> Four segments are enough to understand a result message.

? The analyser reports 64 g/L, and OpenClinic GA expects g/dL. Which value must appear?
# 6.4 | 6,4
> 1 g/dL = 10 g/L.

? The number of malaria cases differs between DHIS2 and OpenClinic GA. What do you compare first?
* Period, definition and age groups
- The colour of the reports
- The version of the browser
- The names of the clinicians
> In most cases the definition is different.

? Why is a separate service that reads a copy better than changing the program of OpenClinic GA?
* It survives the next upgrade
- It is always free
- It needs no tests
- It has no users
> Changes in the program must be repeated for every release.

? An export for research contains age 97, the village and a rare disease, but no name. It is anonymous.
= false
> This combination identifies the person.

? What do you do with a possible duplicate between two systems?
* Put it on a work list, and let a person decide
- Link it automatically
- Delete both
- Ignore it
> A wrong link mixes two medical histories.

@assignment Interoperability concept for a district hospital | 100 | 10
Design the data exchange of an invented district hospital with OpenClinic GA. The hospital has a laboratory with one analyser, an HIV clinic with OpenMRS, a national DHIS2 and an insurance scheme. Do not use real addresses, passwords or patient data.

Hand in: (1) a drawing of all systems and connections, each with direction, content, format and frequency, (2) a table that classifies each connection as built in, integration or custom development, with the proof, (3) five SQL queries with question, definition and result from the training database, two of them quality checks, (4) the mapping of one patient, one encounter, one diagnosis and one laboratory result to FHIR in JSON, (5) the mapping table for ten laboratory tests with local code, LOINC, unit and factor, (6) the DHIS2 mapping for one report with ten numbers, with definitions, (7) the plan for the identity of patients in two systems, and (8) the plan for failures: queue, repetition, alarm, owner. Close with one page for the director: what do we build first, what does it cost, what do we **not** build, and why?

@rubric
- Architecture and classification | 25 | Every connection has direction, format, status and proof
- SQL and data quality | 20 | Queries are correct, defined and checked
- FHIR and laboratory mapping | 20 | Resources are valid, and codes and units are correct
- DHIS2 and identity | 20 | Definitions are signed, and the matching has a manual step
- Failures and decision | 15 | The plan works without a network, and priorities are honest

@checklist Before an interface goes live
- The purpose and the legal basis are written down
- The interface was tested in the release that the hospital uses
- Sign-in is required, and each system has an own account
- Codes and units were signed by their owner
- Wrong sign-in, missing fields and double messages were tested
- The network was cut for ten minutes, and no data was lost
- Errors create an alarm for a person with a name
- Counts are compared between both sides every day
- The log contains no more personal data than necessary
- The way back to manual work is described
- The documentation is in the server book

@trainer
Plan five days. The participants need the training database, a tool for SQL and a tool for HTTP requests. The simulators of the academy are enough, also without internet. Bring one real interface description of an analyser without confidential parts. The jargon of such a document is a part of the learning.

Day 1: data model and SQL. Day 2: quality, import and export. Day 3: interfaces, FHIR and HL7. Day 4: DHIS2 and OpenMRS. Day 5: concept and presentation. Begin each day with the sentence of the day, for example: "In one release, one filter does nothing. How would you have found it?"

Play the "yes meeting": one group plays a hospital that wants everything, another group is the technical partner. The partner may use only three words: built in, integration, custom development, and must give a proof. After ten minutes the roles change. For HL7, print a message on a long paper strip, cut it into segments, and let the groups put it together again. Insist that nobody writes to a database, not even in the training. For the assessment, look at the classification with proof, the definition of the numbers, and the honest list of what will not be built.

@glossary
- ACK: The confirmation of an HL7 message
- Capability statement: The self-description of a FHIR server
- EAV: Entity, attribute, value. A way to store forms with many fields
- HL7 v2: An older text format for health messages
- LOINC: International codes for laboratory tests and observations
- Mapping: The table that translates fields and codes between two systems
- Middle layer: Software between systems that translates, repeats and logs
- OML, ORU: HL7 messages for laboratory orders and results
- Resource: A unit of health data in FHIR, for example Patient
- UID: Identity of an object, in OpenClinic GA from server ID and object ID
- WHONET: Software of the World Health Organization for resistance surveillance
