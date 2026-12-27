@course commcare-301
academy: commcare
code: CC 301
level: 3
levelname: Level 3 · Integration, administration and scale
title: CommCare at Scale: Architecture, Interfaces, Administration and Sustainability
difficulty: Advanced
version: CommCare HQ, Case API v2, MOTECH data forwarding, CommCare Cloud. Checked against the public documentation and the open-source code in December 2026
reviewed: December 2026
tags: CommCare, architecture, API, data export tool, MOTECH, DHIS2, OpenMRS, FHIR, administration, security, CommCare Cloud, scale, sustainability
professions: ict, hmis, manager, other
summary: Design large CommCare applications, exchange data with other systems, administer and secure a programme, and plan national scale with a realistic budget.
description: This course is for the people who are responsible when a CommCare programme grows from fifty to five thousand users. You learn how to structure large applications and cases, how to export data continuously, how to use the interfaces, how to forward data to DHIS2, OpenMRS and FHIR servers, how to administer and secure project spaces, how to choose between the cloud service and an own server, and how to plan a programme that survives the end of a project.
audience: Technical leads, system administrators, integration developers, monitoring and evaluation managers and programme managers.
prereq: CC 201 or experience with CommCare applications; Basics of HTTP and JSON for the lessons about interfaces; Basics of Linux for the lesson about hosting
icon: 🚀

@intro
A pilot forgives a lot. With 50 users you know every name, you can repair a wrong value by hand, and you drive to the village if a phone does not work. With 5,000 users nothing of this is possible. Each small weakness of the design is multiplied by a hundred: a case that nobody closes, an export that somebody starts by hand every Friday, a password that three people know, a contract that ends in June.

This course prepares you for this moment. You follow the invented programme *Healthy Villages*. It starts in one district and must reach four regions in two years. You decide about the architecture of the application, you connect it with the national statistics and with the hospitals, you organise the administration, and you calculate what it costs in year four, when the donor has left. The labs use simulated servers and invented people. For every decision about a real contract, a real plan or a real law, ask the responsible persons in your institution.

@outcomes
- Structure large applications and manage them in several project spaces
- Design case hierarchies, ownership, automatic rules and deduplication
- Export data continuously into a database with the Data Export Tool
- Use the CommCare APIs safely and efficiently
- Forward data to DHIS2 and OpenMRS with the integration layer
- Map cases to FHIR resources
- Administer users, roles, connections and changes
- Protect personal data and react to an incident
- Compare the cloud service with an own installation
- Plan rollout, support, cost and sustainability

@competencies
- Chooses an architecture that still works with ten times more users
- Builds interfaces that notice their own errors
- Gives every responsibility a name and a deputy
- Calculates and explains the total cost of a programme over five years

@module Architecture for many users
Before more people join, the structure must be right.

@lesson Application architecture for large programmes | 45 | Application Architecture
obj:
- Decide between one application and several
- Reuse menus and forms instead of copying them
- Move changes from development to production in a controlled way

### One application or several?
An application grows with every wish. After three years it has 14 menus and 90 forms, and nobody dares to change anything. Ask for each role: which tasks does this person have on one day?

- **Same person, same cases** → one application.
- **Different roles, same cases**, for example health worker and supervisor → two applications in the **same project space**. Both see the same cases if the ownership allows it.
- **Different programmes without common cases** → separate applications, perhaps separate project spaces.

Data can be shared between applications of one project space, but not between project spaces. So the project space follows the data, and the application follows the role.

### Reuse
- A **shadow menu** shows the menu of another place with other filters or other texts, without a copy of the forms. If the form changes, both places change.
- **Child menus** put a menu into another one.
- **Lookup tables** keep limits, schedules and lists outside the forms. The interval between two visits is a value in a table and not a number in twelve forms.
- **Form linking** opens the next form directly after the first, for example the birth form after the visit.
- **Advanced menus** can load and open several cases in one form. They are powerful and difficult to maintain. Use them only when a basic menu cannot do it.

### Names and documentation
Agree on a pattern before the second builder joins: names of case types, properties, IDs. Use the **Data Dictionary** of CommCare HQ (depending on the plan) or a table in Git. Each property has an owner, a type and a meaning.

### From development to production
Never build in the project space with real patients. With **linked project spaces** (depending on the plan) you have an **upstream** space, in which you build, and one or more **downstream** spaces, which receive the released application, the tables, the roles and the reports. Data is not copied. Without this function, you copy the application by hand and write down exactly which version went where.

::diagram flow | From the idea to four regions
Development space > Test space: release candidate
Test space > Development space: errors
Test space > Region North: released version
Test space > Region South: released version
Region North > Common warehouse: exports
Region South > Common warehouse
* Development space: Only invented people.
* Region North: Own data and own users, same application.
* Common warehouse: The national view is created here.
::

::steps Clean up an application that has grown
1. Export the list of all menus, forms and questions.
2. Take the report of the last three months: which forms were used, and how often?
3. Mark forms without use, and ask the users why.
4. Mark forms that are almost the same, and note the difference.
5. Draw the new structure by role and task, on one page.
6. Move limits and schedules from the forms into lookup tables.
7. Rebuild in the development space, and test with the old cases of a copy.
8. Release in one district first, with a short training about what is new.
::

::example Twelve copies of one form
Healthy Villages has the form "Home visit" in twelve variants, one for each district, because each district had a small wish. When the guideline changes, the builder corrects eleven of them. In the twelfth district, women get the old advice for five months. The new design has one form. The differences are in a lookup table with one row for each district. A change takes ten minutes, and a test takes one day instead of twelve.
::

::exercise Which structure?
A programme has 2,000 health workers, 150 supervisors and 60 nurses in clinics. Health workers and nurses care for the same pregnant women. Supervisors only visit health workers and complete a checklist. A second programme counts mosquito nets in schools with 40 temporary staff. Propose applications and project spaces.
::answer
One project space for the maternal programme with three applications: health worker, nurse, supervisor. Health worker and nurse share the pregnancy cases through a location. The supervisor application has its own case type, for example the health worker or the visit. The net programme has no common people or cases, and its staff is temporary, so it gets its own project space with one application. This way the temporary staff can never see pregnant women. If the programme grows to several regions with different administrations, consider one downstream space for each region with the same applications.
::

::check
? Two roles need the same cases but different forms. What do you build?
* Two applications in the same project space
- Two project spaces
- One application with 90 forms for both
> Cases can be shared inside a project space.

? Why should limits and intervals be in a lookup table?
* They can be changed in one place, without a change in many forms
- They look better
- Forms cannot contain numbers
> A guideline changes more often than you think.
::

::summary
- The project space follows the data, and the application follows the role.
- Reuse menus and tables instead of copying forms.
- Agree on names before the second builder starts.
- Build in a separate space and move released versions only.
::

::read commcare-help, commcare-hq-docs, commcare-academy

@lesson Advanced case management | 45 | Advanced Case Management
obj:
- Design hierarchies and ownership for large areas
- Use automatic rules, search and deduplication
- Keep the number of cases on the phone small

### Hierarchies
A case can point to another case. The usual relationship is **child**: a pregnancy belongs to a person, and the person belongs to a household. A second kind is **extension**: the extension case has no owner of its own and follows its **host**. If the host moves to another owner, the extension moves with it. Extension cases need a special function and more experience.

