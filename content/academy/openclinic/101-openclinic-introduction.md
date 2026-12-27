@course ocga-101
academy: openclinic
code: OCG 101
level: 1
levelname: Level 1 · Introduction
title: Introduction to OpenClinic GA
difficulty: Beginner
version: OpenClinic GA 5 (release 5.367.19 of October 2026; menus checked against the source code of release 5.213). Your hospital can use other forms and labels
reviewed: December 2026
tags: OpenClinic GA, hospital information system, registration, patient identification, patient record, reports
professions: nurse, midwife, clinical_officer, physician, pharmacist, lab_tech, data_officer, other
summary: Understand hospital information systems and OpenClinic GA, sign in and navigate, register and identify patients, read the record and use simple reports.
description: OpenClinic GA is an open-source hospital information system that was made for hospitals with limited resources. In this course you learn what such a system does, which parts OpenClinic GA has, how you sign in and move around, how you register and identify patients without creating duplicates, how the patient record is organised, and how the first reports are made. Two simulators let you practise with invented patients before you touch a real system.
audience: All new users of OpenClinic GA: registration clerks, nurses, clinicians, laboratory and pharmacy staff, managers and ICT staff.
prereq: Basic use of a computer with keyboard and mouse
icon: 🏥

@intro
Sefa District Hospital is an invented hospital with 140 beds. Until last year, every patient had a paper file. In the registration, two people searched for files all day. The laboratory sent results with a boy who carried them through the rain. The pharmacist counted her stock on Friday evening. The director learned in March how many children were admitted in January. Now the hospital works with OpenClinic GA. The files are on the screen, the results arrive in the ward, and the numbers are ready in the morning meeting.

It was not the software alone. The people of Sefa changed how they work. This course prepares you for both: the program and the new way of working. You begin with the ideas behind a hospital information system. Then you learn to sign in, to find your way, to register a patient and to read a record. All patients in this course are invented. The pictures are simplified training screens. In your hospital, some menus can have other names, because OpenClinic GA can be adapted for each country and each hospital.

@outcomes
- Explain what an electronic medical record and a hospital information system do
- Describe OpenClinic GA and distinguish it from products with similar names
- Name the main components and follow the way of the data
- Sign in, navigate and protect your account
- Search, register and identify a patient without creating a duplicate
- Read the patient record with encounters, diagnoses and documents
- Use a simple report and judge whether it is complete

@competencies
- Uses OpenClinic GA safely for the daily tasks of the own role
- Identifies each patient with more than one characteristic before writing
- Recognises possible duplicates and reports them to the right person
- Explains to colleagues where data comes from and who uses it

@module The system
You learn why hospitals use such systems and how OpenClinic GA is built.

@lesson Electronic records and hospital information systems | 30 | EMR Concepts; Hospital Information Systems
obj:
- Explain the difference between an electronic record and a hospital information system
- Follow the information of one patient through a hospital
- Name benefits and new risks

### Two words, two sizes
An **electronic medical record (EMR)** contains the health information of a patient in one institution: who the person is, why the person came, what was found, decided and done. It replaces the paper file.

A **hospital information system (HIS)** is larger. It contains the medical record and also the work around it: registration, beds, laboratory, pharmacy stock, prices and invoices, insurance, staff and statistics. If all these parts use the same patient and the same lists, we call the system *integrated*. OpenClinic GA is an integrated hospital information system.

### Follow one patient
Halima Yusuf comes to Sefa hospital with abdominal pain.

1. **Registration**: the clerk finds her record and opens a contact for today.
2. **Consultation**: the clinician reads that she is allergic to penicillin, writes the findings and orders a test.
3. **Laboratory**: the request is already there. The result goes back to the record.
4. **Admission**: Halima gets bed 7 in the surgical ward. The nurse sees the prescriptions.
5. **Pharmacy**: the medicines are given out and disappear from the stock.
6. **Cashier**: the services are on the invoice, with the share of the insurance.
7. **Statistics**: one admission more in the monthly report, without a name.

On paper, Halima's name was written eleven times on this way. In an integrated system it is written once.

### Benefits and new risks

| Benefit | New risk |
|---|---|
| Everybody reads the same record at the same time | An error is visible for everybody at once |
| Results and orders cannot get lost on the way | A power cut stops all departments |
| Allergies and past illnesses are visible | A shared password makes it unclear who wrote what |
| Reports are ready the next morning | Wrong or missing entries make wrong reports |

So a digital hospital needs three habits: identify the patient, write at the time of care, and protect the account. And it needs a paper plan for the day when the computer does not work.

::diagram flow | One patient, one record
Registration > Consultation: contact opened
Consultation > Laboratory: request
Laboratory > Consultation: result
Consultation > Ward: admission
Ward > Pharmacy: prescription
Pharmacy > Cashier: services and medicines
Ward > Cashier: bed days
Cashier > Statistics: totals without names
* Registration: The name is written here and nowhere else.
* Statistics: Numbers for the management and the ministry.
::

::steps Observe your own hospital for one hour
1. Follow one patient with permission, from the entrance to the exit.
2. Write down each time somebody writes the name of the patient.
3. Write down each time somebody waits for information, and how long.
4. Note which information was missing, for example an old result.
5. Mark the three places where a common record would help most.
6. Compare your notes with a colleague from another department.
::

