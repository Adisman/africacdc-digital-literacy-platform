@course ocga-301
academy: openclinic
code: OCG 301
level: 3
levelname: Level 3 · Hospital administration
title: OpenClinic GA Hospital Administrator
difficulty: Intermediate
version: OpenClinic GA 5 (pages and fields checked against the source code of release 5.213). Newer releases can add fields
reviewed: December 2026
tags: administration, users, permissions, services, beds, catalogue, insurance, laboratory catalogue, reports, audit
professions: admin, manager, hmis, itsupport
summary: Configure OpenClinic GA for a hospital, from user accounts and permissions to departments, beds, catalogues, prices, insurance, reports and audit trails.
description: This course prepares the person who runs OpenClinic GA in a hospital from the inside, without touching the server. You create users and profiles with least privilege, build the tree of departments with beds, maintain the catalogues of services, medicines, laboratory tests and clinical terms, define prices and insurance plans, produce reports, look after data quality, and read the logs of the system. Two simulators and a database laboratory let you practise with an invented hospital.
audience: Hospital administrators, application administrators, HMIS officers, heads of finance and laboratory who maintain catalogues, and implementation partners.
prereq: OCG 101; OCG 201 is recommended; Basic knowledge of how your hospital is organised and how it charges for services
icon: 🗂️

@intro
A hospital buys no software in a box. It adopts a system that must learn the hospital: its departments, its people, its prices, its laboratory tests and its words. In OpenClinic GA this learning happens in the setup pages. Nobody writes program code for it, but every decision has consequences for years.

In this course you are the application administrator of the invented Sefa District Hospital with 140 beds. You receive a list of 86 employees, 11 departments, 300 medicines, 74 laboratory tests and four insurance schemes. You learn in which order you enter them, who has to sign each list, and how you notice that something is wrong. The rule for all lessons: the administrator enters, but the **owner** of the list decides. The laboratory owns the tests, the pharmacy owns the medicines, and the finance office owns the prices.

@outcomes
- Create, change and close user accounts with a clear procedure
- Design user profiles with least privilege and test them
- Build the tree of departments, services and beds
- Maintain the catalogue of health services with prices and insurance rules
- Maintain clinical terms, medicines and laboratory analyses with standard codes
- Produce reports and check their numbers
- Read access and error information, and react to findings
- Solve common problems of users in a systematic way

@competencies
- Separates the technical entry of data from the decision about it
- Documents every change of the configuration with date, reason and owner
- Protects patients and staff by careful permissions
- Tests a change before the whole hospital uses it

@module People and structure
Who works here, what may they do, and where do they work?

@lesson User accounts from the first to the last day | 35 | User Management
obj:
- Create an account for a new employee
- Handle changes of the role, absence and departure
- Set password rules that people can follow

### A user is a person first
In OpenClinic GA a user account belongs to a person in the database. You register the employee as a person, as you register a patient, and mark the person as staff of the health facility. Then you open **System > Permissions** and choose *Permissions for …* with this name. On this page you give the account its data:

| Field | Meaning |
|---|---|
| User profile | The role with its permissions |
| Applications | Which application the person uses |
| Default page | The page after the sign-in, for example the list of the ward |
| Service | The department in which the person works |
| Alias | A short sign-in name in addition to the number |
| Language | Language of the screens |
| Default wicket | The cash desk of a cashier |
| System administrator | Full power. Only for two or three people |
| Final author for clinical documents | May close documents as the responsible author |

A staff member can also be a patient of the same hospital. The clinical record of a colleague is as confidential as any other. Agree on this rule before the first case.

### The life of an account
1. **Request**: the head of the department fills in a short form: name, profession, department, role, first day, last day if known.
2. **Create**: the administrator creates the account. The first password is random, and must be changed at the first sign-in.
3. **Change**: a nurse moves to the pharmacy. The old role is **removed** and the new one is given. If roles are only added, people collect power over the years.
4. **Pause**: long leave or training. Block the account.
5. **End**: on the last working day the access ends. The record of the person and all signed documents stay.

### Password rules
In **System > Setup > Password administration** you choose the minimum length, whether letters, numbers, capital and small letters or special characters are needed, how many old passwords cannot be used again, after how many days a password expires, and how many days before the user is warned.

Long is better than complicated. Twelve characters that a person can remember are safer than `Xy7!` on a yellow note at the screen. If people must change the password every month, they write `Sefa1`, `Sefa2`, `Sefa3`.

### No shared accounts
"Ward2 / ward2" is comfortable and dangerous. If a dose was changed at 02:14 by "ward2", nobody can ask why. Each person has one account, also the night nurse, the student and the locum doctor.

::diagram flow | The life of a user account
Request signed by the head > Person registered
Person registered > Account with one role
Account with one role > First sign-in: new password
First sign-in > Role changes: old role removed
Role changes > Blocked: long leave
First sign-in > Closed on the last day
Blocked > Closed on the last day
* Request signed by the head: No signature, no account.
* Closed on the last day: Documents and logs stay.
::

::steps Create an account
1. Check the signed request and the identity of the employee.
2. Search the person. Many employees already have a patient record. Do not create a second one.
3. Complete the personal data, and mark the person as staff.
4. Open **System > Permissions > Permissions for …**.
5. Choose the user profile, the service, the default page and the language.
6. Do not tick *System administrator*.
7. Set a random first password, and give it to the person directly, not by a group message.
8. Watch the first sign-in and the change of the password. Write the date on the request, and file it.
::

::example Eleven former colleagues
At the first quarterly check, the administrator of Sefa compares the 86 active accounts with the list of the human resources office. Eleven people have left the hospital. One of them left eight months ago and has signed in three times since then, always on Sunday evening. She worked in a private clinic and looked for patients whom she knew. She meant no harm, but it was a breach of confidentiality. Since then the exit form of the hospital has one more line: "Account closed on … by …". Without this line, no last salary is paid.
::