Rule: a relationship is only useful if somebody uses it, for example to show the telephone number of the mother in the form of the child.

### Ownership with locations
With thousands of users, the best owner is usually a **location** and not a person. The health worker is assigned to the village, and the cases belong to the village. When the health worker leaves, the next one is assigned to the same village and sees all cases at once. Nobody has to move 180 cases.

The organisation structure has **levels**, for example region, district, health post, village. For each level you decide whether it can own cases and whether users see the cases of the levels below. A supervisor who sees all cases of 40 villages on the phone will wait a long time.

### Search on the server
If a person comes from another area, the case is not on the phone. With the **case search** the user searches on the server, finds the case and claims it. This needs a network and a plan with this function. It prevents double registration in clinics and towns.

### Automatic rules
On the page **Automatically Update Cases** you define rules, for example: case type `referral`, not changed for 60 days, then set `status` to `lost` and close. Rules run at night. Before you activate one, count how many cases it would touch today. A rule with a wrong filter can close 40,000 cases in one night.

### Doubles
Rules for **deduplication** (depending on the plan) find cases with the same values, for example name, date of birth and village. The rule marks them, and a person decides. Never merge automatically: twins and cousins have similar data.

### Numbers to watch
Open cases for each user: below 500 is comfortable, above 2,000 needs a reason. Cases without a change for more than 180 days. Pregnancies more than 30 days after the expected date. Cases with an owner who is not active any more.

::diagram tree | Cases and owners in Healthy Villages
Location: village Kora (owner)
  Household
    Person: Mariam
      Pregnancy
        Referral: owner is clinic and village
    Person: Yusuf (child)
      Vaccination plan
* Location: The person changes, the location stays.
* Referral: A shared location makes it visible for both.
::

::steps Activate a rule for lost referrals
1. Write the rule in one sentence, and let the programme manager sign it.
2. Export the cases that fulfil the condition today, and count them.
3. Look at 20 of them. Would a person decide in the same way?
4. Create the rule in the test space with ten invented referrals.
5. Check the next morning which cases changed.
6. Create the rule in production, and note the date and your name.
7. Look at the number every week during the first month.
8. Tell the health workers why a case can disappear from the list.
::

::example The village without a health worker
In March, 14 health workers leave because the payment is late. Their 2,300 cases belong to their personal accounts. No other phone shows these women. In May, two of them die at home. Afterwards, the programme changes the ownership to villages and introduces a report: "villages without an active user". In the next year nine people leave, and the neighbouring health worker is assigned to the village on the same day. The technical change took four days. The decision to do it had waited for two years.
::

::exercise Judge the rule
A builder proposes: "Close all pregnancy cases that were not changed for 90 days." What is dangerous? Write a better rule.
::answer
A woman without a contact for 90 days is exactly the woman who needs a visit. Closing her case hides the failure of the programme. It would also close cases in areas where a health worker was ill. Better: pregnancies more than 42 days after the expected date without a recorded end get the mark `check_needed` and appear in a list for the supervisor. The supervisor finds out what happened and records the outcome. Only cases that were checked twice without a result are closed with the reason *lost to follow-up*, and this number is reported every month.
::

::check
? Why is a location a better owner than a person in a large programme?
* When the person changes, the cases stay with the place, and the next person sees them
- Locations need no password
- A person cannot own cases
> Staff changes are normal.

? What do you do before you activate an automatic rule in production?
* Count and inspect the cases that it would change today
- Switch off all phones
- Ask the users to delete their app
> A wrong filter works very fast.
::

::summary
- Use hierarchies only when somebody needs the relationship.
- Let locations own the cases, so that staff changes do no harm.
- Rules and deduplication need a test and a person who decides.
- Watch the number of open cases for each user.
::

::read commcare-help, commcare-hq-docs

@quiz
? Health workers and nurses need the same pregnancy cases with different forms. Which structure fits?
* One project space, two applications, shared ownership through a location
- Two project spaces with a weekly import
- One application with all forms for everybody
- Paper for the nurses
> Data can be shared inside one project space.

? Which objects are copied from an upstream to a downstream project space?
* The released application
* Lookup tables and roles
- The patients
- The passwords of the health workers
> Configuration is shared, and data stays where it belongs.

? A health worker leaves. The cases belong to the location. What must be done?
* Assign another person to the location and deactivate the old account
- Move each case by hand
- Register all people again
- Close all cases
> This is the advantage of ownership by location.

? A rule should close cases. Put the safe order into pairs.
First == Write the rule and let the programme sign it
Second == Count and inspect the affected cases
Third == Test it in the test space
Fourth == Activate it and watch the numbers
> The order protects real people from a wrong filter.

? Two children with the same surname, village and date of birth are always one child who was registered twice.
= false
> They can be twins. A person must compare the records.

? A phone holds 6,400 open cases. Which measures help?
* Close finished cases
* Limit the cases to the area of the user
- Add more columns to the case list
- Send a second phone with the same account
> The synchronisation depends on the number of cases.

@module Data out and in
You connect CommCare with databases, statistics and medical records.

@lesson Data export for many users | 40 | Data Export
obj:
- Choose the suitable way of export
- Run the Data Export Tool with a query file
- Automate and check an export

### Four ways out

| Way | Good for | Limits |
|---|---|---|
| Export by hand | A single question | Nobody does it at 02:00 |
| **Daily Saved Exports**, Excel dashboard feed | Small teams with spreadsheets | Slow with many rows |
| Feeds for Power BI and Tableau | Dashboards | Depends on the plan |
| **Data Export Tool** (DET) | Continuous copy into your own database | Needs a computer that runs every night |

### The Data Export Tool
The DET is an open-source program for the command line, `commcare-export`. It reads forms or cases through the interface and writes them into Excel files, CSV or a database such as PostgreSQL. What it exports is described in a **query file**, a spreadsheet: which form or case type, which fields, which names for the columns. CommCare HQ can create a query file from an existing export.

```sh
commcare-export \
  --project training-chw \
  --username export@example.org --auth-mode apikey \
  --query queries/visits.xlsx \
  --output-format sql \
  --output postgresql://etl@db.example/healthy_villages
```
You give the user name and an **API key**. Do not write the key into the command, because the history of the terminal stores it. Use a protected file or a variable that only the service account can read.

When the output is a database, the tool remembers the last successful run and fetches only what is new or changed. So the first run takes hours, and the next one minutes.

### After the export
The tables contain raw data. Do not let analysts work with them directly. Build **views** or cleaned tables with clear names, correct types and without unnecessary personal data. Each indicator has one definition in one view, and every dashboard uses it.

### Trust needs a check
An export that stops without a message is worse than no export. Compare every day: number of forms received by CommCare HQ yesterday, and number of rows in your table for the same day. Send a message if they differ or if the last run is older than 26 hours. Remember the time zone: HQ delivers times in UTC.

::diagram flow | A nightly export that checks itself
CommCare HQ > DET: every night
DET > Raw tables: new and changed rows
Raw tables > Clean views: types and names
Clean views > Dashboard
Raw tables > Count check: rows of yesterday
Count check > Message to the team: difference or no run
* DET: Works with an API key of a service account.
* Count check: Compares the rows with the number of forms that CommCare HQ received yesterday.
::