::example Eleven times the same name
A student counts the writing of names for one patient: register, file, consultation book, laboratory request, laboratory book, result, prescription, pharmacy book, invoice, ward book, discharge. Three times the name has another spelling. In the laboratory book it is "Alima Yussuf". The result was put into the file of another woman and was found two days later. Nobody had been careless. The system had eleven chances for an error, and it used one.
::

::exercise EMR or HIS?
Which of these functions belong to a medical record, and which only to a hospital information system? (a) history of diseases, (b) list of free beds, (c) result of a blood test, (d) stock of the pharmacy, (e) price of an X-ray, (f) allergy, (g) leave of the nurses.
::answer
Medical record: (a), (c) and (f). They describe the health of the patient. Hospital information system: (b), (d), (e) and (g). They organise the work around the patient. In OpenClinic GA all of them are in the same system. This is useful, because the prescription of a doctor can be compared with the stock, and the bed list knows who was discharged.
::

::check
? What makes a hospital information system "integrated"?
* All departments use the same patient and the same lists
- It runs on one computer
- It has many colours
> The name of a patient is written once and used everywhere.

? Which new risk needs a paper plan?
* A power cut or a failure of the server
- A new nurse
- A full waiting room
> Care must continue without the computer.
::

::summary
- The medical record is about the patient, and the hospital system is also about the work around the patient.
- Integrated means one patient and common lists for all departments.
- Benefits appear only when people identify, write in time and protect their account.
- Every digital hospital needs a downtime plan.
::

::read ehealth-toolkit, who-dh, ocga-project

@lesson OpenClinic GA: history, architecture and components | 35 | Introduction to OpenClinic GA; OpenClinic Architecture; Components
obj:
- Describe OpenClinic GA in a few sentences
- Distinguish it from products with similar names
- Name the technical parts and the main modules

### What it is
**OpenClinic GA** is an open-source, integrated hospital information management system. It is developed and maintained by Frank Verbeke and the company Post-Factum in Belgium, together with users in many countries. The licence is the GNU General Public License, version 3. There is no licence fee. It is used especially in hospitals in Africa and Latin America. The interface exists in English, French, Dutch, Spanish and Portuguese.

The official project page is `sourceforge.net/projects/open-clinic`. Please note the hyphen in *open-clinic*.

### Do not confuse it
Several products have similar names:

| Name | What it is |
|---|---|
| **OpenClinic GA** (project *open-clinic*) | The hospital information system of this course, written in Java |
| **OpenClinic** (project *openclinic*, without a hyphen) | Another, older and smaller program written in PHP |
| **OpenClinica** | A system for data of clinical studies |
| **OpenMRS** | A medical record platform with another architecture |
| **Bahmni** | A hospital distribution based on OpenMRS |

If you search for help on the internet, check the name twice. An instruction for one of them can damage another one.

### How it is built
You use OpenClinic GA in a web browser. The parts behind it:

1. **Browser** on your computer, tablet or phone.
2. **Web application** in Java, which runs in the application server *Apache Tomcat*.
3. **Databases** in *MySQL* or *MariaDB*: one for persons and users, one for the health data, one for statistics, and one for clinical knowledge.
4. **Connected devices**: laboratory analysers, X-ray and ultrasound images, printers for labels and cards, fingerprint readers.

All computers of the hospital talk to one server in the local network. So the hospital can work without the internet, but not without the local network and the server.

### The modules

| Module | Examples |
|---|---|
| Patient administration | Registration, identity card, encounters, beds, queues, appointments |
| Medical record | Clinical forms, vital signs, diagnoses with ICD-10 and ICPC-2, prescriptions |
| Laboratory and imaging | Orders, samples, results, images |
| Pharmacy | Stocks, batches, orders, delivery to patients |
| Finance | Prices, insurance, invoices, cash desks |
| Management | Statistics, reports, bed occupation, staff |
| System | Users, permissions, catalogues, configuration |

A hospital does not need to start with everything. Most begin with registration, encounters and finance, and add the clinical parts later.

::diagram layers | The parts of OpenClinic GA
Users: Registration | Nurse | Clinician | Laboratory | Pharmacy | Manager
Access: Web browser in the hospital network
Application: Apache Tomcat | OpenClinic GA (Java)
Databases: Persons and users | Health data | Statistics | Clinical knowledge
Devices: Analysers | Images | Printers | Fingerprint reader
* Application: One server for the whole hospital.
* Databases: MySQL or MariaDB. They contain everything that must be saved every night.
::

::steps Find out what your hospital uses
1. Sign in and look for the version number on the first page or in the menu Info.
2. Write down the version, the language and the project name.
3. Ask the administrator where the server stands and since when it runs.
4. List the modules that are used in your department, and those that are not used.
5. Ask who may change lists such as services, prices and analyses.
6. Find out where the last backup is, and when the restore was tested.
7. Write the phone number of the support next to your computer.
::

::example The wrong manual
A new ICT officer searches for "OpenClinic installation" and finds a clear manual with PHP and Apache. He spends two days, and nothing fits. The manual belongs to another product with almost the same name. A colleague shows him the project page with the hyphen. The installation takes half a day. He writes on the first page of his notebook: OpenClinic **GA**, Java, Tomcat, `open-clinic`.
::