::exercise Decide
What do you do? (a) The director calls: "My nephew helps in the laboratory for two weeks. Give him my password." (b) A nurse changes from surgery to the pharmacy. (c) A clinician goes on maternity leave for four months. (d) A student forgets the password for the third time this week.
::answer
(a) Explain that each person needs an own account. Create one with the role "laboratory, entry without validation" and an end date in two weeks. If the nephew is not allowed to work with patient data, there is no account. (b) Remove the profile *nurse* and give *pharmacist assistant*. Change service and default page. (c) Block the account for the time, and tell who reads her open results. (d) Check the identity, set a new random password, and find the reason. Perhaps the rules are too complicated, or somebody else uses the account.
::

::check
? A nurse moves to the pharmacy. What do you do with the old role?
* Remove it, and give the new one
- Keep both for ever
- Delete the person
> Otherwise people collect permissions.

? What happens to signed documents when an account is closed?
* They stay, with the name of the author
- They are deleted
- They move to the next user
> A record without an author has no value.
::

::summary
- A user account belongs to a person who is registered in the system.
- Accounts are requested, created, changed, paused and closed with a signature.
- Roles are replaced and not collected.
- Long passwords and personal accounts protect patients and staff.
::

::read ocga-code, nist-csf, owasp

@lesson Roles and permissions | 40 | Roles and Permissions
obj:
- Design user profiles from real tasks
- Give the smallest set of permissions that works
- Test a profile before you use it

### User profiles
A **user profile** is a role: nurse, clinician, laboratory technician, cashier. In **System > Permissions > User profile** you see a long list of screens. For each one you can allow four actions: *view, add, edit, delete*. A user gets a profile, and with it all its permissions.

### From the task to the profile
Do not begin with the list of screens. Begin with the work:

| Task of a ward nurse | View | Add | Edit | Delete |
|---|---|---|---|---|
| Vital signs | ✓ | ✓ | ✓ | – |
| Care plan | ✓ | ✓ | ✓ | – |
| Prescriptions | ✓ | – | – | – |
| Laboratory results | ✓ | – | – | – |
| Encounter: transfer | ✓ | ✓ | ✓ | – |
| Invoice | – | – | – | – |
| Setup | – | – | – | – |

**Least privilege** means: everything that the task needs, and nothing more. *Delete* is almost never needed in clinical work. Corrections are made with *edit*, and the history stays.

### Separate duties
Some pairs do not belong into one hand:

- create an invoice **and** cancel it
- receive medicines **and** correct the stock
- enter a laboratory result **and** do the final validation, if there are enough people
- manage users **and** delete the entries of the access log

If the hospital is small and one person must do both, a second person checks the list of these actions every week.

### System administrator
This tick opens everything. Give it to two people, so that one can be on leave. These people need a second, normal account for the daily work. Nobody reads e-mails or enters vital signs with an administrator account.

### Test with the eyes of the user
After each change you sign in with a **test user** that has this profile. Try three things that must work, and three things that must not work. A profile that was never tested is a guess.

::diagram tree | Profiles of a hospital
OpenClinic GA
  Care
    Clinician: writes, prescribes, signs
    Nurse: vital signs, care plan, transfer
    Midwife: nurse and delivery room
  Services
    Laboratory entry
    Laboratory validation
    Pharmacist
  Office
    Registration
    Cashier
    Finance: prices and invoices
  Support
    Reports only
    Administrator: users and setup
* Reports only: Sees numbers without names.
* Administrator: Two people, with a second account for daily work.
::

::video v-oc-perm

::steps Design and test a profile
1. Spend one hour with the person in the real workplace, and write a list of the tasks.
2. Write for each task: view, add, edit, delete.
3. Let the head of the department sign the table.
4. Create the profile, or copy a similar one, and set the permissions.
5. Give it to a test user in the training system.
6. Try three allowed and three forbidden actions, and write the result.
7. Give the profile to one real person for one week, and collect what is missing.
8. Give it to the whole group. File the table with the date.
::

::lab ocga-permissions

::example The cancelled invoices
In June, 63 invoices were cancelled at the cash desk of Sefa. In May there were 9. The same cashier created, received the money, and cancelled. The profile *cashier* had the right to delete, because "sometimes there is a mistake". The hospital changes the profile. A cancellation is now requested by the cashier and done by the finance officer. In July there are 7 cancelled invoices. Nobody had to prove anything. The system simply no longer allows it.
::

::exercise Build a profile
Write the permissions for the role *pharmacist* for these screens: active prescriptions, delivery on prescription, receive products, correct the stock, prices, laboratory results, clinical notes, users. Which duties do you separate?
::answer
Active prescriptions: view. Delivery on prescription: view, add. Receive products: view, add. Correct the stock: view only. The correction is made by the head of the pharmacy after a count with two people. Prices: view. Laboratory results: view only for the results that are needed for the dose, for example kidney function, after the decision of the hospital. Clinical notes: view of allergies and diagnosis, not necessarily all documents. Users: nothing. Separate: receiving and correcting the stock, and ordering and receiving for expensive products.
::

::check
? Which action does a nurse almost never need?
* Delete
- View
- Add
> Corrections are made with edit, and the old version stays in the history.

? How do you know that a profile works?
* You sign in with a test user and try allowed and forbidden actions
- You wait for complaints
- You ask the director
> A test takes ten minutes.
::

::summary
- A user profile lists for each screen: view, add, edit, delete.
- Begin with the tasks and not with the screens.
- Separate duties that control each other.
- Test each profile with three allowed and three forbidden actions.
::

::read ocga-code, nist-csf, owasp

@lesson Departments, services and beds | 40 | Department Configuration; Facility Configuration; Service Configuration
obj:
- Build the tree of services
- Configure the important fields of a service
- Create beds that match reality