::steps Set up a nightly export
1. Create a web user for the service, with a role that may only export the needed data.
2. Create an API key for this user, limit it to the project space, and store it in a protected file.
3. Create an export in CommCare HQ with the fields that you need, and download the query file for the DET.
4. Run the tool once by hand with the output format Markdown or CSV, and look at ten rows.
5. Create the database and an own user with rights for one schema.
6. Run it into the database, and compare the number of rows with CommCare HQ.
7. Plan it for the night, with a log file and the count check.
8. Write a one-page instruction: what to do if it fails.
::

::lab commcare-export-tool

::example The dashboard that was too good
The dashboard shows 100% completeness for three weeks. Everybody is happy. Then a district officer asks why the number of visits is exactly the same as in the week before. The export had stopped, because the password of the service user had expired. The dashboard showed the old rows. Now a large text at the top says "Data until 14 December, 06:10", and it turns red after 26 hours. It is the most useful element of the page.
::

::exercise Find the difference
CommCare HQ counts 12,480 forms for November, and your table has 12,431 rows. Name four possible reasons and how you test each one.
::answer
(1) Time zone: forms from the first and last hours of the month are counted in another month. Compare the days at the border in UTC and in local time. (2) Archived forms: they are counted in one place and not in the other. Count the archived forms. (3) The last run stopped early. Look at the log and at the newest row. (4) The query contains only two of three forms, or a new version of the application has a new form ID. Compare the numbers for each form. (5) Double rows were removed by a key that is not unique. Count the form IDs. Always compare by day and by form, and the reason becomes visible.
::

::check
? Why does the DET need only minutes after the first run?
* It fetches only new and changed data
- It exports only names
- The server becomes faster at night
> With a database as the output it remembers the last run.

? Where do you store the API key?
* In a protected place that only the service can read
- In the query file on the shared drive
- In the command, for everybody
> With the key, everybody can read the data of the project.
::

::summary
- Choose the way of export by size and purpose.
- The DET copies data continuously into your own database.
- Analysts use cleaned views with one definition for each indicator.
- Compare the numbers daily, and show the age of the data.
::

::read commcare-help, postgres, python

@lesson The CommCare APIs | 45 | APIs
obj:
- Authenticate and read cases and forms
- Create and update cases with the Case API
- Handle paging, limits and errors

### What the interfaces offer
CommCare HQ has interfaces for cases, forms, mobile workers, locations, lookup tables and reports. All addresses begin with `https://www.commcarehq.org/a/<project space>/api/`. Your own installation has another host. The access to interfaces depends on the plan.

### Sign in
Create an **API key** in the settings of a user, and send it with each request:

```http
Authorization: ApiKey integration@example.org:0a1b2c…
```
Use an own user for each integration, limit the key to one project space, and give it an end date if possible. Then you can stop one integration without the others.

### Read cases
The **Case API v2** works with JSON:

```http
GET /a/training-chw/api/case/v2/?case_type=pregnancy&closed=false&limit=100
```
Useful filters are `owner_id`, `case_name`, `last_modified.gte`, `indexed_on.gte` and values of properties, for example `properties.village=Kora`. `fields` limits the answer to what you need. The default is 20 cases for each page, and the maximum is 5,000. If there are more, the answer has the link `next`. Follow it until it is missing.

### Write cases
- `POST /a/<space>/api/case/v2/` creates a case.
- `PUT …/<case_id>` changes it.
- `PUT …/ext/<external_id>/` updates the case with your own number, or creates it if it does not exist. This is ideal for a repeated message.

```json
{ "case_type": "pregnancy", "case_name": "Mariam Diallo",
  "owner_id": "3f8c…", "external_id": "ANC-2026-0412",
  "properties": { "village": "Kora", "edd": "2027-03-04" } }
```
All property values are **strings**, also numbers and dates. The server does not check whether the owner exists. A wrong `owner_id` creates a case that nobody sees.

### Read forms
`GET /a/<space>/api/form/v1/` returns forms with paging by `limit` (maximum 1,000) and `offset`, and filters such as `received_on_start`. For large amounts, use the DET.

### Be a good guest
- Ask for changes since the last run and not for everything.
- When the server answers **429** (too many requests), wait and try again later, each time a little longer.
- With **5xx** try again. With **4xx** correct your request. Repeating does not help.
- Write each request with time, address, status and case ID into your log, but no names.

::diagram sequence | An updated appointment comes from the clinic
actors: Clinic system | Your program | CommCare HQ | Phone of Awa
Clinic system > Your program: new appointment for ANC-2026-0412
Your program > CommCare HQ: PUT …/ext/ANC-2026-0412/ with next_visit
CommCare HQ > Your program: 200 and the changed case
Your program > Clinic system: confirmation
Phone of Awa > CommCare HQ: synchronise in the evening
CommCare HQ > Phone of Awa: case with the new date
::

::steps Test an integration before it is used
1. Create a user and a key for the training project space.
2. Read one case, and compare every value with the website.
3. Read all open cases with a page size of 2, and follow `next` until the end.
4. Create a case with an external ID, and find it on the phone.
5. Send the same message a second time. No second case may appear.
6. Send a number without quotation marks, and read the error.
7. Send an owner that does not exist, and look where the case is.
8. Switch the network off during a request, and check whether your program repeats it safely.
::

::lab commcare-case-api

::example The 900 invisible children
An integration creates cases for newborns from a hospital list. The answers are all 200, and the team celebrates. In the villages nobody sees a child. The program uses the name of the village as `owner_id` instead of the ID of the location. The server accepts any text. The team corrects 900 cases with one script, because it had stored the case IDs. The new rule: an integration is finished when a health worker has seen the result on a phone.
::

::exercise Write the requests
For the project space `training-chw`: (a) all open pregnancy cases of the village Mandi that changed since 1 December 2026, only with ID, name and `edd`. (b) Close the case `case-0001` and set `outcome` to `live_birth`.
::answer
(a) `GET /a/training-chw/api/case/v2/?case_type=pregnancy&closed=false&properties.village=Mandi&last_modified.gte=2026-12-01&fields=case_id,case_name&fields.properties=edd`. Follow the link `next` if it exists. (b) `PUT /a/training-chw/api/case/v2/case-0001` with the header `Content-Type: application/json` and the body `{ "properties": { "outcome": "live_birth", "date_of_end": "2026-12-14" }, "close": true }`. The value of `close` is a boolean, and all other values are strings. Remember that the baby needs a case too, with an index to its parent.
::

::check
? What is the advantage of an external ID?
* The same message can be sent twice without creating two cases
- The case becomes invisible
- The answer is faster
> The program finds the existing case by its own number.

? The server answers 429. What does your program do?
* It waits and tries again later
- It sends the request ten times faster
- It deletes the case
> The limit protects the server and all other users.
::

::summary
- Each integration has an own user and a limited key.
- Use filters, `fields` and paging, and ask only for changes.
- Property values are strings, and the owner is not checked.
- Repeat safely, write a log, and test until the health worker sees the result.
::

::read commcare-hq-docs, commcare-help, fhir

@lesson The data integration layer: DHIS2 and OpenMRS | 45 | Data Integration Layer
obj:
- Explain data forwarding and its records
- Send aggregated data to DHIS2
- Plan an exchange of patients with OpenMRS

### Push instead of pull
With an interface, your program asks: "Is there something new?" With **data forwarding**, CommCare HQ sends the data itself, as soon as a form arrives or a case changes. This part of CommCare is called **MOTECH**.