::exercise Sort the parts
Assign to browser, application server, database or device: (a) keeps the results of the last five years, (b) shows the form to the nurse, (c) sends a blood count automatically, (d) checks whether you may open a page, (e) must be copied every night.
::answer
(a) Database. (b) Browser. (c) Device, the laboratory analyser. (d) Application server, with the rights that are stored in the database. (e) Database. The configuration files and the stored documents and images must be copied too. An application without its databases is an empty house.
::

::check
? Which page is the official project of OpenClinic GA?
* sourceforge.net/projects/open-clinic
- sourceforge.net/projects/openclinic
- openclinica.com
> The hyphen makes the difference.

? What does a hospital need to work with OpenClinic GA when the internet is down?
* The local network and the server
- Nothing at all
- A satellite phone
> The server is usually inside the hospital.
::

::summary
- OpenClinic GA is an open-source hospital information system in Java.
- Do not confuse it with OpenClinic (PHP), OpenClinica, OpenMRS or Bahmni.
- Browser, Tomcat and MySQL or MariaDB are the main technical parts.
- Hospitals introduce the modules step by step.
::

::read ocga-project, ocga-code, tomcat, mariadb

@lesson Sign in, navigate and know your role | 30 | Navigation; User Roles
obj:
- Sign in and out safely
- Find functions with the main menu and the patient bar
- Explain why the menu looks different for each role

### Sign in
Open the address of your hospital in the browser, for example `http://openclinic.sefa.example`. Enter your **login** and your password. After some time without activity, usually 30 minutes, the session ends and you must sign in again. Text that you have not saved can be lost. So save long forms from time to time.

The page after a new installation shows a well-known first account. The administrator must change this password on the first day. If you still see it in your hospital, tell the administrator at once.

### The screen
- At the top is the **main menu**: Patient, Medical summary, Nursing, Applications, System, Info.
- Below it is the **search bar** with fields for name, first name, date of birth and numbers.
- When you open a patient, the **patient bar** shows name, date of birth, sex, numbers and warnings. Everything that you do now belongs to this person.
- In the middle is the page on which you work.

Before you write anything, read the patient bar. It is the most important line on the screen.

### The main menu

| Menu | You find there |
|---|---|
| **Patient** | Administration, New patient, picture, card, fingerprint |
| **Medical summary** | Overview of the record and the clinical documents |
| **Nursing** | Care plan, Vital signs graph |
| **Applications** | Queues, planning, prescriptions, pharmacy, financial, wicket, technical examinations, ADT, diagnoses, statistics |
| **System** | My profile, users, setup (only with rights) |
| **Info** | Help and version |

*ADT* means admission, discharge and transfer. *Wicket* is the cash desk.

### Your role decides
What you see depends on your **user profile**. A profile contains the permissions for each screen: see, add, edit, delete. A registration clerk can open the identity, but not the laboratory results. A nurse sees the ward, but not the salaries. If you miss a function that you need, do not borrow the account of a colleague. Ask your supervisor to request the right.

### Under your name
Every entry has your name and the time. This protects you too: if somebody asks who changed a dose, the system knows that it was not you. That is true only if nobody else uses your account. So sign out when you leave the computer, also for five minutes.

::diagram flow | From the sign-in to the work
Sign in > Search the patient
Search the patient > Read the patient bar: right person?
Read the patient bar > Open the function
Read the patient bar > Search the patient: another person
Open the function > Save
Save > Sign out: you leave the computer
* Read the patient bar: Name, date of birth, number.
* Sign out: Also for five minutes.
::

::steps Your first sign-in
1. Open the address that your administrator gave you.
2. Enter your login and the first password, and change it at once in **System > My profile**.
3. Choose a password with at least 12 characters that you do not use anywhere else.
4. Open each menu once, and write down which ones you can use.
5. Search the test patient that your trainer gives you, and read the patient bar aloud.
6. Open the medical summary and return to the search.
7. Sign out, and check that the page asks for the login again.
::

::example Ten minutes at the coffee machine
In the emergency room, nurse Naledi goes for a coffee and leaves her account open. A colleague is in a hurry and orders a potassium infusion on this computer. Later there is a problem with the dose. The system says: Naledi, 14:12. She was with ten witnesses at the coffee machine, but the investigation takes three weeks. Today the computers lock after two minutes, and everybody signs out with one key combination.
::

::exercise What do you do?
(a) You need to see an X-ray and the menu is not there. A colleague offers his password. (b) The page says that your session has ended, and your long report is gone. (c) The patient bar shows "Halima Yusuf, 1961", and the young woman in front of you is about 30.
::answer
(a) Thank him, do not use it, and ask your supervisor for the right. For the urgent case, let the colleague open the image himself. (b) Sign in again and write the report again. For the future: save after each part, or write long texts in short steps. (c) Stop. It is another person with the same name. Go back to the search and compare the date of birth and the village before you open a record.
::

::check
? Where do you check that you work in the right record?
* In the patient bar
- In the menu Info
- On the keyboard
> Name, date of birth and number must fit the person in front of you.

? Your colleague cannot open a function. What is correct?
* She asks for the right through her supervisor
- She uses your account
- She writes on a loose paper
> Each entry must show who really wrote it.
::