### The tree
The page **System > Setup > Service administration** contains the structure of the hospital as a tree. Every service has an **ID** and a **parent ID**. The top is the hospital. Below it are departments, and below these are wards, clinics, stores and rooms.

`SEFA` → `SEFA.MED` Internal medicine → `SEFA.MED.W1` Ward 1

Choose IDs with a system, and never change them later. All old encounters point to them. The description can change at any time.

### Important fields

| Field | Why it matters |
|---|---|
| ID, parent ID | Place in the tree |
| Description | The name that the users see, in each language |
| Type of service | For example inpatient, outpatient, laboratory, pharmacy |
| Number of beds | The basis of the bed occupation |
| Accepts visits | The service appears when you open a visit |
| Default service stock | From which store the ward gets its medicines |
| Default health service invoiced for hospital stay | What a day in this ward costs |
| Automatic closure after number of admission days | Closes forgotten admissions |
| Cost center | For the accounts |
| DHIS2 code | The name of this service in the national system |
| Inactive | Hides a closed service and keeps its history |

### Beds
In **Bed administration** each bed belongs to a service and has a name, a location and a priority. Use names that hang on the wall: "W1-07". If the ward writes "Window left" on paper and the system says "Bed 7", errors begin. The system refuses the same bed name twice in one service.

Count again when the ward changes. A bed in the corridor that is used every night is a bed. If it does not exist in the system, the occupation is wrong, and the ward cannot prove that it needs more space.

### Do not delete
A closed ward gets the tick *Inactive*. If you delete a service or a bed with a history, old records lose their place.

::diagram tree | The service tree of Sefa District Hospital
Sefa District Hospital
  Outpatient department
    General clinic
    Diabetes clinic
    Dental clinic
  Inpatient department
    Medical ward: 40 beds
    Surgical ward: 36 beds
    Maternity: 30 beds
    Children: 34 beds
  Support
    Laboratory
    Radiology
    Central store
    Hospital pharmacy
* Outpatient department: Accepts visits.
* Medical ward: 40 beds, and each one has a name on the wall.
::

::video v-oc-setup

::steps Add a new ward
1. Get the decision of the management with name, opening date, number of beds and cost center.
2. Choose the ID after the rules of your tree.
3. Create the service with parent, description, type and number of beds.
4. Set the default stock, the invoiced stay and the DHIS2 code.
5. Create the beds with the names on the wall.
6. Add the service to the profiles and people who work there.
7. Test in the training system: admission, transfer, medicine from the default stock, invoice.
8. Do the same in the real system, and compare the bed list with the ward on the first morning.
::

::lab ocga-configuration

::example 112% occupation
The monthly report says that the maternity of Sefa had an occupation of 112%. The ministry asks whether this is an error. It is not. The ward has 30 beds in the system, and nine additional mattresses in the corridor. The mothers were documented in "bed 31" to "bed 39", which a kind administrator had added, but the number of beds of the service was still 30. The hospital registers the mattresses as extra beds with an own name, and the occupation becomes honest: 86% of 39 places, with nine places that are not a bed. With this number the hospital gets a second maternity ward.
::

::exercise Build the branch
Sefa opens a "Mother and child house" with three parts: antenatal clinic (no beds), maternity (30 beds) and neonatal unit (12 cots). The maternity moves from the surgical department. Draw the branch with IDs, and decide what happens to the old maternity.
::answer
`SEFA.MCH` Mother and child house, parent `SEFA`. Below: `SEFA.MCH.ANC` antenatal clinic, accepts visits, 0 beds. `SEFA.MCH.MAT` maternity, 30 beds. `SEFA.MCH.NEO` neonatal unit, 12 beds. The old service `SEFA.SUR.MAT` gets *Inactive* on the day of the move. Its history stays. Patients who are in the ward on this day get a transfer to the new service and bed, with the same encounter. Changing the parent ID of the old service would also be possible, but then all old reports of the surgical department change. Ask the statistics office which way they need.
::

::check
? A ward closes. What do you do in the system?
* Tick Inactive
- Delete the service
- Rename it to "empty"
> The history of the patients needs the service.

? Which field shows the ward from which store the medicines come?
* Default service stock
- Cost center
- Sequence
> Without it, the pharmacy sees a request without a store.
::

::summary
- The hospital is a tree of services with an ID and a parent ID.
- Fields such as beds, visits, stock, cost center and DHIS2 code have consequences in other modules.
- Beds have the same name on the wall and on the screen.
- Closed services become inactive and are not deleted.
::

::read ocga-code, ocga-project, dhis2-docs

@quiz
? Which information belongs into a request for a user account?
* Name and profession
* Department and role
* First day, and last day if known
- The password that the person wants
- The salary
> The administrator needs a decision, not a wish.

? Match the field with its effect.
User profile == Permissions of the account
Default page == The page after the sign-in
Default wicket == The cash desk of the cashier
Service == The department in which the person works
> These fields are on the page Permissions for the person.

? A cashier may create and cancel invoices. What is the problem?
* One person controls both steps
- The invoice becomes too long
- Nothing
- The printer
> Separate duties that control each other.

? The profile was changed. What do you do next?
* Test it with a test user: allowed and forbidden actions
- Inform the ministry
- Delete the old users
- Nothing
> Ten minutes of testing prevent a bad night.

? A bed exists in the ward but not in the system. What is the consequence?
* The bed occupation and the lists are wrong
- The patient cannot sleep
- The server stops
- None
> Reality and system must match.

? You should delete a service when it is closed.
= false
> Mark it as inactive. Old encounters need it.

@module Catalogues and prices
Good lists make daily work fast and reports true.

@lesson Health services, prices and insurance | 45 | Catalog Management
obj:
- Maintain the catalogue of health services
- Set prices, coverage plans and insurance rules
- Change a price without damaging old invoices