You need two settings:

1. **Connection Settings**: the address of the other system, the kind of sign-in, the user, and an email address for problems.
2. **Data Forwarding**: what is sent. For example all forms, or all cases of one type, as JSON or XML.

The other system must accept the format. Often a small program or an integration platform such as OpenHIM stands between them.

### What happens when the other side is not available?
CommCare keeps the message in a queue and tries again later, with longer and longer pauses. On the page **Data Forwarding Records** you see each message: pending, successful, failed, cancelled. You can look at the answer, send it again, or cancel it. Look at this page every week. 4,000 failed messages are not a technical detail. They are 4,000 missing facts.

### DHIS2
The documentation of the integration layer describes three ways:

| Way | What arrives in DHIS2 | Use |
|---|---|---|
| **DataSet Map** | Aggregated values from a report | Monthly numbers: the usual choice |
| **Anonymous events** | One event for each form | Events without a person, for example a stock-out |
| **Tracked entities** | One person for each case, with events | Only if DHIS2 is used for individual follow-up |

For the DataSet Map you make a report with one row for each place and month, and you connect each column with a **data element** and a **category option combination**. The location in CommCare has a field with the ID of the organisation unit in DHIS2, usually named `dhis_id`. These functions must be enabled for your project. Ask Dimagi or your administrator.

If they are not available, use the export into your own database, calculate the numbers there, and send them with a small script to `POST /api/dataValueSets`. You learned the format in the DHIS2 Academy.

### OpenMRS and Bahmni
CommCare can create patients, visits and observations in OpenMRS, and it can import changes from there. The difficult part is not the technology. It is the question: *Is this the same person?* Use a shared number on a card, and let a person decide in doubtful cases. Do not begin with 40 fields. Begin with one referral and its result.

::diagram flow | Forwarding with a safety net
Form arrives > Case changed
Case changed > Queue: message is created
Queue > Integration platform: HTTPS with sign-in
Integration platform > DHIS2: numbers by month
Integration platform > OpenMRS: referral
Integration platform > Queue: not available, try again
Queue > Weekly check: failed messages
* Queue: Keeps the message until it is delivered or cancelled.
* Weekly check: A person with a name is responsible.
::

::video y-exchange

::steps Send the first indicator to DHIS2
1. Choose one indicator with the HMIS team, for example "pregnant women with a home visit".
2. Compare the definitions, the places and the months of both systems.
3. Add the field `dhis_id` to the locations, and fill it for one district.
4. Build the report with one row for each location and month.
5. Compare it with a hand count for two villages.
6. Send one month to a **test** instance of DHIS2, and read the answer.
7. Look at the value in the data entry app of DHIS2.
8. Send the same month again. The value must not double.
::

::example The nine missing health posts
The numbers in DHIS2 are always 12% lower than in CommCare. For three months everybody discusses the definition of a visit. Then a student compares the lists of places. Nine health posts have no `dhis_id`, because they were opened after the first import. The integration ignored them without a message. The solution is a report with one line: "locations without a DHIS2 ID". It must always be empty.
::

::exercise Which way?
Choose the way for: (a) the monthly number of malaria tests by village, (b) a stock-out of rapid tests that the district should see on the same day, (c) follow-up of tuberculosis patients in the DHIS2 Tracker of the national programme, (d) a referral of a pregnant woman to a hospital with OpenMRS.
::answer
(a) Aggregated data, with a DataSet Map or with an own script. (b) An anonymous event, or simply an SMS or an alert to the district, because the reaction matters and not the statistics. (c) Tracked entities, if the national programme has agreed, with one shared identifier and a clear rule about which system owns which field. Ask first whether double follow-up in two systems is really necessary. (d) An exchange on the level of the person, through an integration platform or the OpenMRS connection, with the number of the maternal card as the identifier.
::

::check
? Where do you see that a message to the other system has failed?
* On the page Data Forwarding Records
- In the case list of the phone
- In the form builder
> Somebody must look at it regularly.

? Which data belongs into the monthly report of DHIS2?
* Numbers for each place and month
- Names of the women
- Photos of the cards
> Aggregated data needs no personal details.
::

::summary
- Data forwarding sends changes automatically and keeps a queue.
- Failed messages need a person who looks at them.
- For DHIS2, aggregated numbers are the usual way.
- For OpenMRS, the shared identity of the patient is the main problem.
::

::read commcare-hq-docs, commcare-help, dhis2-api, openhim

@lesson FHIR integration | 45 | FHIR Integration
obj:
- Map case properties to FHIR resources
- Explain patient registration and patient search
- Know the limits of the present functions

### Why FHIR?
If you connect CommCare with one system, you can use its own format. If your country has a health information exchange, every system should speak the same language. **FHIR** is this language. A case of the type `person` becomes a `Patient`. A blood pressure becomes an `Observation`. A referral becomes a `ServiceRequest`.

### What CommCare offers
According to the documentation of CommCare HQ, the integration layer can forward cases to a FHIR server. The function must be enabled with a feature flag, and it needs support from the technical team. You find it in the data forwarding as "Forward Cases to a FHIR API". Two options are important:

- **Enable patient registration**: patients who do not exist on the FHIR server are created there.
- **Enable patient search**: CommCare first searches for an existing patient by name. The search uses the full name, or the first and the family name.

There is also an import from a FHIR server, for example referrals as cases, and a small FHIR interface for reading. The documentation says that this interface is not yet made for external users. So check the present state before you promise it to somebody.

A search by name alone is not enough for a country. In practice, a client registry or a shared identifier decides who is who.

### The mapping
Each value of a resource has a source: a case property, or a constant.

```json
{ "jsonpath": "$.name[0].family", "case_property": "family_name" }
{ "jsonpath": "$.gender", "case_property": "sex" }
{ "jsonpath": "$.telecom[0].system", "value": "phone" }
```
Begin with a table: case property, FHIR path, type, code system, example. FHIR wants `female`, and your application may store `f`. So you need a translation of values. The best moment for this table is **before** you build the application.

### Without the built-in function
You can always build the exchange yourself: a program reads the changed cases with the Case API, transforms them, and sends a Bundle to the FHIR server. The advantage: you control the codes, the identifiers and the error handling, and it works with every plan that contains the interface.

::diagram flow | From the case to the resource
Case person > Mapping table: property to path
Mapping table > Patient resource: with an identifier
Case visit > Mapping table
Mapping table > Observation: code and unit
Patient resource > FHIR server: transaction
Observation > FHIR server: refers to the patient
FHIR server > Error list: not valid or unknown code
* Mapping table: The most important document of the integration.
* Error list: Goes to a person with a name.
::

::steps Prepare the mapping
1. List the case properties that another system really needs. Start with ten.
2. Look up the resource and the element for each one in the FHIR documentation.
3. Write the type and the allowed values next to it.
4. Define codes and units: LOINC for measurements, national codes for places.
5. Decide which identifier connects the systems.
6. Write one complete example by hand and validate it.
7. Send it to a test server, read it again, and compare.
8. Let a clinician check whether the meaning is still the same.
::

::lab commcare-fhir-map

::example Pressure without a unit
A visit has the property `bp` with the value "145/95". The first mapping puts this text into an Observation. The hospital system shows it, but cannot draw a curve or give a warning. The application gets two questions, `bp_systolic` and `bp_diastolic`. The Observation now has two components with codes and the unit mmHg. For the old forms, a script divides the text. 2% of the values cannot be divided, for example "145 over 95". Free text always has its price later.
::