::summary
- Sign in with your own account, and sign out when you leave.
- The main menu contains functions, and the patient bar shows the person.
- Your profile decides what you can see and change.
- Read the patient bar before you write anything.
::

::read ocga-project, nist-csf, who-dh

@quiz
? Halima is registered once, and the laboratory, the ward and the cashier use the same data. What is this called?
* An integrated system
- A paper system
- A backup
- A network cable
> One patient and common lists for all departments.

? Which parts of OpenClinic GA must be copied every night?
* The databases
* Stored documents and images
- The monitor of the registration
- The printed cards
> The program can be installed again, but the data cannot.

? Match the product with its description.
OpenClinic GA == Hospital information system in Java, project open-clinic
OpenClinica == Data of clinical studies
OpenMRS == Medical record platform
Bahmni == Hospital distribution based on OpenMRS
> Similar names lead to wrong manuals.

? What decides which menus you see?
* Your user profile with its permissions
- The size of your screen
- The age of the patient
- The day of the week
> Ask for a missing right. Do not borrow an account.

? The session of OpenClinic GA can end after a time without activity.
= true
> Save long forms in between, and sign in again if the page asks for it.

? You leave the computer for five minutes. What do you do?
* Sign out or lock the screen
- Leave it open for the next colleague
- Switch off the server
- Write the password on a note
> Everything that is written on this computer would carry your name.

@module The patient
You register a person, prove the identity and read the record.

@lesson Patient registration | 40 | Patient Registration
obj:
- Search correctly before you register
- Complete the identity with good quality
- Handle special situations such as an unknown date of birth

### Search first, always
A second record for the same person is one of the most dangerous errors in a hospital. The allergy is in one record, and the prescription in the other. So the order is fixed: **search, compare, then register**.

Good searches:

1. The number on the card, if the patient has one.
2. The first letters of the name and of the first name: `yus` and `hal`. Short parts find more spellings than complete names.
3. The date of birth, or the year.
4. The telephone number, if your system allows it.
5. Names in another order. In many countries the family name and the first name are mixed.

### The registration form
Choose **Patient > New patient**. The form has several parts:

| Part | Important fields |
|---|---|
| Current personal data | Family name, first name, date of birth, gender, language, numbers |
| Private | Address, district, sector, telephone |
| Family relationships | Mother, father, partner, contact person |
| Health facility personnel | Only for people who work in the hospital |

Your hospital decides which fields are mandatory. They are marked. The system gives the patient a **person ID**. In addition there can be a **record number** of the hospital, a **national registry number** and an **archive code** for the paper file.

### Quality at the desk
- Copy names from an identity document. If there is none, ask for the spelling and read it back.
- Write names in one way for the whole hospital, for example the family name in capital letters.
- Date of birth: day, month, year in the order of your country. Read it aloud.
- Telephone: with the country code or without, but always in the same way. Ask whose telephone it is.
- Never invent a value to get past a mandatory field. "01/01/1900" is a lie that the statistics will believe.

### Special situations

| Situation | What you do |
|---|---|
| Date of birth unknown | Ask for age and events, estimate the year, follow the rule of your hospital for day and month, and note "estimated" |
| Unconscious person | Register as "Unknown" with sex, estimated age, time and place. Correct it as soon as the name is known |
| Newborn | Rule of the hospital, for example "Baby of" and the name of the mother, linked with her record |
| Twins | Two records at once, with first and second twin |

::diagram flow | At the registration desk
Patient arrives > Card or number?
Card or number? > Open the record: yes
Card or number? > Search with parts of the name: no
Search with parts of the name > Open the record: found and compared
Search with parts of the name > New patient: not found in three searches
New patient > Card printed
Open the record > Encounter for today
Card printed > Encounter for today
* Search with parts of the name: Name, first name, year, telephone.
* New patient: Only after three different searches.
::

::video v-oc-reg

::steps Register a new patient
1. Greet the patient, and ask whether he or she was ever in this hospital.
2. Search with the card, with parts of the name and with the year of birth.
3. If nobody fits, choose **Patient > New patient**.
4. Enter the names from the document, the date of birth and the gender.
5. Enter address and telephone, and a contact person.
6. Read everything back to the patient, and correct.
7. Save, and look whether the system warns you about a similar person.
8. Print the card or write the number on it, and explain why it is important.
::

::lab ocga-registration

::example The three searches
At Sefa, the clerk Omar registers 90 people a day. After six months, the administrator finds 640 doubles, most of them from two clerks. Omar has only nine. His method: he asks "What was the name on the card last time?" and searches three times with four letters. It costs him 40 seconds. For the hospital, each double costs 15 minutes of correction and sometimes more. Now his three searches stand on every desk.
::

::exercise Three people at the desk
(a) A man says "Banda, John, born in the year of the great flood". (b) A mother brings a baby who was born at home three days ago. (c) The ambulance brings an unconscious woman without papers. What do you enter for each?
::answer
(a) Search `ban` and `joh`. Ask for the year of the flood (a list of local events helps) and enter the year with the rule for day and month, marked as estimated. (b) Search the mother first. Then register the baby with the family name, a temporary first name after the rule of the hospital, the real date of birth, and the link to the mother. (c) "Unknown", female, estimated age, with the time and the place where she was found. The clinicians can start at once. When a relative arrives, search her real name. If a record exists, both records must be joined by the authorised person.
::