### The catalogue of services
In OpenClinic GA a **prestation** (health service, activity) is everything that can be recorded and charged: a consultation, a blood count, a dressing, a day in the ward. Each one has a code, a description, a type, a category, a **default price**, a nomenclature code, an invoice group, and optional codes for ATC and DHIS2. You find it in **System > Setup**, *Activity administration*.

Not every service costs money. A free vaccination also needs an entry, with price zero. Otherwise nobody can count it.

### Who pays?
Three pages work together:

| Page | What it defines | Example |
|---|---|---|
| Health insurers | The organisation with its **coverage plans**: insurer share and patient share | Community insurance, plan A: 90% / 10% |
| Tariffs | A special price of a service for a plan | Blood count for plan A: 2,000 instead of 3,000 |
| Insurance rules | How often a service is covered | One HbA1c test per 90 days |

For an insurer you can also decide which data are mandatory, for example the number of the member, and whether an agent must approve the service.

A calculation: a consultation costs 5,000. Plan A pays 90%. The insurer pays 4,500 and the patient pays 500. Without insurance the patient pays 5,000.

### Changing a price
A price belongs to a date. Agree on the first day, tell the cash desk and the public, and change it after the last invoice of the day before. Invoices that are already closed do not change. A service that is no longer offered becomes *inactive*, and is not deleted.

### The owner decides
The administrator never invents a price. The finance office signs a list with service, old price, new price and date. A second person compares the list with the screen after the entry. Take ten random services, and the five most frequent ones.

::diagram flow | From the service to the invoice
Service recorded > Default price
Default price > Tariff of the plan?: insured patient
Tariff of the plan? > Rule: still covered?
Rule > Shares calculated: insurer and patient
Default price > Patient pays all: no insurance
Shares calculated > Patient invoice
Shares calculated > Invoice to the insurer
* Rule: For example once in 90 days.
* Shares calculated: 90% and 10% in plan A.
::

::steps Change prices safely
1. Get the signed list with old price, new price and first day.
2. Make a backup, and write down who does the change.
3. Enter the new prices in the training system, and calculate three invoices by hand.
4. On the evening before the first day, enter the prices in the real system.
5. Let a second person compare ten random and the five most frequent services.
6. Look at the first three invoices in the morning, together with the cashier.
7. Hang the new list at the cash desk.
8. File the list with both signatures.
::

::example A zero too many
A blood count costs 3,000. On Monday it costs 30,000. The cashier trusts the screen, and 14 patients pay ten times too much. Three others leave without the test. On Tuesday a laboratory technician hears it by chance. The hospital returns the money, and finds the three patients by telephone. The new rule: a second person checks every price list, and the cashier has a printed list with the 30 most frequent services. The system believes everything that we type.
::

::exercise Calculate
A delivery costs 40,000, and one day in the ward 6,000. The mother stays two days. Her plan B pays 75% of the delivery and 50% of the stay. How much does the insurer pay, and how much does she pay? What happens if the plan covers only one day?
::answer
Delivery: insurer 30,000, patient 10,000. Stay: 2 × 6,000 = 12,000, insurer 6,000, patient 6,000. Total: 52,000, insurer 36,000, patient 16,000. If only one day is covered: the insurer pays 50% of 6,000 = 3,000 for the first day. The patient pays 3,000 plus the full 6,000 for the second day = 9,000. Total for the patient: 19,000. Tell the family **before** the second night, not at the cash desk.
::

::check
? Why does a free vaccination need an entry in the catalogue?
* Because it must be counted
- Because it costs money
- It does not need one
> What is not recorded does not exist in the report.

? A test is covered once in 90 days. Where do you define this?
* In the insurance rules
- In the name of the test
- In the bed administration
> Rules contain the service, the quantity and the number of days.
::

::summary
- The catalogue contains everything that is recorded, also free services.
- Insurers have coverage plans, tariffs and rules.
- Prices change on a date, with a signed list and a second person.
- Services become inactive and are not deleted.
::

::read ocga-code, ocga-project, openlmis

@lesson Clinical terminology and medication catalogue | 40 | Clinical Terminology; Medication Catalogs
obj:
- Explain which terminologies the system contains
- Support clinicians with quick lists
- Build a medication catalogue with standard codes

### Words with a code
OpenClinic GA contains the classifications ICD-10 and ICPC-2, and a thesaurus that connects everyday words with codes. The project also names SNOMED CT, LOINC for laboratory tests, ATC for medicines and RxNorm for the check of interactions. Some of these have a licence. Clarify in your country who may use SNOMED CT.

The code is for the computer, and the word is for the person. Your task as an administrator is to make the correct choice the fastest one.

### Quick lists
Clinicians can collect their most frequent diagnoses in **My Diagnoses**, and a service can have an own list. 40 good entries cover most of the visits of an outpatient clinic. Build the list from data: which diagnoses had the last 2,000 visits? Then let the head of the department decide.

### The medication catalogue
A product needs:

| Field | Example | Why |
|---|---|---|
| Name with strength and form | Amoxicillin 250 mg/5 ml, suspension | The nurse must recognise the bottle |
| Unit | millilitre, tablet, vial | Stock and dose use it |
| Units per package | 100 | Prevents errors at the reception |
| Category | Antibiotics | Search and reports |
| ATC code | J01CA04 | Comparison with other hospitals |
| RxNorm code | number | Warning about interactions |
| Price | per unit | Invoice |

Use the generic name first, and the brand in brackets. "Panadol" in one entry and "Paracetamol 500" in another one are two products for the computer, and the double dose is not found.

### One list for one country
The national list of essential medicines is the best beginning. If your ministry has a master list with codes, use it. A hospital that invents own codes builds a wall between itself and the national supply chain.