::exercise Map five properties
Map these properties of a case `person`: `full_name` = "Mariam Diallo", `sex` = "f", `dob` = "1998-04-12", `phone` = "+000 555 0142", `anc_card` = "ANC-2026-0412". Write the FHIR paths and the values. Which decision must be made first?
::answer
`Patient.name[0].text` = "Mariam Diallo". Better: separate questions for family and given name, then `name[0].family` and `name[0].given[0]`. `Patient.gender` = `female`, so the value `f` must be translated. `Patient.birthDate` = `1998-04-12`. `Patient.telecom[0]` = `{ "system": "phone", "value": "+000 555 0142" }`. `Patient.identifier[0]` = `{ "system": "https://health.example/anc-card", "value": "ANC-2026-0412" }`. The first decision: which identifier is unique and accepted by all systems, and which address (`system`) belongs to it.
::

::check
? Why is a patient search by name alone dangerous?
* Different people can have the same name, and one person can have several spellings
- Names are not allowed in FHIR
- The search needs too much paper
> Use an identifier, and let a person check doubtful cases.

? When should the mapping table be written?
* Before the application is built
- After the first year
- Never, the server does it
> Then the questions have the right types and values from the beginning.
::

::summary
- FHIR lets many systems understand the same data.
- CommCare can forward cases to a FHIR server, if the function is enabled.
- The mapping table is the centre of the work.
- Identity, codes and units are more difficult than the connection.
::

::read commcare-hq-docs, fhir-r4, loinc, ohie

@quiz
? Your nightly copy has fewer rows than CommCare HQ. Which checks are useful?
* The time zone at the first and last day
* Archived forms
- The colour of the dashboard
- The number of administrators
> Compare by day and by form.

? Which request updates a case with your own number and creates it if it does not exist?
* PUT …/api/case/v2/ext/<external_id>/
- GET …/api/case/v2/<case_id>
- DELETE …/api/case/v2/
- POST …/api/form/v1/
> A repeated message does not create a second case.

? A property has the value 61.5. How do you send it with the Case API?
* As a string: "61.5"
- As a number: 61.5
- As a picture
- As a list: [61, 5]
> All property values are strings.

? Match the system with the suitable data.
DHIS2 data set == Numbers for each place and month
OpenMRS == Referral of one person
FHIR server == Resources with codes and references
Own database == Continuous copy for analysis
> Each target needs another form of the same facts.

? 3,200 forwarded messages have the state "failed" since Tuesday. What do you do first?
* Read the answer of one message and find the common reason
- Press "send again" for all without looking
- Cancel all
- Change the application
> After the reason is solved, send them again and compare the numbers.

? The property `sex` contains f and m. FHIR needs female and male. What is missing?
* A translation of values in the mapping
- A new phone
- An index
- A shadow menu
> Values must match the allowed codes.

@module Operate and protect
You take responsibility for users, data, servers and changes.

@lesson Administration and security | 50 | Administration; Security
obj:
- Organise roles, keys and regular reviews
- Protect data on phones, in the browser and in exports
- React to a lost phone and to a data leak

### The responsibilities
Write a name and a deputy next to each line: owner of the project space, user administration, application, interfaces, data quality, contract and invoices, data protection. If one name stands in every line, you do not have a team but a risk.

### Access
- **Web users** sign in with two-factor authentication. You can require it for the whole project space.
- Each person has the smallest role. Review the list every three months together with the human resources office.
- **API keys** belong to service users. Write down: purpose, owner, end date. Delete unused ones.
- Mobile workers have a password and, for sensitive projects, a short session. A PIN of four digits is not a protection for health data.
- For large organisations, **single sign-on** connects CommCare HQ with the accounts of the institution, depending on the plan.

### Data on the phone
CommCare stores data in encrypted form. A screen lock is still necessary, because an open app shows everything. Decide in the application settings how long a session lasts, whether sent forms stay visible, and after how many days without a synchronisation a warning appears. A device management system can enforce the lock, install updates and erase a lost phone.

### Exports are the weakest point
Most leaks do not come from hackers. They come from a spreadsheet: sent to the wrong address, left on a USB stick, uploaded to a private cloud. So: only few people may export, use exports **without identifying data** (de-identified exports, depending on the plan) for reports and research, and delete files after use.

### The history
CommCare keeps the forms, their changes and the actions of users. The administrator can see who changed an account. Ask your provider or administrator which logs exist, how long they are stored, and how you get them in an emergency.

### Lost phone
1. The health worker calls within the hour.
2. The administrator deactivates the account or changes the password. Then the phone gets no new data.
3. The device management erases the phone.
4. When was the last synchronisation? Missing visits are entered from the notebook.
5. The incident is written down, and the data protection officer decides who must be informed.

### Data leak
Stop the access, save the evidence, inform the responsible person at once, find out whose data is affected, inform the authority and the people as your law demands, and change the cause. Practise it once a year with an invented case.

::diagram layers | Protection of one project space
People: Named responsibilities | Training | Review every three months
Sign-in: Second factor | Own accounts | Short sessions
Rights: Smallest role | Service users | Keys with an end date
Data: Encrypted phones | Exports without names | Deletion plan
Control: Logs | Weekly look at failures | Yearly exercise
* Exports without names: The most effective measure for the least money.
::

::steps The administrator's hour every month
1. Compare the list of web users with the list of staff. Remove who has left.
2. Look at mobile workers without a synchronisation for 14 days, and call them.
3. Check API keys: owner, purpose, last use, end date.
4. Look at failed messages in the data forwarding.
5. Check the number of users against the subscription.
6. Export the configuration documents and store them in the project folder.
7. Read the news of the platform about changes.
8. Write a half page: what was found, what was changed, what is open.
::

::example The consultant from 2023
During an exercise the team looks at the list of web users for the first time. It has 74 entries. 31 people do not work for the programme any more. One of them is a consultant from 2023 with administrator rights and without a second factor. His email account was hacked in the spring. Nothing happened, by luck. The review now stands in the calendar, and the list has 26 names.
::

::exercise Judge the situation
A partner organisation asks for "access for our three analysts", for a study about anaemia in four districts. They want to work with all data. What do you ask, and what do you offer?
::answer
Ask: What is the question of the study? Is there an ethical approval and an agreement about data sharing with the ministry? Which variables are needed, for which period, and until when? Who is responsible, and how will the data be stored and deleted? Offer: an export without names, phone numbers, villages and exact dates of birth (age in months or years instead), only for women with a haemoglobin value, only for the approved period, by a secure transfer. No accounts in the project space, because an account shows much more than the study needs. If they need regular updates, prepare a feed without identifying data. Document who received what, and when it must be deleted.
::

::check
? Which measure protects a project space best against a stolen password?
* Two-factor authentication
- A longer name of the project
- A second export
> The thief needs the second factor too.

? A phone is lost. Which question do you ask besides the account?
* When was the last synchronisation?
- Which colour was the phone?
- How many forms has the application?
> It tells you which visits are missing.
::

::summary
- Each responsibility has a name and a deputy.
- Use the second factor, small roles, service users and reviews.
- Exports are the weakest point, so use them without identifying data.
- Prepare and practise the reaction to a lost phone and to a leak.
::