::check
? You find nobody with the full name. What next?
* Search again with parts of the name and with the year of birth
- Register at once
- Send the patient home
> Another spelling is the most frequent reason for a double.

? A mandatory date of birth is not known. What do you enter?
* An estimated date after the rule of the hospital, marked as estimated
- 01/01/1900
- The date of today
> Invented values destroy age groups and doses.
::

::summary
- Search at least three times before you register.
- Copy from a document, read back and write names in one way.
- Mark estimates and never invent values.
- Have rules for unknown persons, newborns and twins.
::

::read ocga-project, ocga-code, digital-principles

@lesson Patient identification and duplicates | 35 | Patient Identification
obj:
- Use the different identifiers correctly
- Recognise and report duplicate records
- Prevent a mix-up of patients at the bedside

### Many numbers for one person
A patient in OpenClinic GA can have several identifiers. Each has its purpose:

| Identifier | Who gives it | Use |
|---|---|---|
| Person ID | The system | Unique inside this installation |
| Record number | The hospital | On the card, on labels |
| National registry number | The state | Recognises the person in several institutions |
| Archive code | The archive | Finds the old paper file |
| Insurance number | The insurance | For the invoice |

In addition, OpenClinic GA can print an identity card with a barcode, store a photo, and work with a fingerprint reader, if the hospital has the equipment and a legal basis for it.

### Two characteristics, always
For every action with a patient, compare **two** characteristics that the patient tells you, not that you read to the patient. Do not ask: "Are you Halima Yusuf?" A sick or shy person says yes to everything. Ask: "What is your full name? When were you born, or how old are you?"

A room number, a bed number or a face is not an identification.

### How duplicates are created
Another spelling, a lost card, a married name, a night without a network, two desks at the same time. A few doubles are normal. 5% of all records is a warning. More than 10% makes the statistics and the medical history unreliable.

### Merge, but carefully
OpenClinic GA has the function **System > Merge patient records**. It shows two persons next to each other. Values that are different are red. Only trained people with the right may do it, because the step moves all contacts, results and invoices to one person.

The most dangerous error is not a double. It is the **wrong merge**: two different people become one. Then a woman suddenly has the HIV result of her sister. So the rule is: at least **three** characteristics must fit, a second person agrees, and in doubt nothing is merged.

### Report it
If you see a possible double during your work, continue the care in the record with the richer history, write down both numbers, and give them to the responsible person on the same day. Do not write "double" into the name.

::diagram flow | From a suspicion to one record
Similar records seen > Both numbers reported
Both numbers reported > Compare: name, birth, mother, address, phone
Compare > Merge: three fit, second person agrees
Compare > Keep separate: any doubt
Keep separate > Ask the patient: at the next visit
Ask the patient > Compare
Merge > Check the joined record
* Compare: Red values are different. Each one needs an explanation.
* Merge: Only with the right, and never alone.
::

::video v-oc-merge

::steps Compare two records before a merge
1. Search both persons in **System > Merge patient records** by number, name or date of birth.
2. Look at every red value, and write down why it can be different.
3. Compare at least three characteristics: name, date of birth, mother, address, telephone, photo.
4. Look into both histories. Do the diagnoses and ages make sense for one person?
5. Ask a second trained person for the decision.
6. Choose which record stays. Usually it is the older one with the richer history.
7. Merge, open the joined record, and check allergies and the last contacts.
8. Write the case into the list: both numbers, reason, two names, date.
::

::lab ocga-records

::example Two sisters
Aissata and Aissatou Bah are twins. They have the same date of birth, the same mother and the same telephone. A clerk wants to merge them, because "it is clearly a spelling error". The second person looks at the history: one record has a delivery in 2024, the other a delivery in the same week. This cannot be one woman. Nothing is merged. Both records now have a note "twin sister exists", and the photo is taken at the next visit.
::

::exercise Same person?
Compare: Record A: Moussa Kamara, 03.11.1986, village Duma, telephone 0555 0144, mother Fanta. Record B: Mousa Camara, 1986 (estimated), village Duma, telephone 0555 0144, mother unknown. Would you merge? What do you check?
::answer
The names sound the same, the year fits, the village and the telephone are equal. The date in B is estimated, and the mother is missing, so there is no contradiction. This is a probable double. But the telephone can belong to a family: a cousin with the same name is possible. Look at the histories (blood group, operations, photo), and ask the patient at the next contact or call the number. With one more characteristic, for example the mother or a known operation, the second person can agree to the merge.
::

::check
? How do you identify a patient before an injection?
* I let the patient say the full name and the age or date of birth, and compare it with the record
- I ask: "Are you Mrs Yusuf?"
- I look at the bed number
> The patient gives the information, and you compare.

? What is worse than a duplicate?
* A merge of two different people
- A missing photo
- A long name
> The history of both becomes wrong, and it is difficult to separate them again.
::

::summary
- Each number has its purpose, and the person ID is unique in the system.
- Always compare two characteristics that the patient tells you.
- Report possible duplicates with both numbers.
- Merge only with three matching characteristics and two people.
::

::read ocga-project, ocga-code, ohie