### Look-alikes
Some names look the same: *dopamine* and *dobutamine*. Write the difference in capital letters, for example `DOPamine` and `DOBUTamine`, and do not put them next to each other in a quick list.

::diagram layers | Lists that support care
Diagnosis: ICD-10 | ICPC-2 | Thesaurus
Laboratory: LOINC code | Unit | Reference values
Medicines: ATC code | RxNorm code | National list
Local: My Diagnoses | List of the service | Look-alike names
* Diagnosis: The word for the person, the code for the computer.
* Medicines: Generic name, strength and form.
::

::steps Add a new medicine
1. Get the decision of the medicines committee.
2. Search for the generic name, the brand and the spelling mistakes. Does it exist already?
3. Enter the name with strength and form, the unit and the units per package.
4. Add category, ATC code and, if available, the RxNorm code.
5. Let the pharmacist check the entry with the box in the hand.
6. Set stock, levels and price together with the pharmacy and the finance office.
7. Write a test prescription in the training system, and read the warnings.
8. Tell the clinicians, and remove or deactivate the old product.
::

::example Seven times paracetamol
A search for "para" at Sefa shows: Paracetamol 500, PARACETAMOL 500MG, Panadol, Paracétamol cp, paracetamol syrup, Paracetamol sirop 120, and Para inj. Seven entries, four stocks, and nobody knows how much there is. The pharmacist and the administrator need two evenings. Three products stay: tablet 500 mg, suspension 120 mg/5 ml and injection 1 g. The others become inactive, and their stock is moved after a count. The order for the next quarter becomes 30% smaller, because the hospital had more than it knew.
::

::exercise Clean the list
You find four entries: "Amox 250", "Amoxicillin 250 mg caps", "Amoxicillin susp", "AMOXI 250/5". What do you ask, and which entries remain?
::answer
Ask the pharmacist to show the four packages. Probably there are two products: a capsule with 250 mg and a suspension with 250 mg in 5 ml. Remaining: "Amoxicillin 250 mg, capsule" (unit capsule, ATC J01CA04) and "Amoxicillin 250 mg/5 ml, suspension" (unit millilitre, ATC J01CA04). For the others: count the stock, transfer it with a reason to the correct product, look for active prescriptions and change them, and then deactivate the entries. Do not delete. Old deliveries need the name.
::

::check
? Why should a product have an ATC code?
* It can be compared and grouped across hospitals and languages
- It makes the tablet cheaper
- It is the expiry date
> The name changes with the language, the code does not.

? How do you build a quick list of diagnoses?
* From the most frequent diagnoses of the clinic, checked by the head of the department
- From the first 40 codes of the book
- From the wish of the administrator
> Data proposes and the owner decides.
::

::summary
- Terminologies connect words and codes, and some need a licence.
- Quick lists make the correct choice the fastest.
- Products have generic name, strength, form, unit, package and codes.
- Duplicates are cleaned with the pharmacist and not alone.
::

::read icd11, loinc, snomed, ocl

@lesson The laboratory catalogue | 40 | Laboratory Catalogs
obj:
- Configure an analysis completely
- Define reference and alert values by age and sex
- Group analyses in profiles

### One analysis, many fields
In **System > Setup > Lab analysis management** each test has its own entry:

| Field | Example for haemoglobin |
|---|---|
| Code | HB |
| LOINC code | 718-7 |
| Analysis group, section | Haematology |
| Type, sample | Blood |
| Unit | g/dl |
| Editor | Numeric |
| Reference values | by age and gender |
| Alert value | set by the hospital |
| Activity code | connection to the price |
| DHIS2 code | if the ministry asks for it |
| Unavailable | tick when there are no reagents |

The **editor** decides how a result is entered: text, numeric, list, radio buttons, antibiogram or a calculated value. Choose *list* for "positive, negative, invalid". Free text gives you "pos", "POS", "positif" and "+", and nobody can count.

### Reference values
A haemoglobin of 11 g/dl means something else for a man, a pregnant woman and a baby. Enter the values by age and gender. They come from your laboratory, its method and its analyser, and are signed by the head of the laboratory. Do not copy them from the internet, and not from this course.

### Alert values
The alert value starts a call. If it is too sensitive, the ward gets ten calls a night and stops listening. If it is too weak, somebody dies. The medical director and the laboratory decide together and check it after three months.

### Profiles
A **profile** is a group of analyses that are ordered together: "blood count" or "kidney". Keep profiles small. A profile "everything" with 22 tests costs money, blood and reagents, and nobody reads the results.

### Codes connect
The LOINC code is the name of the test for other systems. An analyser or a central laboratory sends a result with a code, and the system finds the test. Without a code, somebody types it again.

::diagram flow | How a new test comes into the catalogue
Decision of the laboratory > Code, unit and editor
Code, unit and editor > Reference values: by age and gender
Reference values > Alert value: with the clinicians
Alert value > Price and activity code
Price and activity code > Test with five samples
Test with five samples > Visible for the clinicians
Test with five samples > Code, unit and editor: error found
* Reference values: From your method and your analyser.
* Test with five samples: Order, result, both validations, print, invoice.
::

::steps Add a new analysis
1. Get the form from the laboratory: name, method, sample, unit, reference and alert values.
2. Search the LOINC code with component, sample and unit. Let the laboratory confirm it.
3. Create the analysis, and choose the editor.
4. Enter the reference values by age and gender, and the alert value.
5. Connect the activity code, so that the test appears on the invoice.
6. Put the analysis into a profile, if this makes sense.
7. Test with five invented patients: a man, a woman, a pregnant woman, a child, a baby.
8. Let the head of the laboratory sign, and tell the wards.
::