::read commcare-help, nist-csf, owasp, commcare-hq-docs

@lesson Large-scale deployment and hosting | 50 | Large-Scale Deployment
obj:
- Compare the cloud service with an own installation
- Name the parts and the needs of CommCare Cloud
- Plan devices, connectivity and a rollout in waves

### Cloud or own server?

| Question | Cloud service of Dimagi | Own installation |
|---|---|---|
| Start | Same day | Months |
| Work for your team | Small | Large: servers, updates, backup, security |
| Place of the data | Locations of the provider | You decide |
| Cost | Subscription for users and functions | Servers and people, every month |
| Updates | Automatic | You plan them, regularly |

Some laws demand that health data stays in the country. Read the law together with a lawyer. "It must be on our own server" is often said, and not always written. If an own installation is necessary, plan the people first. The software is open source, but the operation is not free.

### What an own installation means
CommCare HQ is a large system with many parts: PostgreSQL, CouchDB, Elasticsearch, Redis, Kafka, a storage for files, web workers, background workers and Nginx. The project **CommCare Cloud** contains the tools and the documentation for installation and operation on Ubuntu Linux.

Its documentation gives rough sizes:

| Configuration | Users, roughly | Remark |
|---|---|---|
| One server | up to 1,500 | At least 32 GB memory, no protection against a failure |
| Two servers | up to 3,500 | Recommended start, if growth is planned |
| Five servers | up to 15,000 | Complex, virtual machines are necessary |
| More servers | above | Very complex |

Installation in containers is meant for development and not for production. The documentation also warns about hardware in an office: power, cooling, network and physical security are difficult to provide.

Before the start, answer in writing: Who is called at 03:00? Who installs the updates every month? Where is the second copy of the backup, and when was the last test of a restore? If you have no names, choose the cloud service or a professional provider.

### Devices and connectivity
Calculate per person: phone, cover, SIM card with data, charger or solar panel, replacement of 25 to 30% each year. Choose one or two models, and test them for a month. An application with 8 MB of media and daily synchronisation needs little data. An update with 60 MB of video for 5,000 phones is a budget line.

### Rollout in waves
Never start with everybody. A wave has 150 to 300 people, because this is what a team of trainers can support. After each wave there is a pause of two to four weeks with a report: active users, open cases, questions, errors. Then the next wave starts, or it does not.

::diagram flow | Rollout of Healthy Villages
Pilot with 60 users > Criteria reached?
Criteria reached? > Wave 1 with 250 users: yes
Criteria reached? > Pilot with 60 users: no, correct first
Wave 1 with 250 users > Support works?
Support works? > Waves 2 to 8 with 300 users: yes
Support works? > Wave 1 with 250 users: no, wait
Waves 2 to 8 with 300 users > Normal operation: handover to the districts
* Criteria reached?: Numbers that were written down before the pilot.
* Normal operation: Most of the money is needed here.
::

::steps Decide about the hosting
1. Collect the legal texts about health data, and mark the exact sentences.
2. Estimate the users for the next three years.
3. List the people who can operate Linux, databases and backups today, with their names.
4. Calculate the cloud subscription for three years.
5. Calculate servers, people, training, second location and external support for three years.
6. Write the risks of both ways next to the numbers.
7. Let the responsible institution decide, and write down the reasons.
8. Plan the way back: how do you move the data if the decision was wrong?
::

::lab commcare-rollout

::example The generator on the second floor
A ministry installs CommCare on two servers in its own building. The installation succeeds. In the rainy season the power fails twice a day, and the generator needs 40 seconds. The batteries of the servers are old. After the third hard stop, a database does not start any more. The restore works, but the last nine days are missing, because the backup disk was full. The ministry then moves the system to the national data centre and pays for two more administrators. The minister says: "We bought a car and forgot the driver."
::

::exercise Compare the cost
Programme with 2,000 users. Cloud: assume a yearly subscription of 30,000 dollars for all users and functions. Own installation: servers and network 1,400 dollars per month, two administrators with 1,800 dollars per month each, training and external support 12,000 dollars per year, second location 400 dollars per month. What is the cost per year and per user and month? What is not in the calculation?
::answer
Cloud: 30,000 per year = 1.25 dollars per user and month. Own installation: servers 16,800 + administrators 43,200 + support 12,000 + second location 4,800 = 76,800 per year = 3.20 dollars per user and month. Not included: the first installation, the risk of a failure, the knowledge that stays in the country, the legal requirement, and other systems that could share the same team and servers. With ten systems on the same infrastructure, the own team becomes cheaper for each one. The prices here are invented. Ask for a real offer.
::

::check
? Which configuration does the documentation recommend for a small start with planned growth?
* Two servers
- One laptop
- Containers in production
> It is easier to grow from two servers than from one.

? Why do you roll out in waves?
* Support and correction are possible before the next group starts
- Phones are cheaper in groups
- The server allows only 300 users
> Each wave uses the lessons of the last one.
::

::summary
- Decide about hosting with the law, the people and the total cost.
- An own installation needs a team, a second location and tested backups.
- Phones, data and replacement are a yearly cost.
- Roll out in waves with written criteria.
::

::read commcare-cloud, commcare-help, ubuntu, who-diig

@quiz
? Which people should have the role administrator in a project space?
* Few named persons with a second factor, and a deputy
- Everybody who asks
- All supervisors
- Only the company that built the application
> The role can change everything.

? Which statements about an own installation are correct?
* It needs people for updates, backup and security
* Its parts include several databases and background services
- It runs without any work after the installation
- Containers are recommended for production
> The documentation recommends containers for development only.

? A partner needs data for a study. What do you give?
* An approved export without identifying data, limited to the question
- An administrator account
- The complete database
- The phone of a health worker
> Give the least that answers the question.

? The first wave has 250 users. 38% do not synchronise in the third week. What do you do?
* Stop the next wave, find the reasons and correct them
- Start the next two waves at once
- Change the definition of "active"
- Remove the 38% from the report
> The problem would grow with every wave.

? 2,400 phones, 28% are replaced each year. How many new phones do you need per year?
# 672
> 2,400 × 0.28 = 672. Without this line in the budget the programme slowly disappears.

? Two-factor authentication makes regular reviews of the user list unnecessary.
= false
> A person who has left still has the second factor.

@module Lead the programme
Technology is the smaller part. You plan the work, the money and the future.

@lesson Project management for CommCare programmes | 45 | Project Management
obj:
- Plan a project with roles, milestones and decisions
- Work in short cycles with the users
- Manage requests, risks and suppliers

### The team

| Role | Task | Typical mistake |
|---|---|---|
| Programme owner | Decides about goals and priorities | Is asked only at the end |
| Project manager | Plan, budget, risks, communication | Manages only the software |
| Clinical lead | Content, decision tables, signatures | Has no time for tests |
| Application builder | Structure, forms, cases, release | Works alone |
| Data and M&E officer | Indicators, exports, quality | Joins after the start |
| Trainer and support | Training, help desk, feedback | Is not told about changes |
| Health workers | Try, complain, improve | Are "informed" instead of asked |

One person can have two roles. But builder and tester should never be the same person.

### Short cycles
Do not write 80 pages of requirements and wait for eight months. Work in cycles of two weeks: choose the most important task, build it, show it to three health workers, correct it. After six weeks you have something that people can use. What they say then is worth more than each document.