@lesson The patient record and clinical information | 35 | Patient Records; Clinical Information
obj:
- Describe how the record is organised
- Find diagnoses, results, prescriptions and documents
- Read a record critically before you act

### Three levels
The record in OpenClinic GA has a clear order:

1. The **person**: identity, address, contacts. It exists once.
2. The **encounter**: one contact with the hospital. It is a *Visit* (outpatient) or an *Admission* (inpatient) with an outset date, a final date, a service and an administrator, which means the responsible clinician.
3. The **contents**: clinical documents, vital signs, reasons for the encounter, diagnoses, prescriptions, laboratory and imaging requests, services and invoices. Most of them belong to an encounter.

If the encounter is missing or wrong, the contents hang in the air: the diagnosis is not counted for the right department, and the invoice cannot be made.

### The medical summary
The page **Medical summary** collects the most important information: the list of clinical documents with date and author, active problems and diagnoses, active prescriptions, warnings, vaccinations and the last results, depending on the configuration of your hospital. From here you open a document or create a new one.

A clinical document is called an *examination* or a *transaction* in OpenClinic GA: for example a general clinical examination, a paediatric consultation, a referral letter or a discharge summary. Hospitals can activate, hide and design their own forms.

### Read before you act
Take one minute to answer five questions:

1. Is this the right person?
2. Are there warnings: allergy, chronic disease, pregnancy, special treatment?
3. What happened at the last contact, and what was planned?
4. Which medicines are active now?
5. Which results are still open or not normal?

### Trust, but think
A record contains what people wrote. Look at the date and the author. A weight from last year is not today's weight. "No known allergy" can mean "nobody asked". A strange value can be a typing error or a very sick patient. In both cases you act: measure again.

### Confidential
You may open a record only if you take care of the patient or have another official task. Curiosity is not a task. The system records who opened what. This is also true for the record of your neighbour, your director and yourself.

::diagram tree | How the record of Halima is organised
Halima Yusuf (person)
  Visit 3 March, outpatient clinic
    Vital signs
    Clinical examination
    Diagnosis: gastritis
  Admission 14 to 19 December, surgery
    Reason for encounter
    Laboratory request and results
    Diagnosis: acute appendicitis
    Prescriptions
    Discharge summary
* Halima Yusuf (person): Exists once.
* Visit 3 March, outpatient clinic: One contact with its own contents.
::

::steps Read a record in one minute
1. Read the patient bar: name, date of birth, number, warnings.
2. Open **Medical summary**.
3. Look at the last encounter: date, service, reason, outcome.
4. Read the last two clinical documents.
5. Look at the active prescriptions and at the warnings.
6. Look at open requests and results that are not normal.
7. Tell the patient what you understood, and let the patient correct you.
::

::example The allergy without an author
The record of a man says "allergy to aspirin". Nobody knows since when. The clinician asks. The man laughs: "I never had an allergy. My stomach hurts when I take it." Another clinician would have given him another medicine for years. She corrects the entry: "Stomach pain with aspirin, no allergy, asked on 12 December." The next reader knows who asked, when and what exactly happened.
::

::exercise What is missing?
You read this record: Visit yesterday, service "Outpatient clinic", diagnosis "malaria", prescription for artemether-lumefantrine, no document, no vital signs, no laboratory result. Which questions do you have? What do you do today?
::answer
How was malaria confirmed? There is no test result. How high was the fever, and what was the weight for the dose? Did the patient get the medicine? Who examined the patient? Today you ask the patient, measure the vital signs, do or repeat a test if the guideline says so, and write a complete document. Then you tell the colleague in a friendly way that yesterday's documentation is incomplete. For the next clinician an entry without reasons is almost as difficult as no entry.
::

::check
? What does an encounter describe?
* One contact with the hospital: a visit or an admission
- The complete life of the patient
- The network of the hospital
> Documents, diagnoses and services belong to it.

? A record says "No known allergy" without a date. What do you do?
* Ask the patient again, and write the answer with the date
- Trust it
- Delete the record
> The entry can mean that nobody has ever asked.
::

::summary
- Person, encounter and contents are the three levels of the record.
- The medical summary is the starting point for clinical work.
- Read warnings, last contact, medicines and open results first.
- Open a record only for your task, and look at date and author.
::

::read ocga-project, ocga-code, icd11

@quiz
? A man says that he was here three years ago. You do not find "Mohammed Ali Hassan". What do you try?
* Parts of the name in another order and the year of birth
- Register him at once
- Ask him to come back tomorrow
- Create a record without a name
> Names have many spellings and orders.

? Which two characteristics are good for the identification at the bedside?
* The full name that the patient says
* The date of birth or the age that the patient says
- The bed number
- The colour of the blanket
> The patient tells you, and you compare.

? Match the identifier with its source.
Person ID == The system
Record number == The hospital
National registry number == The state
Insurance number == The insurance
> Use the number that fits the purpose.

? Two records have the same name and the same village. All other values are empty. What do you do?
* Not merge. Collect more characteristics first
- Merge at once
- Delete the older one
- Change the name of one record
> Three characteristics and a second person are needed.

? A diagnosis is recorded without an encounter in the right service. What is the effect?
* The statistics and the invoice of the department are wrong
- The patient is healthy
- Nothing
- The server stops
> The contents belong to an encounter.