::example Glucose in two units
The old analyser of Sefa measures glucose in mg/dl, the new one in mmol/l. Both use the same analysis in the system, with the unit mg/dl. On the first day a value of 5.6 appears, normal in mmol/l, and the nurse reads: 5.6 mg/dl, a terrible hypoglycaemia. She gives sugar to a healthy patient, which is not dangerous. The opposite would have been. The laboratory now has two analyses with two codes for one week, and then only one unit for the whole hospital.
::

::exercise Configure
Configure the test "HIV rapid test" on paper: editor, options, reference value, alert value, special protection. And what is different for "potassium"?
::answer
HIV rapid test: editor list, options "negative; positive; invalid". Reference value: negative. No free text, because comments could reveal too much. The result follows the national testing algorithm with a second test, so one positive result is not a diagnosis. Protection: limited visibility, only for the people who need it, and no telephone call with the result across the corridor. Potassium: editor numeric, unit mmol/l, reference values by age, a low **and** a high alert value that start a call, and a comment "sample haemolysed", because it changes the value.
::

::check
? Which editor do you choose for "positive, negative, invalid"?
* A list with fixed options
- Free text
- Numeric
> Only fixed options can be counted.

? Who decides the reference values?
* The head of the laboratory, for the own method
- The administrator
- The first page of a search engine
> Values depend on the method and the people.
::

::summary
- An analysis needs code, unit, editor, reference values, alert value and activity code.
- Fixed lists are better than free text.
- Alert values are agreed with the clinicians.
- Each new test is tried with five invented patients.
::

::read loinc, ocga-code, openelis

@quiz
? Service 8,000, the plan pays 80%. How much does the patient pay?
# 1600 | 1,600
> 20% of 8,000 is 1,600.

? Which fields belong to a medicine in the catalogue?
* Strength and form
* Units per package
* ATC code
- Name of the last patient
- Colour of the shelf
> These fields prevent wrong doses and wrong stocks.

? Match the list with its owner.
Prices == Finance office
Laboratory analyses == Head of the laboratory
Medicines == Medicines committee and pharmacy
Diagnosis quick list == Head of the clinic
> The administrator enters, and the owner decides.

? A test has no reagents for two weeks. What do you do?
* Mark the analysis as unavailable, and tell the wards
- Delete it
- Leave it, the clinicians will notice
- Change the price
> Nobody should take blood for a test that cannot be done.

? The price list is entered. What happens next?
* A second person compares the list with the screen
- The list is thrown away
- The cashier must learn it by heart
- Nothing
> A zero too many costs trust.

? Free text is the best editor for all laboratory results, because it is flexible.
= false
> Fixed options and numbers can be checked, compared and counted.

@module Reports, control and help
You see what happens, and you act.

@lesson Reports and data management | 40 | Reporting; Data Management
obj:
- Choose the correct report for a question
- Check a report before it leaves the hospital
- Organise regular work on data quality

### What the system offers
Under **Applications** you find *Statistics*, *Registers*, *Datacenter* and *Executive*. They contain lists of activities, diagnoses, bed occupation, income and more. What is visible depends on the country version and on your permissions. Additional reports can be built with report tools or with SQL by a trained person.

### From the question to the report
A manager says: "I need the malaria numbers." Ask back:

- Which period? Which days are included?
- Patients, visits or tests?
- Confirmed or suspected?
- All ages or children under five?
- For what do you need it?

A definition of three lines saves an hour of discussion: "Malaria, confirmed: encounters that ended in November with the ICD-10 codes B50 to B54 and a positive test."

### Check before you send
1. **Plausible?** 40 admissions per week are normal. This month: 9 in week three. Why?
2. **Complete?** Did all wards close their encounters?
3. **Equal?** Compare with the paper register or another report for one day.
4. **The same definition** as last month?

### Regular work on data
Quality is a routine and not a project:

| How often | Task |
|---|---|
| Daily | Open visits of yesterday, tests without a result |
| Weekly | Possible duplicates, patients without a birth date, bed list |
| Monthly | Diagnoses "other", encounters without a diagnosis, report check |
| Quarterly | User accounts, inactive products, price list |

Give each task a name. A list without a name on it does nothing.

### Personal data in reports
A report for the management contains numbers. A list with names leaves the hospital only if a law or a written decision allows it, and never by a private messenger.

::diagram cycle | The monthly report
Close the month
Check completeness
Produce the report
Compare with last month
Explain differences
Sign and send
Tell the wards
* Close the month: All encounters have an end and a diagnosis.
* Tell the wards: People enter better data when they see the result.
::

::steps Produce the monthly report
1. On the first working day, send each ward its list of open encounters.
2. On the third day, check that the list is empty or explained.
3. Produce the report, and save the date and the parameters.
4. Compare the most important numbers with the last three months.
5. Explain every change of more than 20%.
6. Compare one day with the paper register.
7. Let the responsible person sign, and send it on the agreed way.
8. Show one interesting number in the morning meeting.
::

::lab ocga-reports

::example The week without births
The November report of Sefa shows 14 births in week two, and 0 in week three. The records officer calls the maternity. The new midwife had written all births of the week into the paper register, because her account did not work. 11 births were missing. She gets her account, the births are entered with the correct dates, and the report is corrected before it is sent. One question by telephone, five minutes.
::

::exercise Define the report
The director wants "the number of operations in October". Write a definition, three checks, and one sentence that explains what the number does not say.
::answer
Definition: "Number of operations that began between 1 October 00:00 and 31 October 24:00 in the operating theatre. One operation is one patient in one session, also with several procedures. Small wound care in the outpatient clinic is not counted." Checks: comparison with the theatre book for three days, comparison with September and October of last year, and encounters with an operation code but without an entry in the theatre. The number does not say how difficult the operations were, or how many patients had to wait.
::

::check
? What do you do first when a manager asks for "the numbers"?
* Ask for the period, the definition and the purpose
- Send everything
- Send last year's report
> Without a definition, two people produce two numbers.