### Requests
After the start, wishes arrive every day. Without order, the loudest wins. Keep one list with: request, who, reason, number of users, effort, decision, date. A small group decides every two weeks. "No" and "later" are decisions too, but tell the person the reason.

### Milestones with evidence
"The application is finished" is not a milestone. "Ten health workers in Kora completed 100 visits, and 95% were correct" is one. Write the evidence next to each milestone.

### Risks
List the ten largest risks with probability, effect, measure and owner. In almost every programme these are among them: late payment of health workers, change of a key person, new guideline during the rollout, phones that disappear, a second system from another donor for the same people.

### Suppliers
If a company builds the application, write into the contract: the project space, the application, the data and all documents belong to you; at least two of your people are administrators; training of your builders is part of the delivery; every release has a test report; what happens at the end of the contract.

::diagram flow | One cycle of two weeks
Request list > Choose three tasks: small group
Choose three tasks > Build and test
Build and test > Show to three health workers
Show to three health workers > Correct
Correct > Release to the pilot group
Release to the pilot group > Request list: new insights
* Show to three health workers: The most valuable hour of the cycle.
::

::steps Start a project in the first month
1. Visit four health workers and spend a day with each one.
2. Write the problem and the goal on one page, with one number.
3. Name the roles and the people, with the hours per week.
4. Collect the rules: guideline, law, existing registers, other systems.
5. Choose the smallest useful part for the first version.
6. Plan three cycles of two weeks, and invite the health workers for the demonstrations.
7. Open the lists for requests, risks and decisions.
8. Agree on the criteria for the end of the pilot.
::

::example The feature that nobody missed
The donor wants a map with all households. It costs six weeks. In the demonstration, a health worker says: "I know where my neighbours live. But I cannot see who missed the last visit." The team shows both wishes to the programme owner with the effort: six weeks for the map, two days for the list. The list is built first. After three months nobody asks for the map any more.
::

::exercise Prioritise
Four requests: (a) a new logo on the start page, director, half a day. (b) The next visit is not calculated after a missed visit, 40 health workers, one day. (c) A form for a new study, one partner, four weeks. (d) A shorter visit form, 600 health workers, one week. In which order do you work, and what do you tell the others?
::answer
(b) first, because it is an error that hides women from the list. (d) second, because it saves time for 600 people in every visit. Example: two minutes × 25 visits × 600 people = 500 hours per week. (a) can be done together with the next release, because it needs only half a day and creates trust with the director. (c) needs a decision of the programme owner: what does the study bring to the programme, who pays, and does it make the visits longer? Tell each person the decision, the reason and the date of the next review.
::

::check
? What is a good milestone?
* Ten health workers completed 100 visits, and 95% were correct
- The application is almost finished
- The meeting took place
> It contains evidence that everybody can check.

? Who decides about the order of requests?
* A small group with the programme owner, with clear criteria
- The person who calls most often
- The builder alone
> The decision and the reason are written down.
::

::summary
- Give every role a person and enough time.
- Work in short cycles and show the result to health workers.
- One list of requests with criteria prevents chaos.
- Contracts secure ownership, access and knowledge.
::

::read digital-principles, who-diig, commcare-academy

@lesson Sustainability | 45 | Sustainability
obj:
- Calculate the total cost of ownership over five years
- Build knowledge and ownership in the institution
- Plan the end: replacement, export and archive

### What sustainable means
A programme is sustainable when it continues to work after the project has ended: the people are paid, the phones are replaced, the application follows the guideline, and the institution can decide about it without asking a partner. Technology is only one of five legs: **people, money, governance, technology, use**.

### Calculate five years
Include everything: subscription or servers, phones and replacement, data and electricity, salaries of the team, training and refreshers, support, travel, changes, translation, a reserve of 10%. Then divide by the number of users and by the number of people served. "0.60 dollars per person and year" is a number that a finance ministry can discuss. "427,000 dollars for software" is not.

Then compare with the present way: printing and transport of registers, days for reports, wrong orders. Be honest about what really becomes cheaper. Many benefits are better care and not saved money.

### The path of the money
Write for each year who pays: donor, ministry, district, insurance. The share of the institution grows step by step, for example 10%, 30%, 60%, 100%. If the budget of the ministry is planned in March for the next year, your request must be ready in February.

### Knowledge
- At least three people in the institution can change and release the application.
- At least one training per year is given by own trainers without a partner.
- The documents are on the platform of the institution, not on the laptop of a consultant.
- Connect with others: the forum of CommCare, regional networks, neighbouring countries.

### Governance
A steering group meets every quarter, looks at five numbers and makes decisions. The digital health unit has the application on its list of national systems. The rules for data protection are signed.

### The end belongs to the plan
Every system ends one day. Plan it at the beginning: how do we export all data with its meaning, in which format, how do we test the export, who may read the archive, when is it deleted? Test a complete export once a year. A platform that you can leave is a platform that you can trust.

::diagram layers | Five legs of a sustainable programme
Use: Supervisors decide with the data | Health workers save time
People: Own builders | Own trainers | Deputies
Money: Five-year budget | Growing share of the institution
Governance: Steering group | Data protection | National list of systems
Technology: Known cost | Updates | Tested export
* Use: If nobody needs the data, no budget will save the programme.
::

::steps Write the sustainability plan
1. Calculate the cost for five years, line by line.
2. Divide it by users and by people served.
3. Write the source of the money for each year, and mark what is not yet promised.
4. List the ten most important tasks, and who does them today and in three years.
5. Plan the training of own builders and trainers with names and dates.
6. Fix the date of the budget request with the finance office.
7. Test a full export, and let another person open it.
8. Present the plan to the steering group, and repeat it every year.
::

::lab commcare-scale-plan

::example Year four
Healthy Villages loses its main donor in year four. The programme is prepared. The ministry pays the team since year two. The subscription is a line in the budget. The phones were the open point: 640 are needed each year. The district councils agree to pay them, because a report shows that the walking distance for reports has fallen from 40 to 8 kilometres per month and health worker. The programme shrinks a little, two functions are removed, and it continues. In the neighbouring country, a similar programme with better software ended in the same month as the project.
::

::exercise Cost per person
5,000 health workers, each cares for 700 people. Cost per year: subscription 60,000, phones and replacement 170,000, data and electricity 240,000, team of 12 people 260,000, training and support 180,000, reserve 90,000 dollars. What is the cost per health worker and month, and per person and year? How do you present it?
::answer
Sum: 1,000,000 dollars per year. Per health worker and month: 1,000,000 ÷ 5,000 ÷ 12 = 16.67 dollars. People served: 5,000 × 700 = 3.5 million, so 0.29 dollars per person and year. Present: "For 29 cents per person and year, every pregnant woman and child in four regions gets a reminded and documented visit. 24% of the cost is data and electricity, and 26% is our own team, which stays in the country." Then show what happens without it, and which part can be reduced if the budget is smaller, for example fewer functions or longer use of the phones.
::

::check
? Which sign shows that a programme can survive the end of a project?
* The institution can change, release and pay for it on its own
- It has the newest phones
- The partner has a long contract
> Independence is more than technology.

? Why should you test a complete export every year?
* You must be able to leave the platform and to keep the meaning of the data
- The server needs exercise
- The donor collects files
> An export that nobody can read is not an export.
::