? You may open the record of your neighbour if you are only curious.
= false
> Access is allowed for care or another official task. The system records it.

@module Numbers for decisions
Good entries become useful numbers.

@lesson Reporting with OpenClinic GA | 30 | Reporting
obj:
- Find simple statistics and registers
- Judge whether a number is complete
- Explain how one entry changes a report

### From the bedside to the report
Each correct entry is counted automatically. An admission with an outset date and a service becomes one line in the register, one bed day more for the ward, and one admission in the monthly report. A diagnosis with an ICD-10 code becomes one case in the table of diseases. Nobody needs to count at the end of the month. But nobody can repair in a report what was not entered in the ward.

### Where to look
- **Applications > Statistics**: activity of the services, diagnoses, mortality, income and more.
- **Applications > Registers**: lists of patients for a period, similar to the paper registers.
- **Applications > Executive**: overviews for managers, for example the bed occupation.
- **Applications > Diagnoses > Population diagnoses**: diagnoses of a group of patients.
- Reports that your hospital or your country has added, for example the monthly report for the ministry.

What you see depends on your rights and on the version.

### Four questions before you use a number
1. **Which period?** From when to when, and which date counts: the admission or the discharge?
2. **Which service?** One ward or the whole hospital?
3. **Is it complete?** Are all discharges entered? Do all visits have a diagnosis?
4. **What is counted?** Patients, encounters or diagnoses? One patient with three visits is one patient and three encounters.

### Simple numbers for every ward
- Admissions and discharges of the month
- Average length of stay: bed days divided by discharges
- Bed occupation: bed days divided by available bed days
- Share of encounters with a diagnosis
- Encounters that are still open although the patient has left

The last two measure the quality of the documentation. Look at them first. If 40% of the encounters have no diagnosis, the table of diseases tells you more about the staff than about the diseases.

### Protect the people
A report for a meeting needs numbers and no names. With small numbers, a person can be recognised even without a name: "one woman, 44 years, HIV, village Duma". Do not show such tables outside the group that needs them.

::diagram flow | How an entry becomes a decision
Entry in the ward > Encounter with service and dates
Encounter with service and dates > Register: list
Encounter with service and dates > Statistics: number
Statistics > Quality check: complete?
Quality check > Entry in the ward: gaps found
Quality check > Meeting: numbers are reliable
Meeting > Decision
* Quality check: Open encounters and missing diagnoses first.
* Decision: A number without a decision is only decoration.
::

::steps Check the number of admissions of your ward
1. Choose the last complete month and one ward.
2. Open the statistics or the register of admissions for this period.
3. Write down the number of admissions and discharges.
4. Count the same month in the paper book of the ward.
5. Compare. Look for the names that are missing on one side.
6. Look for encounters that are still open although the patient left.
7. Tell the ward which kind of entry was forgotten most often.
8. Repeat the comparison next month.
::

::example 300 days in hospital
The statistics show an average stay of 61 days in the maternity ward. The director is alarmed. The head nurse looks at the list: 14 women went home in February, but nobody entered the discharge. For the system they are still in bed 3, and every day the number grows. After closing the 14 encounters with the correct dates, the average is 2.4 days. Now the night nurse checks each evening: do the patients in the list lie in the beds?
::

::exercise Calculate
A ward has 24 beds. In November (30 days) it had 96 admissions, 92 discharges and 540 bed days. Calculate the bed occupation and the average length of stay. What do you check if the computer says 540 bed days, but the ward believes that it was "almost empty"?
::answer
Available bed days: 24 × 30 = 720. Occupation: 540 ÷ 720 = 75%. Average stay: 540 ÷ 92 = 5.9 days. If the ward was almost empty, look for encounters without a final date. Each forgotten discharge adds one bed day per day. Also check whether all 24 beds exist in reality, and whether patients of another ward were booked here.
::

::check
? What is the difference between patients and encounters?
* One patient can have several encounters
- There is no difference
- Encounters are always more expensive
> Say in every report what you have counted.

? The average length of stay is suddenly very long. What do you check first?
* Encounters without a final date
- The number of doctors
- The colour of the chart
> Forgotten discharges are the usual reason.
::

::summary
- Each correct entry is counted without extra work.
- Ask for period, service, completeness and the unit of counting.
- Look at open encounters and missing diagnoses first.
- Reports for meetings contain no names, and small numbers are sensitive.
::

::read ocga-project, who-dqa, who-rhis

@quiz
? The report shows 120 visits and 100 patients in the same month. Is this an error?
* No, some patients came more than once
- Yes, the numbers must be equal
- Yes, 20 patients are missing
- It depends on the weather
> Visits are encounters, and one patient can have several.

? Calculate: 18 beds, 31 days, 446 bed days. What is the bed occupation in per cent, without decimals?
# 80 | 80% | 80 %
> 18 × 31 = 558 available bed days. 446 ÷ 558 = 79.9%.

? Which entries are needed so that a hospital stay appears correctly in the statistics?
* Outset date and service
* Final date and outcome
- The colour of the card
- The name of the cashier
> Without a final date, the patient seems to stay for ever.

? A table shows "1 woman, 44 years, HIV positive, village Duma". What is the problem?
* The person can be recognised
- The number is too small for the printer
- The village is spelled wrong
- There is no problem
> Small numbers need special protection.