? A number is 60% lower than last month. What do you do?
* Look for the reason before you send the report
- Increase it by hand
- Send it without a comment
> Missing data looks like improvement.
::

::summary
- Every report begins with a definition.
- Check plausibility, completeness and definition before you send.
- Data quality is a daily, weekly and monthly routine with names.
- Lists with patient names stay protected.
::

::read who-rhis, who-dqa, ocga-project

@lesson Audit trails, monitoring and troubleshooting | 45 | Audit Trails; Monitoring; Troubleshooting
obj:
- Use access and error information
- Explain the limits of the logs
- Solve user problems step by step

### What the system remembers
OpenClinic GA keeps several traces:

- **Versions of clinical data**: a changed document gets a new version, with the user and the time.
- **Access log** (*Access monitor*): who signed in and when.
- **Error messages** (*Show errors*): what the system could not do.
- **Illegal access attempts**: sign-in names and computer addresses with too many wrong passwords. They are blocked for some time or permanently, and an administrator can release them.
- **Connections**: the current connections to the database.

### Know the limits
In the version that we examined, an administrator can delete entries of the access log. An audit trail that the controlled person can change is weak. Therefore:

1. Few administrators, and each one with an own account.
2. The technical team copies the logs every night to another computer, to which the administrator has no access.
3. A second person, for example the data protection officer, looks at the list every month.

### What to look for
- Sign-ins at unusual times, for example Sunday 23:00 from the finance office
- An account that was not used for 90 days
- Many opened records in a short time
- Records of well-known people that were opened by staff without a role in the care
- One computer with 30 wrong passwords

A finding is a question and not a proof. Ask calmly: "I see that … Can you explain it?" Often there is a good reason.

### Solve problems in order
A user calls: "The system does not work." Ask five questions:

1. What did you want to do, and what did you see? Exact words, or a photo without patient data.
2. Since when? What changed?
3. Only you, only this computer, or everybody?
4. Only this patient, or all?
5. What did you try already?

| Symptom | First look |
|---|---|
| One person cannot sign in | Password, blocked account, expired password |
| One person does not see a screen | User profile |
| One computer | Network cable, browser, address |
| Everybody, slow | Server, network, a big report |
| Everybody, nothing | Server, power: call the technical team, start the paper procedure |
| A drug is not in the list | Product inactive, or not in this stock |

Write each call into a simple list: date, person, problem, reason, solution. After three months the list shows you what to repair for ever.

::diagram flow | From the call to the solution
Call of a user > Exact words and time
Exact words and time > Who else has it?
Who else has it? > Account and profile: only one person
Who else has it? > Computer and network: only one room
Who else has it? > Server team: everybody
Account and profile > Solved and written down
Computer and network > Solved and written down
Server team > Solved and written down
Server team > Paper procedure: longer than 15 minutes
* Paper procedure: Care goes on. Enter the data afterwards.
* Solved and written down: After three months, the list shows what to repair.
::

::steps Make the monthly security check
1. Compare the active accounts with the list of the staff.
2. List the accounts with the tick *System administrator*. Expected: two or three.
3. Look at the sign-ins between 22:00 and 05:00, and compare them with the duty roster.
4. Look at the blocked names and addresses.
5. Choose five random records, and ask whether each reader had a role in the care.
6. Read the error messages of the last week, and send new ones to the technical team.
7. Write one page: what was checked, what was found, who does what until when.
8. Give it to the management and to the data protection officer.
::

::example The famous patient
A singer is admitted to Sefa with a broken leg. On the next day a newspaper knows the diagnosis. The hospital looks at the logs and at the versions of the record: 4 people were involved in the care, and 23 people signed in from departments without a connection. The management does not search for a scapegoat. It speaks with the whole team, explains the law, limits the profile *cashier* to the invoice data, and puts a notice on the start page: "You see this record because you care for this patient." At the next check there are two.
::

::exercise Three calls
What do you ask, and what do you check first? (a) "I cannot sign in since this morning, my password is correct!" (b) "The new nurse cannot see the care plan." (c) "The laboratory list is empty since 10 o'clock for everybody."
::answer
(a) What does the message say exactly? Check whether the account is blocked after wrong passwords, whether the password has expired, and whether the end date of the account was reached. Is the Caps Lock key on? Release the account after you have checked the identity. (b) Which profile and service does she have? Compare with a colleague for whom it works. Probably the profile is missing the screen, or the service is wrong. (c) Everybody, since a fixed time: this is not a user problem. Ask what happened at 10:00: an update, a changed configuration, a full disk? Inform the technical team, tell the wards, and let the laboratory work with the paper list until it is solved.
::

::check
? Everybody in one room has the problem, and all others can work. Where do you look first?
* Network of this room
- Permissions of the director
- The catalogue of medicines
> The question "Who else has it?" shows the place.

? Why must logs be copied to another computer?
* An administrator could delete entries
- The copy is faster
- The logs are too beautiful
> A trail is only useful if the controlled person cannot change it.
::

::summary
- Versions, access log, errors and blocked attempts tell you what happened.
- Logs need a protected copy and a second pair of eyes.
- A finding is a question and not a proof.
- Ask: what, since when, who else, which patient, what was tried.
::

::read nist-csf, ocga-code, owasp

@quiz
? What does the access monitor show?
* Who signed in, and when
- The blood pressure
- The price list
- The stock of medicines
> The versions of the documents show who changed clinical data.

? Which findings need a question?
* An account that was not used for 90 days
* Sign-ins at 02:00 from the finance office
- A nurse on night duty signs in at 02:00
- A clinician opens the record of the own patient
> Compare with the duty roster and with the role.

? Match the symptom with the first look.
One user does not see a screen == User profile
One user cannot sign in == Blocked or expired password
Everybody is slow == Server or a big report
A medicine is missing in the list == Product inactive or not in this stock
> The first question is always: who else has it?