::summary
- Sustainability stands on people, money, governance, technology and use.
- Calculate five years and the cost per person served.
- Train own builders and trainers, and plan the budget in time.
- Plan the end of the system from the beginning.
::

::read who-diig, digital-principles, global-goods, dpg

@quiz
? Which cost lines are often forgotten?
* Replacement of phones
* Electricity and mobile data for each health worker
- The price of the first ten phones
- The opening event
> They return every year.

? A builder and a tester are the same person. What is the risk?
* Errors are overlooked, because the person knows what the application should do
- The project becomes faster and better
- The server refuses the release
- There is no risk
> A second person tests with other eyes.

? Match the document with its question.
Request list == What do users wish, and what was decided?
Risk list == What could go wrong, and who acts?
Decision table == Which clinical rule does the application follow?
Five-year budget == Who pays for what, and when?
> Four short documents prevent most conflicts.

? The supplier is the only administrator of the project space. The contract ends in June. What do you demand now?
* At least two own administrators, all documents and a handover with training
- A discount
- A new name for the project space
- Nothing, the supplier will help later
> Ownership must be real and not only written.

? A programme costs 480,000 dollars per year and serves 1.6 million people. What is the cost per person and year in dollars?
# 0.30 | 0.3 | 0,30 | 0,3
> 480,000 divided by 1,600,000 = 0.30.

? The best time to plan the end of a system is the last month of the contract.
= false
> Export, format and archive belong into the first plan.

@exam
? Where is data shared between two applications?
* Inside the same project space, if both use the same case types and owners
- Between all project spaces
- Only through paper
- Never
> The project space is the wall around the data.

? Which owner is best for the cases of a village in a programme with many staff changes?
* The location of the village
- The first health worker as a person
- The administrator
- No owner
> The next person at the location sees all cases.

? What does the Data Export Tool do in the second run into a database?
* It fetches only new and changed data
- It deletes the old tables
- It exports everything again
- It sends SMS messages
> It remembers the last successful run.

? Which statements about the Case API v2 are correct?
* The largest page has 5,000 cases
* A link with the name next leads to the following page
- Property values can be numbers without quotation marks
- The server checks whether the owner exists
> Test with a phone whether the case is visible.

? Calculate: 7,500 changed cases, and your program reads pages of 500. How many requests are needed?
# 15 | fifteen
> 7,500 divided by 500 is 15.

? Forwarded messages fail with the status 401. What is the likely reason?
* The sign-in data for the other system is wrong or has expired
- The other system is switched off
- The case has no name
- The phone has no network
> Correct the connection settings, and send the messages again.

? Which way fits the monthly numbers for the national statistics?
* Aggregated values in a DHIS2 data set
- One event for each patient with the name
- A FHIR Patient resource
- A photo of the report
> Numbers for each place and month are enough.

? A mapping to FHIR says `gender` = `f`. What must be changed?
* The value must become female
- The element must become sex
- Nothing
- The resource must become Observation
> FHIR has a fixed list of codes for this element.

? A single server without a second one is a good choice for a national programme with 9,000 users.
= false
> It has no protection against a failure, and it is too small. The documentation names five or more servers for this size.

? Match the event with the first reaction.
Lost phone == Deactivate the account
Wrong mass import == Use the export from before to correct it
Failed forwarding == Read the answer of one message
Suspected data leak == Stop the access and inform the responsible person
> The first step limits the damage.

? Which facts belong into the contract with a supplier?
* The project space, the data and the documents belong to the institution
* The staff of the institution is trained
- The supplier alone knows the passwords
- The end of the contract is not mentioned
> The institution must be able to continue without the supplier.

? What is the strongest sign that a digital programme will continue?
* Supervisors and health workers use the data for daily decisions, and the budget is planned
- The application has many menus
- The logo is modern
- The first training was large
> Use and money keep a system alive.

@assignment From district to country | 100 | 20
Write the plan to bring a CommCare programme from one district to a whole region or country. Use a real programme if you have the permission, or the invented programme Healthy Villages with 5,000 health workers. Use no personal data.

Hand in: (1) the architecture of applications, project spaces, case types and owners, as a drawing with one page of reasons, (2) the plan for data: exports, database, check of completeness, three indicators, (3) one integration in detail: DHIS2 with a mapping table for three data elements, or a FHIR mapping for ten properties with a valid example, (4) an administration plan with roles, names or posts, deputies, keys and monthly tasks, (5) a risk list with at least ten risks and measures for security and operation, (6) the decision about hosting with a comparison of cost and risk, (7) the rollout in waves with criteria, trainers, devices and support, (8) the budget for five years and the cost per user and per person served, and (9) the plan for ownership, knowledge and the end of the system. Finish with a summary of one page for a minister or director. It must be understandable without technical words.

@rubric
- Architecture and cases | 20 | The structure fits the roles, locations own the cases, and growth is possible
- Data and integration | 25 | Exports are checked, the mapping is correct, and errors are handled
- Administration and security | 20 | Every responsibility has a post and a deputy, and exports are protected
- Rollout and support | 15 | Waves have criteria, and the support can answer the expected questions
- Cost and sustainability | 20 | Five years are complete, the cost per person is calculated, and the end is planned

@checklist Before a programme grows to the next region
- The application is built and tested outside the project space with real people
- Cases belong to locations, and a report shows villages without an active user
- Exports run automatically, and a daily check compares the numbers
- Every interface has an owner, a log and a weekly look at failures
- All locations have the identifier of the national system
- Web users have a second factor, and the list was reviewed this quarter
- The steps for a lost phone and a data leak were practised
- The criteria of the last wave were reached and are documented
- Trainers and support have enough people for the next wave
- Phones, data and electricity for the next year are paid
- At least three own people can change and release the application
- A complete export was tested, and somebody else could read it

@trainer
This course is for mixed teams. Invite the technical lead, the monitoring officer and the programme manager of the same programme together. Five days are enough for people with experience. The technical lessons on data and interfaces can be given in a parallel group, but bring everybody together for hosting, rollout and sustainability, because the decisions depend on each other.

The labs run in the browser and need no CommCare account. If you have a training project space, repeat the Case API lab with a real key of a service user, and delete the key together at the end of the day. For the discussion about hosting, invite somebody who operates servers in your country. Let the participants ask about nights, power and backups.

The strongest exercise is "Year four": announce on the third day that the donor has left, and ask each team to cut 40% of the budget in one hour. The teams must decide what the programme really needs. For the assessment, each team presents the one-page summary to a person who does not know CommCare. If this person can explain it to somebody else, the summary is good.

@glossary
- API key: A secret text with which a program signs in
- Case API: The interface for reading and writing cases
- CommCare Cloud: The tools and documentation for an own installation of CommCare HQ
- Connection Settings: The address and the sign-in for another system
- Data Export Tool: A program that copies data from CommCare into files or a database
- Data forwarding: CommCare sends new data to another system automatically
- DataSet Map: The connection of a report with a data set in DHIS2
- Downstream project space: A space that receives released content from another one
- External ID: The number of a case in your own system
- MOTECH: The integration layer inside CommCare HQ
- Shadow menu: A menu that shows the forms of another menu with own settings
- Total cost of ownership: All costs of a system over several years
- Upstream project space: The space in which content is built and released
- Wave: One group of users in a step-by-step rollout