? A good report can repair missing entries of the ward.
= false
> Missing entries must be completed at the source.

@exam
? What is OpenClinic GA?
* An open-source integrated hospital information system
- A system for clinical studies
- A programme that only prints invoices
- A PHP program for small practices
> It is the project open-clinic of Post-Factum, written in Java.

? Which statements about the architecture are correct?
* Users work with a web browser
* The data is stored in MySQL or MariaDB databases
- Each computer has its own database
- It works only with the internet
> One server in the hospital network serves all departments.

? In which order do you work at the registration desk?
* Search, compare, register only if nobody fits, open the encounter
- Register, search, compare
- Open the encounter without a patient
- Print the card and search later
> The order prevents duplicates.

? Match the menu with the function.
Patient == New patient, picture and card
Applications == Pharmacy, laboratory and statistics
Nursing == Care plan and vital signs graph
System == My profile and administration
> The exact names can be adapted by the hospital.

? A patient does not know the date of birth. What is right?
* Estimate the year with local events, follow the rule of the hospital, and mark it as estimated
- Enter 01/01/1900
- Leave the hospital without a registration
- Enter your own date of birth
> Doses and age groups depend on this value.

? You see two records that probably belong to one person. You have no right to merge. What do you do?
* Continue the care in the richer record, and report both numbers on the same day
- Create a third record
- Write "double" into the name
- Ignore it
> The responsible person compares and decides with a colleague.

? What does the date and the author of an entry tell you?
* How current it is, and whom you can ask
- The price of the visit
- The name of the server
- Nothing
> Read a record critically.

? A visit is an encounter for an outpatient, and an admission is an encounter for an inpatient.
= true
> Both have a date, a service and a responsible person.

? Calculate: 540 bed days and 90 discharges. What is the average length of stay in days?
# 6 | 6 days | six
> 540 ÷ 90 = 6.

? Which action protects your account?
* Signing out when you leave the computer
* A long password that you use nowhere else
- Writing the password under the keyboard
- Sharing it with the night shift
> Every entry carries the name of the account.

? The average stay in a ward jumps from 5 to 40 days. What is the most likely reason?
* Discharges were not entered
- The patients are much more ill
- The server is slow
- The ward has new beds
> Open encounters grow by one day every day.

? Which information must be compared before a merge of two records?
* At least three characteristics, for example date of birth, mother and telephone
- Only the first name
- Only the village
- The colour of the file
> A wrong merge is worse than a duplicate.

@assignment Your first week with the system | 100 | 5
Prepare a short portfolio about OpenClinic GA in your hospital. If your hospital does not use it, work with the simulators and with the invented hospital Sefa. Use no real names of patients.

Hand in: (1) one page that explains the system to a new colleague: parts, modules in use, who helps, and what to do when it does not work, (2) a description of the way of one patient through the hospital, with all places where information is written, (3) your own rule card for the registration desk with three searches, special situations and the spelling rules, (4) screenshots of both simulators at the end of the check mode, or a signed confirmation of your trainer, (5) five invented pairs of records with your decision "same person", "different" or "not sure" and the reason, and (6) one number for a ward, for example the length of stay, with the period, the calculation and your judgement about its completeness.

@rubric
- Understanding | 20 | The parts and the way of the data are explained correctly and simply
- Registration | 25 | Searches, spelling and special situations are complete and practical
- Identification | 20 | The decisions about the pairs are careful and have reasons
- Practice | 20 | Both simulators are completed without a dangerous error
- Numbers | 15 | The calculation is correct, and the completeness is judged

@checklist Before you work with real patients
- I have my own account, and I changed the first password
- I can sign out within three seconds
- I search at least three times before I register
- I let the patient say the name and the date of birth
- I know the rules for unknown persons, newborns and twins
- I know to whom I report a possible duplicate
- I read the patient bar before every entry
- I know where the paper forms for a system failure are
- I know the telephone number of the support

@trainer
This course is for everybody who will use OpenClinic GA. Plan two days for a group of up to 16 people, with one computer for each person. Mix the professions on the first day, so that everybody hears how the work of others depends on the registration.

Start without a computer. Let the group play the way of Halima through the hospital with eleven paper slips. Then show the same way in the training system. For the registration exercises, prepare 30 invented patients in the training database, including six pairs of duplicates and two pairs of twins. Let the participants search in pairs: one plays the patient and answers only what is asked.

Never train in the real database. If there is no training system, use the simulators of this course. The first day should end with the question "What would happen in your department if nobody signs out?" On the second day, let each participant explain one report number and its possible errors. For the assessment, watch each person at the registration desk for ten minutes. Look for three things: the number of searches, the question for the name, and the reading back.

@glossary
- ADT: Admission, discharge and transfer
- Duplicate: A second record for the same person
- Encounter: One contact with the hospital, a visit or an admission
- EMR: Electronic medical record
- HIS: Hospital information system
- Integrated: All departments use the same patient and the same lists
- Medical summary: The overview page of the clinical record
- Merge: To join two records of the same person
- Patient bar: The line with the identity of the open patient
- Person ID: The number that the system gives to each person
- User profile: The set of permissions for a role
- Wicket: The cash desk