? The report says 0 births in a week. What do you do first?
* Call the maternity
- Send the report
- Delete the week
- Write an estimate
> Zero often means "not entered".

? How often do you check open visits?
* Every day
- Every year
- Only before an audit
- Never
> The person who can close the visit still remembers it.

? A finding in the log is a proof of guilt.
= false
> It is a question. Listen to the explanation first.

@exam
? In which order do you create an account?
* Request, person, profile and service, first password, change at the first sign-in
- Password, then request, then person
- System administrator first, the rest later
- The user does everything alone
> The signed request comes first.

? Which duties should be separated?
* Receive medicines and correct the stock
* Create invoices and cancel them
* Manage users and delete the access log
- View vital signs and add vital signs
- Read a prescription and give the medicine
> One person should not control the own work.

? Why do you never change the ID of a service?
* Old encounters and reports point to it
- It is printed on the bed
- The director chose it
- It costs money
> Change the description instead.

? A ward has 20 beds in the system and 26 patients. What is the first step?
* Compare the ward with the bed list, and register the extra places
- Discharge six patients in the system
- Change the report to 100%
- Close the ward
> Reality first, then the number.

? A consultation costs 5,000. The plan pays 70%. The patient pays …
# 1500 | 1,500
> 30% of 5,000 is 1,500.

? Match the insurance page with its content.
Coverage plan == Share of the insurer and of the patient
Tariff == Special price for a plan
Insurance rule == How often a service is covered
Default price == Price without a special agreement
> Together they decide what the patient pays.

? You find "Paracetamol 500", "Panadol" and "PARACETAMOL TAB". What do you do?
* Check with the pharmacist, keep one product, move the stock and deactivate the others
- Delete all three
- Add a fourth one
- Nothing
> Duplicates hide the real stock and the double dose.

? Which test of a new laboratory analysis is the best?
* Order, result, validation, print and invoice for five invented patients of different age and sex
- A look at the name
- One order without a result
- Asking the director
> Reference values differ by age and sex.

? A definition of a report contains the period, what is counted, and the conditions.
= true
> Otherwise two people produce two numbers.

? The administrator is on leave, and nobody else can create users. What was forgotten?
* A second administrator with an own account
- A bigger screen
- A longer password
- A shared account for everybody
> Two or three people, each with a personal account.

? A user says: "It does not work." What is your first question?
* What did you want to do, and what exactly did you see?
- Why did you break it?
- Do you have a new computer?
- Shall I restart the server?
> The exact words lead to the reason.

? Which statement about closed services and products is correct?
* They become inactive, and their history stays
- They are deleted at once
- They are renamed to "old"
- They are hidden by a paper on the screen
> Old records need the name.

@assignment Configure the hospital | 100 | 8
Prepare the complete configuration of an invented hospital with 60 to 150 beds. You can use a training system or tables on paper. Do not use the names of real employees.

Hand in: (1) the tree of services with ID, parent, type, beds, default stock, cost center and the question whether visits are accepted, at least ten services, (2) five user profiles as tables with view, add, edit and delete, and the pairs of duties that you separate, (3) the procedure for user accounts from the request to the closing on one page, with the forms, (4) 15 health services with prices, two coverage plans, two tariffs and two insurance rules, with three calculated invoices, (5) ten medicines with all fields, and ten laboratory analyses with code, unit, editor and a remark who must sign the reference values, (6) a plan for data quality with daily, weekly, monthly and quarterly tasks and names of roles, (7) the definition of three reports, and (8) the monthly security check with a filled example. Close with half a page: which three decisions must be taken by the management and not by you, and why?

@rubric
- Structure and services | 20 | The tree is logical, complete and matches the wards
- Users and permissions | 25 | Profiles follow the tasks, duties are separated, and the procedure is complete
- Catalogues and prices | 25 | Fields, codes and calculations are correct, and each list has an owner
- Reports and data quality | 15 | Definitions are clear, and tasks have a frequency and a name
- Control and reflection | 15 | The security check is realistic, and responsibilities are understood

@checklist The administrator's month
- Active accounts were compared with the staff list
- Accounts of people who left are closed
- Two or three people are system administrators, not more
- New profiles were tested with allowed and forbidden actions
- The bed list matches the wards
- Price changes have a signed list and a second check
- New medicines and tests were approved by their owners
- Duplicates of products and patients were worked on
- The monthly report was checked and explained
- Logs were copied and reviewed by a second person
- The list of calls was read, and one frequent cause was removed

@trainer
Plan four days. Before the course, ask the participants to bring their real lists without personal data: departments, beds, prices, the ten most frequent medicines and tests. Work with these lists. The first day is for structure and users, the second for catalogues, the third for reports and control, and the fourth for the project.

Two exercises work very well. First, the "profile interview": one participant plays a nurse and describes a day; the group writes the table of permissions; then they try to do something forbidden with their own profile. Second, the "price list with an error": give a signed list and an entered list with three differences. Measure how long the group needs with one person and with two.

Stop every discussion about "who is allowed to decide" and write it on a flipchart with two columns: administrator and owner. This table is the most valuable result of the course, because most conflicts in hospitals begin here. For the lesson on logs, talk about people and trust before you talk about technology. For the assessment, look at the separation of duties, the calculated invoices and the test of a profile.

@glossary
- Activity (prestation): A health service that can be recorded and charged
- Alert value: A laboratory value that starts a call
- ATC: International code for medicines by organ and effect
- Coverage plan: The shares of insurer and patient for a group of members
- Least privilege: Only the permissions that the task needs
- Look-alike: Medicines with similar names or packages
- Parent ID: The ID of the service above in the tree
- Separation of duties: Two people control each other in a process
- Tariff: A special price of a service for a coverage plan
- User profile: The role that contains the permissions
- Wicket: The cash desk
