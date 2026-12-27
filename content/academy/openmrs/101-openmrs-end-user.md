@course omrs-101
academy: openmrs
code: OMRS 101
level: 1
levelname: Level 1 · End user
title: OpenMRS 3 for Clinical and Front-desk Users
difficulty: Beginner
version: OpenMRS 3 (O3) Reference Application 3.x, labels checked in December 2026
reviewed: December 2026
tags: EMR, O3, registration, visits, vitals, clinical forms, prescriptions, laboratory, appointments, wards
professions: nurse, midwife, clinical_officer, physician, pharmacist, lab_tech, data_officer, other
summary: Register and find patients, run a complete outpatient visit, order medicines and tests, book appointments and work with wards in OpenMRS 3.
description: This course prepares front-desk staff, nurses, clinicians, laboratory and pharmacy staff to work with OpenMRS 3 in a real facility. You learn what an electronic medical record changes in daily work, how to identify the right patient, how to run a visit from arrival to closing, and how to write safe orders. You practise on simulators with training patients before you touch a real system.
audience: Registration clerks, nurses, midwives, clinical officers, doctors, laboratory staff, pharmacy staff and ward staff who use or will use OpenMRS 3.
prereq: Digital literacy basics (mouse, keyboard, passwords); No experience with an electronic medical record is needed; Access to an OpenMRS 3 training system is useful but not required
icon: 🩺

@intro
A paper file can be in one place at one time. When the nurse holds it, the laboratory cannot read it, and when it is lost, the history of the patient is lost with it. An electronic medical record solves this problem, but only if everybody enters the right data for the right person at the right moment.

This course follows one patient through the health facility. She arrives at the front desk, gets a queue number, has her vital signs taken, sees a clinician, goes to the laboratory, receives medicines and leaves with an appointment. At each point you learn what the person at that desk does in OpenMRS 3, why it matters for the next person, and which mistakes to avoid. All patients in the course are invented. The screens of your facility may look a little different, because OpenMRS can be adapted, but the steps and the habits stay the same.

@outcomes
- Explain what an electronic medical record does and what it cannot do
- Sign in, choose a location and move around in OpenMRS 3
- Find a patient safely and avoid duplicate records
- Register a new patient with complete identity data
- Start, document and end a visit
- Record vital signs, allergies, conditions, notes and clinical forms
- Order medicines and laboratory tests with the order basket and follow the results
- Book and manage appointments
- Work with admissions, beds and ward notes
- Protect patient information and continue to work when the system is down

@competencies
- Identifies every patient with at least two identifiers before opening or changing a record
- Documents care during or directly after the contact with the patient
- Writes medicine and laboratory orders that another person can carry out without asking
- Recognises unsafe situations such as an allergy, a wrong unit or a wrong patient, and stops
- Protects confidentiality on shared computers

@module The electronic medical record and OpenMRS 3
You start with the idea behind an electronic record. Then you learn to sign in and to find your way on the screen.

@lesson What an electronic medical record changes | 25 | Introduction to EMR
obj:
- Define electronic medical record, visit and encounter
- Name four benefits and three risks of an electronic record
- Describe who uses the record at each step of a visit

### From one file to shared information
An **electronic medical record** (EMR) is a computer system that stores the health information of the patients of a facility. It keeps identity data, visits, vital signs, diagnoses, medicines, test results and notes. Everyone who has permission can read the same record at the same time, in different rooms.

You will also hear the term **electronic health record** (EHR). People often use both words for the same thing. When they make a difference, an EMR belongs to one facility or programme, and an EHR follows the patient across facilities.

OpenMRS is an open-source EMR platform. A community of clinicians, developers and public health organisations builds it. Open source means that the code is public and that a country can adapt it without paying for a licence. It does not mean that it runs without cost. Computers, network, training and support still need a budget.

### What gets better, and what can go wrong

| It gets better | It can go wrong |
|---|---|
| The history is available at every visit | Data is written in the record of another person |
| Handwriting is no longer a problem | A copied note hides new information |
| The system can warn about an allergy | People stop reading warnings when there are too many |
| Reports are counted by the computer | Wrong or late entry gives wrong reports |
| Two people can work on the same record | A shared password hides who did what |

The computer does not make care better by itself. It makes good habits faster, and it makes bad habits spread faster too.

### Three words you need from the first day
- A **patient** is a person with a record and one or more identifiers.
- A **visit** is the time from arrival to departure. An outpatient visit takes some hours, and a hospital stay takes days.
- An **encounter** is one contact inside a visit, such as triage, consultation or a laboratory entry. Each encounter has a date, a place and the person who did it.

::diagram flow | One visit, several encounters, one record
Front desk > Triage: patient checked in
Triage > Consultation: vital signs ready
Consultation > Laboratory: test order
Laboratory > Consultation: result
Consultation > Pharmacy: prescription
Pharmacy > Front desk: next appointment
* Front desk: Finds or registers the patient and starts the visit.
* Triage: Measures vital signs and decides who is urgent.
* Consultation: Records findings, diagnoses and orders.
* Laboratory: Reads the order, does the test and enters the result.
* Pharmacy: Checks the prescription and the allergies, then gives the medicine.
::

::video x-emr

::steps Prepare your workplace for electronic records
1. Turn the screen so that patients in the waiting area cannot read it.
2. Check that you have your own user name. Never start with the account of a colleague.
3. Find out where the paper back-up forms are for a power or network failure.
4. Write down the name and number of the person who helps when the system does not work.
5. Ask which data must be entered at your desk and by when.
::

::example The result that did not travel
Amina is 29 and pregnant. In the paper system her haemoglobin result of 6.8 g/dL reaches the ward two days later, after she has gone home. In the electronic record the laboratory enters the result at 10:40. The midwife sees it at 10:45 while Amina still sits in the corridor, and starts treatment the same day. The test is the same. The difference is that the information arrived while it could still change something.
::

::exercise Your own facility
Think of a patient who comes with fever. Write down each place where somebody writes something about this patient on paper today. For each place, write who needs this information next and how long it takes to get there.
::answer
A typical list: registration book (needed by triage, minutes), outpatient card (needed by the clinician, up to an hour), laboratory request (needed by the laboratory, carried by the patient), laboratory register and result slip (needed by the clinician, 30 to 120 minutes), prescription (needed by the pharmacy, minutes), pharmacy register (needed by the stock manager, end of day), monthly tally sheet (needed by the data clerk, end of month). In an EMR the same information is written once and read many times. Places where the patient carries paper, or where the same data is written twice, gain the most.
::

::check
? What is an encounter in OpenMRS?
* One contact within a visit, with a date, a place and a provider
- The complete stay of a patient in the hospital
- The appointment for the next visit
> The visit is the container. Encounters are the contacts inside it.

? Which statement about open-source software is correct?
* The code is public and can be adapted, but running the system still costs money
- It is free of any cost
- It cannot be used for real patients
> There is no licence fee. Hardware, network, training and support must still be paid.
::

::summary
- An EMR stores one shared record for each patient of a facility.
- A visit contains several encounters.
- The record helps only when data is entered for the right person, at the right time.
- Every user works with a personal account.
::

::read openmrs-wiki, o3-demo, who-dh

@lesson Sign in and find your way in OpenMRS 3 | 30 | O3 User Interface
obj:
- Sign in, choose the correct location and sign out
- Name the main areas of the screen
- Use the home page, the app menu and the patient chart

### The first two screens
You sign in with your user name and password. The next screen asks for your **location**, for example Outpatient Clinic, Laboratory or Maternity Ward. The location is not a detail. OpenMRS stores it with the data that you enter and uses it to show you the right queues and lists. If a nurse of the maternity ward works with the location Outpatient Clinic, her records appear in the wrong place in reports.

You can keep the same location for the next sign-in. If you move to another room, change it with **Change** next to the location in the user menu.

### Areas of the screen
OpenMRS 3 is usually called **O3**. The layout is the same on every page.

| Area | What you find there |
|---|---|
| Top bar | Search for a patient, add a patient, notifications, user menu, app menu |
| Left panel on the home page | The parts of the facility: service queues, appointments, laboratory, wards, patient lists and others |
| Middle | The page you work on |
| Right side in the patient chart | Buttons that open a **workspace**, such as orders, visit note and clinical forms |

A **workspace** is a panel that opens beside the chart. You can write an order and still read the vital signs on the left. This is one of the most useful ideas in O3. On a tablet the workspace covers the page.

### The patient chart
When you open a patient, you see the **patient banner** at the top with name, sex, age, date of birth and identifiers. Look at it every time. Below it, a menu on the left leads to the parts of the chart: patient summary, vitals and biometrics, medications, orders, results, visits, allergies, conditions, immunizations, attachments, programs and appointments. Your facility can hide or rename parts, so some names may be different.

### Signing out
A computer in a consultation room is used by many people. Sign out each time you leave the room. If you do not, the next person writes under your name, and you are responsible for the entry.

::diagram layers | Parts of the O3 screen
Top bar: Search | Add patient | User menu | App menu
Home page: Service queues | Appointments | Laboratory | Wards | Patient lists
Patient chart: Banner | Summary | Vitals | Results | Medications
Workspace: Order basket | Visit note | Clinical forms
* Banner: Shows who the patient is. Read it before each entry.
* Order basket: Collects medicines and tests before you sign them.
* App menu: Leads to other applications and, for some users, to administration.
::

::steps Your first five minutes in O3
1. Open the address of your training system in the browser.
2. Type your user name and choose Continue, then type your password.
3. Choose the location where you work today and confirm it.
4. Look at the left panel and open each part once.
5. Open the user menu and read your name and location.
6. Search for a training patient, open the chart and read the banner aloud.
7. Open the user menu again and sign out.
::

::example The wrong location
At Kora Health Centre the monthly report shows 214 visits for the laboratory and only 90 for the outpatient clinic. The laboratory never saw 214 patients. The team finds out that the computer in the outpatient clinic was used by the laboratory in the evening, and that the location was never changed back. The solution costs nothing. The first person of the day now checks the location in the user menu.
::

::exercise Find it
Without help, say where you would click to (1) look at the allergies of a patient, (2) see who is waiting for triage, (3) change your location, and (4) write an order while you read the last vital signs.
::answer
(1) Open the patient chart and choose Allergies in the left menu. (2) Open the home page and choose Service queues. (3) Open the user menu in the top bar and choose Change next to the location. (4) Open the chart at Vitals and biometrics, then open the order basket on the right side. The workspace opens beside the chart, so both are visible.
::

::check
? Why must you choose the correct location when you sign in?
* The location is stored with your entries and decides which queues and lists you see
- It changes the language of the screen
- It is only used for the weather and the time zone
> Reports count work by location, so a wrong location gives wrong numbers.

? What is a workspace in O3?
* A panel beside the chart in which you write, while the chart stays visible
- A folder with documents of the facility
- The list of all users who are signed in
> Orders, notes and forms open in workspaces.
::

::summary
- Choose the right location at every sign-in.
- The top bar is for search and settings, the left panel for places, the right side for writing.
- Read the patient banner before every entry.
- Sign out when you leave the room.
::

::read o3-docs, o3-demo, openmrs-academy

@quiz
? A nurse signs in and sees the queue of another department. What should she check first?
* The location in the user menu
- The network cable
- The battery of the computer
- The date of birth of the patient
> Queues and lists follow the location of the session.

? Which of these are encounters inside a visit?
* Triage with vital signs
* A consultation
* Entry of a laboratory result
- The name of the facility
- The password of the nurse
> Encounters are contacts or activities for one patient, with a date and a provider.

? The patient banner shows the identity of the open patient.
= true
> Name, sex, age, date of birth and identifiers are shown there on every page of the chart.

? Match each word with its meaning.
Visit == The time from arrival to departure
Encounter == One contact during the stay
Workspace == A panel for writing beside the chart
Location == The place where you work in this session
> These four words appear on almost every O3 page.

? A colleague asks you to stay signed in so that he can "quickly add something". What is the right answer?
* Sign out, and let him sign in with his own account
- Agree, because it saves time
- Agree, but only for prescriptions
- Give him your password so that he can do it later
> Each entry carries the name of the signed-in user. Shared accounts make errors impossible to follow up.

? Which part of the O3 home page shows patients who wait for a service?
* Service queues
- Attachments
- Implementer tools
- The order basket
> Service queues list the waiting patients by service and status.

@module Patients: find, register and manage
Most errors in an electronic record begin at the front desk. This module teaches the habits that prevent them.

@lesson Find the right patient | 30 | Patient Identification
obj:
- Search for a patient in more than one way
- Confirm identity with at least two identifiers
- Explain why duplicate records are dangerous

### Search first, always
Before you register anybody, you search. A patient who has two records has half a history in each of them. The clinician who opens the wrong half does not see the allergy, the pregnancy or the last test.

In O3 you click the search icon in the top bar and type a name or an identifier. Results appear while you type. You can refine the search, for example by sex, age or date of birth, depending on the settings of your facility.

### Names are difficult
Names are written in different ways. *Mohamed* can be Muhammad or Mohammed. A clerk may write the family name first. A young mother may use another name at her second visit. So use several strategies before you decide that a person is new:

1. Search with the identifier on the card, if there is one.
2. Search with the first three or four letters of the family name.
3. Search with the given name only.
4. Search with another spelling, or with the name of the other parent.
5. Ask when and where the person was here before, and search with that information.

### Two identifiers, spoken by the patient
Finding a name in the list is not enough. Confirm the person with **two identifiers**, such as full name and date of birth, or full name and medical record number. Ask an open question: "What is your date of birth?". Do not ask "Are you born in 1990?", because a tired or worried person says yes. Never use the bed number or the room as an identifier.

If the person cannot speak for himself, ask the caregiver and compare more data, such as the address and the name of the mother.

### If you find two records for one person
Do not choose one and continue silently. Use the record with the correct identifier and the longest history, and tell the person who manages records. A user with the right permission can **merge** the two records. Merging is difficult to undo, so it is done by trained staff only.

::diagram flow | Decide: existing patient or new patient?
Ask name and date of birth > Search by identifier
Search by identifier > Search by name: nothing found
Search by name > Search by other spelling: nothing found
Search by other spelling > Register new patient: still nothing
Search by identifier > Confirm two identifiers: found
Search by name > Confirm two identifiers: found
Confirm two identifiers > Open the chart: both are correct
* Confirm two identifiers: Ask open questions. The patient says the data, not you.
* Register new patient: Only after at least three different searches.
::

::steps Find a patient safely
1. Ask the person for the full name and the date of birth.
2. Ask for the patient card and type the identifier in the search field.
3. If there is no result, type the first letters of the family name.
4. Compare sex, age and address in the result list.
5. Ask for the date of birth again and compare it with the banner.
6. Open the chart only when two identifiers are correct.
7. If you are not sure, stop and ask a colleague.
::

::lab omrs-registration-sim

::example Two women, one name
Two women with the name Fatou Diallo come to Tamba Health Centre on the same morning. One is 24, the other is 42. The clerk opens the first record in the list and sends the patient to triage. The nurse reads the banner and asks for the date of birth. The answer does not match. She closes the chart and searches again. It takes one minute. Without the question, the insulin of one woman would have been written in the record of the other.
::

::exercise Which search would you try next?
A man says that he is Mamadou Ba, born around 1975. He was here last year but lost his card. The search "Mamadou Ba" shows 11 results, and none is exactly 1975. What do you do?
::answer
Do not register him yet. "Around 1975" means that the age is an estimate, so look at patients between about 1970 and 1980. Ask for more information: the village, a phone number, the reason of the last visit, the name of his mother. Compare these with the 11 results. Try other spellings such as Mamadu and Bah. If one record fits in name, village and reason of the last visit, confirm with a second identifier and use it. If no record fits after these searches, register him as new and mark the date of birth as estimated.
::

::check
? A patient is not found with the first search. What do you do?
* Search again in other ways before you register
- Register the patient at once
- Send the patient home
> At least three different searches should come before a new registration.

? Which question is the safest way to confirm identity?
* "What is your date of birth?"
- "Is your name Fatou, and are you 24?"
- "You are the patient in room 3, right?"
> An open question makes the patient give the information. A closed question invites a wrong yes.
::

::summary
- Search before you register.
- Use several spellings and identifiers.
- Confirm two identifiers with open questions.
- Report duplicates, and leave merging to trained staff.
::

::read o3-docs, openmrs-wiki, who-dh

@lesson Register a new patient | 35 | Patient Registration
obj:
- Complete the registration form without gaps
- Record an unknown date of birth correctly
- Explain what each part of the registration is used for

### Why registration deserves time
Registration takes three minutes and lasts a lifetime. Name, sex and date of birth decide which clinical rules apply. The phone number decides if a health worker can reach a patient after a dangerous result. The address decides whether a district team can find a contact during an outbreak.

### The registration form
Choose the **Add patient** icon in the top bar. The form **Create new patient** has sections, and a menu on the side lets you jump between them. The usual sections are:

| Section | Typical fields |
|---|---|
| Basic info | Given name, middle name, family name, sex, date of birth, identifiers |
| Contact details | Address, phone number |
| Relationships | Mother, father, partner, treatment supporter |
| Death info | Only for a person who has died |

Fields are required unless they are marked as optional. The facility decides which fields exist, so your form can show more or fewer. The identifier is often created by the system and shown as **Auto-generated**. Do not invent an identifier.

### Date of birth: known or estimated
The form asks whether the date of birth is known. If the patient does not know it, choose **No** and type the **estimated age** in years. For small children, use months, because the dose of a medicine and the vaccines depend on them. OpenMRS then stores the date as an estimate, and everybody can see that it is not exact. Do not type 1 January as if it were true.

To estimate an age, connect it to a known event: "Was it before or after the big flood?", "How old was your first child when the school was built?".

### Quality rules
1. Write names as they are written on the identity document. Use capital letters only at the beginning.
2. Ask the patient to spell the name, or to write it.
3. Type the phone number, then read it back digit by digit.
4. Use the address levels that the system offers. Do not write the village in the field for the district.
5. Explain in one sentence why you ask, and who can see the data.

::diagram sequence | A registration with a respectful conversation
actors: Patient | Clerk | OpenMRS
Patient > Clerk: gives name and date of birth
Clerk > OpenMRS: searches three times
OpenMRS > Clerk: no matching patient
Clerk > Patient: explains and asks for contact data
Clerk > OpenMRS: saves the registration
OpenMRS > Clerk: shows the new identifier
Clerk > Patient: writes the identifier on the card
::

::video v-e-reg

::steps Register a patient
1. Search for the patient with at least three different searches.
2. Choose the Add patient icon.
3. Enter the names, and check the spelling with the patient.
4. Choose the sex.
5. Enter the date of birth, or choose that it is not known and enter the estimated age.
6. Enter address and phone number, and read the number back.
7. Add a relationship for a child, for example the mother.
8. Read the whole form once and choose the button to register the patient.
9. Write the new identifier on the patient card and hand it over.
::

::example An estimated age that was useful
A grandmother brings a boy who looks about two years old. She does not know the date of birth. The clerk asks which festival was near his birth and gets the answer "just before the last harvest but one". He enters 22 months as the estimated age. Later the nurse plots the weight on the growth chart and finds that the boy is too light. With an invented date of birth in January, he would have looked six months older or younger, and the growth check would have been wrong.
::

::exercise Correct the registration
Find four problems: Name: "BABY OF MARIAM". Sex: empty. Date of birth: 01/01/2026, known. Phone: 7788. Address: "near the market".
::answer
1. "Baby of Mariam" is a temporary name. Record the mother as a relationship, and change the name when the child has one. 2. The sex is missing. It is required for growth charts and reports. 3. 1 January marked as known is probably invented. Ask for the real date from the birth notification or use an estimated age in months. 4. The phone number is too short. Ask again and read it back. 5. "Near the market" is not a structured address. Choose district and village from the list and put the landmark into the field for further details, if there is one.
::

::check
? The patient does not know the date of birth. What do you enter?
* The estimated age, so that OpenMRS stores the date as an estimate
- 1 January of a year that looks right, as a known date
- Today's date
> An estimated date must be visible as an estimate, because clinical decisions depend on age.

? Where does the main patient identifier come from in most O3 systems?
* The system generates it
- The clerk invents a number
- It is the phone number of the patient
> Generated identifiers are unique and often have a check digit that detects typing errors.
::

::summary
- Good registration data protects the patient at every later visit.
- Mark unknown dates of birth as estimated, and use months for small children.
- Read names and phone numbers back to the patient.
- The system creates the identifier.
::

::read o3-docs, openmrs-wiki, openmrs-academy

@lesson Manage patients: banner, lists and corrections | 25 | Patient Management
obj:
- Read and correct demographic data
- Use patient lists for follow-up
- Say which changes need a trained record manager

### Data about people changes
People move, marry, change their phone number and correct their date of birth. Patient management means that the record follows these changes. In the patient chart, open the **Actions** menu in the banner and choose to edit the patient details. The same form opens that you know from registration.

Correct errors as soon as you see them, and correct them at the source. Do not write "real name is Aissatou" in a clinical note. Change the name in the registration data.

### Patient lists
A **patient list** is a group of patients that you or your team want to follow. In O3 you find *Patient lists* in the left panel of the home page. You can make your own list, add patients from the chart, and star the lists that you use often. Examples are "Diabetes clinic Monday", "Children in the nutrition programme" and "Waiting for laboratory result".

Lists help with **follow-up**. At the end of the day you open the list and see who has not been seen. This is faster and safer than a paper on the wall, and nobody in the corridor can read it.

Keep lists small and with a clear purpose. Remove patients when the reason is over.

### Sensitive changes
Some changes affect everything else, so they are limited to trained staff:

- **Merging** two records of one person.
- **Marking a patient as deceased**. This can stop active visits and future appointments. Enter it only after the death is confirmed, and include the date and the cause if they are known.
- **Changing an identifier**. Other systems may use it.
- **Deleting** a record. In OpenMRS clinical data is normally not deleted but **voided**. It disappears from the screen, and the system keeps who did it, when and why.

::diagram tree | What you may change yourself, and what needs a record manager
Patient data
  You can correct it
    Phone and address
    Spelling of the name
    Relationships
  Ask the record manager
    Merge two records
    Change an identifier
    Void a record
  Clinical confirmation needed
    Mark as deceased
* Merge two records: Joins two histories. It is difficult to undo.
* Void a record: Hides it and keeps the reason and the user.
::

::steps Make and use a follow-up list
1. Open Patient lists on the home page and choose New list.
2. Give the list a clear name and write its purpose in one sentence.
3. Open the chart of a patient, open the Actions menu and add the patient to the list.
4. At the end of the day, open the list and look at each patient.
5. Call or visit the patients who did not come.
6. Remove patients who no longer need follow-up.
::

::example Seven names every Friday
The nurse in Wote keeps a list called "HIV-exposed babies, test due". Every Friday she opens it and looks at the date of the last visit. In March it has seven names. Two mothers did not come. She calls both from the phone number in the record. One baby moved to another district, so she writes a transfer note and removes the name. The other comes on Monday. In the paper system nobody had noticed for four months.
::

::exercise What kind of change is it?
Decide for each case: do it yourself, or ask the record manager. (a) New phone number. (b) The patient has two records with different numbers. (c) The family name has a typing error. (d) A visit was written for the wrong patient.
::answer
(a) Do it yourself in the registration data. (b) Ask the record manager. The records must be compared and merged. (c) Do it yourself after you have seen a document or asked for the spelling. (d) Ask for help. The entry must be voided in the wrong record with a reason, and written again in the right record. Tell the clinician at once, because someone may already have used the wrong information.
::

::check
? What happens to clinical data that is "deleted" in OpenMRS in normal use?
* It is voided: hidden, but kept with the user, the date and the reason
- It is removed from the computer forever
- It is moved to another patient
> Voiding protects the history and makes corrections traceable.

? What is a patient list good for?
* Following a group of patients for a clear purpose
- Storing the passwords of patients
- Replacing the registration of patients
> A list links to existing records. It does not replace them.
::

::summary
- Correct demographic data at the source, not in a note.
- Patient lists support follow-up.
- Merging, identifiers and voiding belong to trained staff.
- OpenMRS voids data and keeps the trace.
::

::read o3-docs, openmrs-wiki

@quiz
? You find two records for the same person. What is the correct action?
* Report it to the record manager, and use the record with the correct identifier for now
- Delete the shorter record yourself
- Register the person a third time
- Ignore it
> A trained person compares the records and merges them.

? A child of about eight months comes without documents. How do you enter the age?
* Date of birth not known, estimated age 8 months
- Date of birth 1 January, known
- Age 1 year, because months are not important
- Leave the field empty and save
> Months matter for doses, vaccines and growth. The date is stored as an estimate.

? Which data are safe identifiers for a patient?
* Full name
* Date of birth
* Medical record number
- Bed number
- Room number
> Beds and rooms change. They never identify a person.

? You should search at least once with a different spelling before you register a new patient.
= true
> Different spelling is a frequent reason for duplicate records.

? A clerk writes "wrong phone, new one is 0711 222 333" in a clinical note. Why is this a problem?
* The registration data stays wrong, and people who call the patient use the old number
- Clinical notes cannot contain numbers
- The note will be deleted at midnight
> Correct the data where it is stored. Then every list and every reminder uses the right number.

? Put the words together.
Merge == Join two records of one person
Void == Hide an entry but keep the trace
Estimated == Date of birth that is not exact
Preferred identifier == The number that is shown first in the banner
> These terms appear in most OpenMRS systems.

? Where do you add a caregiver for a child?
* In the relationships section
- In the family name field
- In the allergy list
- In the password field
> Relationships connect the record of a child with the mother or another caregiver.

@module Visits and clinical documentation
Now the patient is in the system. This module follows the visit from the queue to the clinical form.

@lesson Visits, encounters and queues | 30 | Clinical Encounters; Clinical Workflows
obj:
- Start and end a visit
- Move a patient through service queues
- Explain why an open visit causes problems

### The visit is the container
Clinical data in O3 is entered inside a visit. When a patient arrives, somebody starts the visit. You choose the **visit type**, such as outpatient or inpatient, the location and the start time. An active visit is shown with a tag in the patient banner. If you try to write an order without an active visit, O3 asks you to start one.

Three cases need care:

1. **The patient has an active visit already.** Perhaps nobody ended the last one. Look at the date. If it is from last week, end it with the correct date before you start a new one.
2. **You enter data later.** When you copy paper forms after a power failure, choose the date in the past, not today.
3. **The patient goes home.** End the visit. Otherwise the system believes that the patient is still in the facility.

### Service queues
A queue shows who waits for which service. When the visit starts, the patient can be added to a queue with a **service** (for example triage), a **priority** and a **status**, such as waiting or in service. Staff choose the next patient from the queue. When the service ends, they move the patient to the next service, for example from triage to consultation.

Priority must be a clinical decision. A child with danger signs goes first. A person who shouts does not.

### A good workflow
A **workflow** is the agreed order of steps in your facility. The computer does not replace this agreement. Write down which role starts the visit, who moves the patient, and who ends the visit. Without it, some patients stay in the queue forever, and the average waiting time in the dashboard says nothing.

::diagram flow | A patient moves through the queues
Arrival > Start visit: front desk
Start visit > Triage queue: priority set
Triage queue > Consultation queue: vital signs done
Consultation queue > Laboratory: tests ordered
Laboratory > Consultation queue: results ready
Consultation queue > Pharmacy: prescription signed
Pharmacy > End visit: medicines given
* Start visit: Choose the visit type, the location and the time.
* End visit: Closes the container. Reports use the end time.
::

::steps Run a visit from start to end
1. Find the patient and confirm two identifiers.
2. Start the visit from the banner or from the search result, and choose the visit type.
3. Add the patient to the triage queue and set the priority.
4. At triage, choose the patient from the queue and change the status to in service.
5. Move the patient to the consultation queue when the vital signs are saved.
6. After treatment, check that all orders and notes are signed.
7. End the visit.
8. At closing time, open Active visits and look for visits that nobody ended.
::

::example Forty open visits
On Friday afternoon the list of active visits at Lako Health Centre has 52 names, but only 12 people are in the building. For 40 patients nobody ended the visit. On Monday the system will not start new visits for them without a decision, and the average length of a visit in the report is three days. The team decides that the pharmacy ends the visit, because it is the last station for most patients. Two weeks later the list is correct.
::

::exercise Set the order
Four people wait for triage. (a) A man with a cut finger, arrived 08:05. (b) A baby who does not drink and is very sleepy, arrived 08:40. (c) A woman for a prescription refill, arrived 07:50. (d) A pregnant woman with strong headache and blurred vision, arrived 08:30. Who goes first, and why?
::answer
First (b): a baby who cannot drink and is very sleepy has general danger signs and needs care at once. Then (d): strong headache and blurred vision in pregnancy can mean pre-eclampsia, so the blood pressure must be taken immediately. Both can be seen at the same time if two staff members are present. Then (a) and (c) in order of arrival, unless the finger bleeds heavily. Arrival time matters only between patients with the same urgency.
::

::check
? What should you do when a patient has an active visit from last week?
* End the old visit with the correct date, then start a new one
- Write today's data into the old visit
- Register the patient again
> Data of today must not be stored in the visit of last week.

? Who decides the priority in a queue?
* A trained person, on clinical grounds
- The patient who arrived first in every case
- The computer, by the name
> Priority is a clinical decision. The system only shows it.
::

::summary
- Clinical data is entered inside an active visit.
- Queues show who waits for which service and with which priority.
- Somebody must be responsible for ending the visit.
- Check active visits at the end of each day.
::

::read o3-docs, openmrs-wiki, who-dh

@lesson Vital signs, allergies, conditions and visit notes | 40 | Clinical Workflows; Clinical Dashboards
obj:
- Record vital signs with the right units and react to abnormal values
- Record allergies and conditions so that others can use them
- Write a short and useful visit note

### Vital signs
Open the chart and choose **Record vital signs**, or use the button in the header of the vitals. The form asks for temperature, blood pressure, heart rate, respiration rate, oxygen saturation, weight, height and, for children, the middle upper arm circumference (MUAC). The system calculates the body mass index.

O3 marks values outside the normal range. It also refuses values that are impossible. A weight of 710 kg is probably 71.0 with a missing decimal point. Read each number back from the screen before you save. A wrong weight leads to a wrong dose.

### Allergies
Always record the answer to the question "Do you have an allergy?". Record the allergen, the reaction and the severity. "Rash" and "could not breathe" are very different. If the patient has no known allergy, record that too. An empty list can mean "no allergy" or "nobody asked". These two are not the same.

### Conditions and diagnoses
A **condition** stays on the problem list across visits, such as hypertension or asthma. A **diagnosis** belongs to one encounter, such as malaria today. A diagnosis can be provisional or confirmed. Choose the entry from the search list instead of free text, because reports can count coded entries but not sentences.

### Visit note
The visit note holds the diagnoses of the visit and your text. A good note is short, and the next person can act on it. One simple structure is SOAP:

- **S**ubjective: what the patient says
- **O**bjective: what you see and measure
- **A**ssessment: what you think
- **P**lan: what will happen, by whom and when

Do not copy the note of the last visit. Old errors travel with it.

### The patient summary as a clinical dashboard
The first page of the chart collects the newest information in small tables, such as vital signs, active medications, conditions and results. Read it before you ask the first question. It answers three things: What is the main problem? What is the patient taking? What is unusual today?

::diagram layers | What to read in the summary before you start
Safety: Allergies | Active medications
Now: Vital signs | Reason for the visit
History: Conditions | Previous visits | Results
* Allergies: Read them first. An empty list means that you must ask.
* Active medications: Look for medicines that do not go together.
* Results: Check the date and the unit, not only the number.
::

::steps Document a consultation
1. Read the banner and confirm two identifiers.
2. Read allergies, active medications and the last vital signs.
3. Record new vital signs and look at the marked values.
4. Ask about allergies and update the list.
5. Open the visit note, choose the primary diagnosis and add secondary diagnoses if needed.
6. Write the note with the four SOAP parts.
7. Save, and check that the entry appears in the chart.
::

::sim e-consult

::example A blood pressure that changed the visit
Mariam, 31 weeks pregnant, comes for a routine check. The nurse records 164/112 mmHg. O3 marks the value. She repeats the measurement after a few minutes, gets 162/110 and calls the clinician at once instead of sending Mariam back to the queue. The note says: "S: headache since yesterday. O: BP 162/110 repeated, urine protein 2+. A: suspected severe pre-eclampsia. P: magnesium sulfate per protocol, referral to the district hospital, ambulance called 10:20."
::

::exercise Improve the note
A note says: "Patient better. Continue treatment. Come back." Write a better one for a man of 58 with hypertension. His blood pressure is 148/92, he takes amlodipine 5 mg, and he forgets the tablet two days a week.
::answer
One possible note: "S: feels well, no headache, no chest pain. Forgets amlodipine about two days per week. O: BP 148/92 seated, weight 81 kg. A: hypertension not controlled, probably because of missed doses. P: continue amlodipine 5 mg once daily, take it with the morning meal, wife will remind him. Review in 4 weeks with BP. Consider dose increase if still above target with regular use." The next clinician knows the reason, the plan and the date.
::

::check
? What does an empty allergy list tell you?
* Nothing certain. You must ask and record the answer
- The patient has no allergy
- The patient refused to answer
> "No known allergies" must be recorded actively.

? What is the difference between a condition and a diagnosis in OpenMRS?
* A condition stays on the problem list across visits, and a diagnosis belongs to an encounter
- They are two words for the same field
- A condition is written by nurses, a diagnosis by doctors
> Hypertension is a condition that stays. Malaria today is a diagnosis of the encounter.
::

::summary
- Read numbers back before you save vital signs.
- Record allergies with reaction and severity, and record "no known allergies" too.
- Conditions stay, diagnoses belong to an encounter.
- A useful note tells the next person what to do and when.
::

::read o3-docs, who-dh, smart-guidelines

@lesson Clinical forms | 30 | Clinical Forms
obj:
- Open, complete and correct a clinical form
- Handle required fields, skip rules and calculated fields
- Explain how a form becomes data for reports

### When to use a form
Vital signs, orders and notes have their own workspaces. For programmes with a fixed list of questions, such as antenatal care, HIV follow-up or tuberculosis screening, the facility uses **clinical forms**. A form asks the same questions in the same order for every patient. This protects quality, and it makes the data comparable.

Open the patient chart, and choose **Clinical forms** on the right side. You see the forms that are published for your facility and when each one was last completed for this patient. Choose the form. It opens in a workspace beside the chart.

### How a form behaves
- **Required questions** are marked. You cannot save without them.
- **Skip rules** hide questions that do not apply. If the patient is male, the questions about pregnancy do not appear.
- **Calculated fields** fill themselves. The expected date of delivery follows from the last menstrual period.
- **Limits** stop impossible values, for example a gestational age of 60 weeks.

If a question does not appear, do not search for another form. Check the answer that controls it.

### What happens after you save
OpenMRS creates an **encounter** and stores each answer as an **observation**. An observation is one fact, for example "fundal height 28 cm". The question behind it is a **concept** from the dictionary of the system. Because every answer is stored as a coded fact, a report can count how many pregnant women had their blood pressure measured. A sentence in a note cannot be counted like this.

### Correct a mistake
Open the visits page of the chart, find the encounter and choose to edit it. OpenMRS keeps the old value in the history. Do not complete a second form for the same contact, because the report would count two contacts.

::diagram flow | From a form to a report
Clinical form > Encounter: you save
Encounter > Observations: one for each answer
Observations > Chart: shown to the team
Observations > Report: counted by the system
* Observations: One fact each, linked to a concept of the dictionary.
* Report: Uses coded answers, not free text.
::

::steps Complete a clinical form
1. Check the banner and the active visit.
2. Open Clinical forms and choose the form for today's contact.
3. Answer the questions with the patient, not from memory afterwards.
4. If a question is missing, check the answer that controls it.
5. Read warnings beside the fields and correct the values.
6. Save, and look for the confirmation.
7. Open the visits page and check that the encounter is there once.
::

::example A question that disappeared
A student nurse completes the antenatal form and cannot find the question about malaria prevention. She thinks that the form is broken and uses a paper form. A colleague looks at the first page: "gestational age 11 weeks". The protocol of the facility starts this prevention from 13 weeks, so the form hides the question. The date of the last menstrual period was typed in the wrong month. After the correction the form shows 15 weeks, and the question appears.
::

::exercise One form or two?
A nurse saved an antenatal form at 09:10. At 09:30 she sees that the haemoglobin is 10.8 and not 18.0. What should she do, and what happens if she completes a new form instead?
::answer
She opens the encounter in the visits page and edits it. The value changes to 10.8, and the system keeps the first value in the history with her name and the time. If she completes a new form, the woman has two antenatal contacts on one day. The report counts two contacts, and the chart shows two haemoglobin values, one of them impossible. Another person may use the wrong one.
::

::check
? A required question is not visible in the form. What is the most likely reason?
* An earlier answer hides it because of a skip rule
- The computer has a virus
- The form was deleted
> Check the answers that control the question, such as sex, age or dates.

? Why are coded answers better for reports than free text?
* The system can count and compare them
- They use less paper
- They are always longer
> Each coded answer is an observation with a concept, so it can be counted.
::

::summary
- Clinical forms ask the same questions for every patient.
- Skip rules, limits and calculated fields help you, but the first answers must be correct.
- Each answer becomes an observation in an encounter.
- Edit the encounter to correct a mistake. Do not add a second form.
::

::read o3-docs, openmrs-wiki, smart-guidelines

@quiz
? A patient leaves the facility and nobody ends the visit. What are the effects?
* The patient still appears as present in the list of active visits
* The length of the visit in the report is wrong
* The next visit cannot start cleanly
- The patient is deleted
- The vital signs change
> Ending the visit is a small step with large effects on lists and reports.

? A weight of 640 kg is entered for an adult. What is the most likely explanation?
* A decimal point is missing: 64.0 kg
- The scale measures in kilometres
- The patient is a child
- The system added all visits together
> Read each value on the screen before you save.

? A patient says that penicillin causes a skin rash. Where do you record it?
* In the allergies, with allergen, reaction and severity
- Only in the visit note
- In the family name field
- Nowhere, because a rash is not dangerous
> Structured allergies can be shown in the banner or used for warnings. A sentence in a note is easily missed.

? "No known allergies" should be recorded actively.
= true
> An empty list does not tell the next person whether somebody asked.

? Match the part of the SOAP note with an example.
Subjective == "Cough for three days"
Objective == Temperature 38.6 °C
Assessment == Suspected pneumonia
Plan == Amoxicillin for 5 days, review on Thursday
> The structure helps the next person to find the plan.

? You completed the wrong form for a patient. What do you do?
* Void or edit the encounter with a reason and complete the right form
- Leave it and add a note
- Register the patient again
- Turn off the computer
> A wrong encounter must not stay in the chart or in the report.

? Which entry can a report count directly?
* A coded diagnosis chosen from the list
- A long sentence in the visit note
- A photo of the paper file
- A phone call with a colleague
> Coded entries refer to concepts, and reports count concepts.

@module Orders: medicines, laboratory and appointments
Orders connect people. A clear order lets the laboratory and the pharmacy work without asking back.

@lesson Prescribe with the order basket | 40 | Medication Management; Prescriptions
obj:
- Write a complete medication order
- Renew, modify and discontinue an order
- Use the five checks before you sign

### The order basket
Open the **order basket** on the right side of the chart. It works like a shopping basket. You add medicines and tests, you check them, and then you sign them together. Nothing is ordered until you choose **Sign and close**.

Choose **Add** beside the drug orders, search for the medicine and select the entry with the right strength and form. Then complete the order form:

| Field | Example | Why it matters |
|---|---|---|
| Dose and unit | 1 tablet | The unit decides everything. 5 mL is not 5 mg |
| Route | Oral | The same medicine can exist for injection |
| Frequency | Twice daily | Avoid abbreviations that can be misread |
| Duration | 5 days | Without it, nobody knows when to stop |
| Quantity to dispense | 10 tablets | The pharmacy checks it against dose and duration |
| Indication | Pneumonia | The pharmacist can detect a wrong choice |
| Patient instructions | Take after food | Printed on the label in some systems |

### Change an order in the right way
A signed order is not overwritten. If the dose changes, use **Modify**. The old order stops and a new one starts, and both stay in the history. To repeat a treatment, use **Renew**. To stop it, use **Discontinue** and write the reason. Never leave an old order active and add a new one for the same medicine. The patient could receive both. O3 warns when an active order exists for the same drug. Read this warning.

### Five checks before you sign
1. Right patient: the banner, not your memory.
2. Allergy: the list, and the class of the medicine. Amoxicillin is a penicillin.
3. Dose: for weight, age and kidney function.
4. Interaction: with the active medications.
5. Pregnancy or breastfeeding: is the medicine allowed?

### The pharmacy side
The dispensing application shows active prescriptions. The pharmacist reads the order, checks the allergies and the conditions that are shown beside it, and records what was given. If the exact product is not in stock, the pharmacist records the product and the quantity that were really dispensed. Prescribed and dispensed can differ, and both are true.

::diagram sequence | One prescription, two professionals
actors: Clinician | OpenMRS | Pharmacist
Clinician > OpenMRS: signs the order
OpenMRS > Pharmacist: shows the active prescription
Pharmacist > OpenMRS: reads allergies and history
Pharmacist > Clinician: asks if something is unclear
Pharmacist > OpenMRS: records what was dispensed
OpenMRS > Clinician: shows dispensed medicine in the chart
::

::video v-o3-visit

::steps Write a medication order
1. Read the banner and the allergies.
2. Open the order basket and choose Add beside the drug orders.
3. Search for the medicine and select the right strength and form.
4. Enter dose, unit, route, frequency, duration and quantity.
5. Enter the indication and simple instructions for the patient.
6. Calculate: dose × times per day × days = quantity.
7. Go through the five checks.
8. Choose Sign and close, and look at Active medications.
::

::lab omrs-visit-sim

::example Quantity does not match
An order says: metformin 500 mg, 1 tablet twice daily, 30 days, quantity 30. The pharmacist calculates 1 × 2 × 30 = 60 and calls the clinician. It was a typing error. Without the check, the patient would have stopped the treatment after 15 days. Next month the chart would have shown "treatment not effective" and somebody would have increased the dose.
::

::exercise Complete the order
A child of 14 kg needs amoxicillin 40 mg per kg twice daily for 5 days (use the protocol of your country for real patients). The facility has dispersible tablets of 250 mg. Calculate the dose, the number of tablets per dose and the quantity.
::answer
Dose: 14 × 40 = 560 mg twice daily. With tablets of 250 mg, 560 / 250 = 2.24, so the protocol table normally rounds to 2 tablets (500 mg) twice daily for this weight band. Quantity: 2 tablets × 2 times × 5 days = 20 tablets. Write the order as "2 tablets (500 mg), oral, twice daily, 5 days, quantity 20, indication pneumonia". Always use the weight table of your national guideline, because it already contains the correct rounding.
::

::check
? The dose of an active medicine must be increased. What do you do in O3?
* Modify the order, so that the old one stops and a new one starts
- Add a second order for the same medicine
- Write the new dose in the visit note only
> Two active orders for the same medicine can lead to a double dose.

? A medicine is prescribed as 1 tablet three times daily for 7 days. Which quantity is correct?
# 21 | 21 tablets
> 1 × 3 × 7 = 21.
::

::summary
- Nothing is ordered until you sign the order basket.
- A complete order has dose, unit, route, frequency, duration, quantity and indication.
- Modify, renew and discontinue keep the history clean.
- Prescriber and pharmacist both check allergy, dose and interaction.
::

::read o3-docs, openmrs-wiki, who-dh

@lesson Laboratory orders and results | 35 | Laboratory Workflows; Orders and Results
obj:
- Order a test with the information that the laboratory needs
- Follow an order from request to result
- Read a result with unit, range and date

### Order a test
In the order basket, choose **Add** beside the lab orders and search for the test. Set the priority. *Stat* means that you need the result now. Use it only when the result changes what you do in the next hour. If everything is urgent, nothing is urgent. Add a short reason, such as "fever and chills for 3 days". The laboratory can then judge whether the result fits the clinical picture.

### The laboratory side
The laboratory application on the home page shows the orders by status. The words may differ in your facility, but the logic is the same:

| Status | Meaning | Who acts |
|---|---|---|
| New or received | The order is there, no work yet | Laboratory collects the sample |
| In progress | Someone picked up the request | Laboratory runs the test |
| Pending review | The result is entered and waits for approval, if your facility uses this step | Senior laboratory staff |
| Completed | The result is final | Clinician reads it and acts |
| Declined | The test cannot be done, with a reason | Clinician decides what to do |

If the sample is not usable, the laboratory declines the order and writes the reason. Silence is the worst answer, because the clinician waits.

### Label the sample at the bedside
Most laboratory errors happen before the analysis. Write the name, the identifier, the date and the time on the tube **in front of the patient**, not at the desk. An excellent machine gives a perfect result for the wrong person if the tubes are exchanged.

### Read a result
A result has a value, a **unit** and a **reference range**. Haemoglobin 7.2 g/dL is severe anaemia in many situations. 72 g/L is the same result in another unit. The results page of the chart marks abnormal values and shows the trend over time. The trend is often more important than one value. A creatinine that rises from 80 to 160 µmol/L tells you more than a single number.

A **critical result** is a value that needs action at once. The laboratory calls the clinician and writes in the system who was informed and at what time.

::diagram flow | The life of a laboratory order
Order signed > Sample collected: label at the bedside
Sample collected > Test in progress: laboratory picks up the order
Test in progress > Result entered: value and unit
Result entered > Result approved: second person checks
Result approved > Clinician acts: note and treatment
Sample collected > Order declined: sample not usable
Order declined > Order signed: new order with a new sample
* Result approved: Some facilities use this step, others do not.
* Clinician acts: A result that nobody reads has no value.
::

::steps Order a test and close the loop
1. Open the order basket and add the test.
2. Set the priority and write the reason.
3. Sign and close the basket.
4. Collect the sample, confirm two identifiers and label the tube at the bedside.
5. Look at the results page before the patient leaves.
6. Record your assessment and the plan in the visit note.
7. If the result is not ready, add the patient to a follow-up list.
::

::example The loop that stayed open
A test for tuberculosis is ordered on Monday. The result is positive and is entered on Wednesday. Nobody reads it, because the patient went home on Monday. On the following Monday the nurse opens the list "Waiting for laboratory result" and finds the name. She calls the patient the same day. The order, the sample and the test were correct. Only the list closed the loop.
::

::exercise What is missing?
A clinician orders "blood test, urgent" for a child with fever and pale palms. The laboratory cannot work with this order. Write a better one, and say who does what next.
::answer
Better: "Malaria rapid test and haemoglobin, stat. Fever for 3 days, severe palmar pallor, 2 years." The nurse confirms the identity, collects the sample and labels it beside the child. The laboratory picks up the order, does both tests and enters the values with units. If the haemoglobin is critical, the laboratory calls the clinician immediately and records the time of the call. The clinician reads the results in the chart, writes the assessment and starts treatment or referral.
::

::check
? When should you label a sample tube?
* At the bedside, directly after the collection
- At the end of the shift
- When the result is ready
> Labels written later are a common cause of exchanged samples.

? The laboratory cannot use a sample because it is clotted. What should happen in the system?
* The order is declined with a reason, so that the clinician can order again
- The order stays open without a comment
- The laboratory enters a normal value
> A reason in the system tells the clinician what to do next.
::

::summary
- A good order has the test, the priority and the reason.
- Label samples at the bedside.
- Read the value with its unit, range and trend.
- Critical results are called and documented, and open results need a follow-up list.
::

::read o3-docs, openelis, openmrs-wiki

@lesson Appointments and follow-up | 25 | Appointments
obj:
- Book, change and cancel an appointment
- Connect the appointment with the visit on the day
- Use the list of missed appointments

### Why appointments matter
Chronic care, antenatal care and vaccination depend on the next contact. An appointment in the system tells the team who is expected, spreads the work over the week and shows who did not come.

### Book an appointment
You can create an appointment from the patient chart or from the appointments page on the home page. You choose the **service**, for example "Hypertension clinic", the appointment type, the date and time, the length and, if needed, the provider. Write a short note only if it helps on the day, such as "bring all medicines".

Ask the patient before you choose the day. A date on market day will be missed. Write the date on the patient card as well, because the patient cannot see your screen.

Some services have a limit for each day. If O3 warns that the day is full or that two appointments are in conflict, choose another time instead of adding one more.

### On the day
The appointments page lists the patients who are expected. When the patient arrives, choose the action to check in. O3 can start the visit at the same time. During the day you see who is scheduled, checked in, completed and missed. If a patient cancels, record it. A cancelled appointment is different from a missed one.

### Missed appointments
At the end of the day, look at the missed appointments. Decide with your team what happens, for example a phone call after two days and a visit by the community health worker after seven days. A list without an action is only a list of problems.

::diagram cycle | The appointment loop
Visit ends > Next date agreed > Reminder > Patient arrives > Check in > Visit starts > Missed list checked
* Next date agreed: Ask the patient which day is possible.
* Missed list checked: Every missed name gets an action and a person.
::

::steps Book an appointment that will be kept
1. Ask the patient which day and time is possible.
2. Open the chart, go to Appointments and choose to add an appointment.
3. Choose service, date, time and provider.
4. Check for a warning about a full day or a conflict.
5. Save, and write the date on the patient card.
6. Repeat the date aloud and explain why the visit is important.
7. Check the phone number for the reminder.
::

::example Half of them came
The diabetes clinic in Mandi books 40 patients for each Monday, and about 20 come. The nurse looks at the list of missed appointments and sees that most of them live in two villages. The bus from there runs on Tuesday and Friday. She moves these patients to Tuesday. In the next month 34 of 40 patients come. The clinic did not need more reminders. It needed the right day.
::

::exercise Plan the follow-up of missed appointments
Write a simple rule for a clinic for hypertension with 60 patients each week. Say who looks at the list, when, and what happens after one missed appointment and after two.
::answer
Example: The nurse opens the list of missed appointments every day at 15:30. After one missed appointment she calls the patient within two working days, books a new date and writes the reason in the chart. If the patient cannot be reached, or misses a second appointment, the community health worker visits the home within seven days. On the last Friday of the month the team counts the missed appointments and the reasons, and changes the clinic day or the booking rule if one reason is frequent.
::

::check
? A patient calls and says that she cannot come. How do you record it?
* Cancel or reschedule the appointment, so that it does not count as missed
- Leave it and wait
- Mark it as completed
> Cancelled and missed appointments mean different things for follow-up and reports.

? What should happen when a patient with an appointment arrives?
* Check in the patient, which can start the visit
- Register the patient again
- Delete the appointment
> The check-in links the appointment with the visit.
::

::summary
- Agree on the date with the patient and write it on the card.
- Check in the patient on the day, so that the appointment and the visit are linked.
- Missed appointments need an action, a person and a deadline.
::

::read o3-docs, openmrs-wiki

@quiz
? Which information makes a medication order complete?
* Dose and unit
* Frequency
* Duration
* Quantity
- The name of the clerk
- The colour of the tablet
> Route and indication belong to a complete order too.

? A patient is allergic to penicillin. Which medicine must you not order without a clinical review?
* Amoxicillin
- Paracetamol
- Artemether and lumefantrine
- Oral rehydration salts
> Amoxicillin belongs to the penicillins.

? In O3, a drug order is active as soon as you add it to the basket.
= false
> The order starts when you sign the basket.

? An order says 2 tablets twice daily for 3 days. How many tablets should the pharmacy give?
# 12 | 12 tablets | twelve
> 2 × 2 × 3 = 12.

? What should the laboratory do with a critical result?
* Call the clinician at once and record who was informed and when
- Wait until the clinician opens the chart
- Print it and put it on the pile
- Send it to the patient by post
> A critical value needs action now, and the call must be documented.

? Match the action with the situation.
Modify == The dose changes
Renew == The same treatment continues after the end date
Discontinue == The medicine must stop
Decline == The laboratory cannot do the test
> The right action keeps the history of the order clear.

? A clinic has many missed appointments from one village. What is the best first step?
* Find out why, for example by looking at transport and market days
- Stop booking patients from this village
- Send more letters
- Delete the missed appointments
> The list shows a pattern. The reason must come from the patients.

@module Inpatient work, downtime and privacy
The last module covers the ward, the days without electricity, and the rules that keep trust.

@lesson Work with wards and beds | 30 | Clinical Workflows
obj:
- Follow a patient from admission request to discharge
- Read a ward card and update a bed
- Write inpatient notes for a safe handover

### The ward page
Facilities with beds can use the ward application. It shows the ward as a set of cards, one for each patient, arranged by bed. A card shows the name, the age and other data that the hospital has chosen, for example the time since admission or pending orders. A click opens a workspace with details and actions.

### The steps of an inpatient stay
1. **Admission request.** The clinician in the outpatient clinic or in the emergency room asks for admission. The request appears in the ward as *Admission requests*.
2. **Admit.** The ward nurse checks the identity, chooses a bed and admits the patient.
3. **Care on the ward.** Vital signs, orders, forms and in-patient notes are recorded in the chart or in the workspaces of the ward.
4. **Transfer or bed swap.** If the patient moves to another bed or ward, record it at the same moment. The laboratory and the kitchen look for the patient where the system says.
5. **Discharge.** The nurse confirms the discharge and can write a short discharge note. The bed becomes free.

### Handover
Every shift ends with a handover. A written note for each patient helps when the ward is busy. Say who the patient is, what the main problem is, what changed in the last hours and what must happen next. Use the note in the system, not a paper in your pocket.

### Mothers and newborns
A newborn is a separate patient with a separate record. The ward page can show the mother and the child together, but each one has an own chart. Never write the weight of the baby in the chart of the mother.

::diagram flow | From the emergency room to discharge
Clinician > Admission request: decides to admit
Admission request > Bed assigned: ward nurse checks identity
Bed assigned > Ward care: vital signs, orders, notes
Ward care > Transfer: another bed or ward
Transfer > Ward care: location updated
Ward care > Discharge: summary and medicines
Discharge > Bed free: cleaned and available
* Bed assigned: The bed in the system must be the bed in the room.
* Discharge: Closes the stay and frees the bed.
::

::steps Admit a patient to the ward
1. Open Wards on the home page and choose Manage beside the admission requests.
2. Open the request and compare the name and the date of birth with the wristband.
3. Choose a free bed and admit the patient.
4. Record the first vital signs within the time of your protocol.
5. Read the allergies and the active orders.
6. Write a short admission note with the plan for the next hours.
7. Tell the patient how to call for help.
::

::example Bed 7 or bed 9?
A patient moves from bed 7 to bed 9 during the night, and nobody changes it in the system. In the morning the pharmacy brings the medicines for "bed 7". A new patient lies there. The nurse asks for the date of birth and finds the error before the injection. The event has two lessons. Record the move at once, and never identify a patient by the bed.
::

::exercise Write a handover note
Patient: Oumar, 6 years, severe malaria, second day. In the last 12 hours: no convulsions, temperature 37.9 °C, drinks a little, haemoglobin 6.1 g/dL this morning. Next: haemoglobin at 18:00, change to oral treatment when he can eat. Write four lines.
::answer
Example: "Oumar, 6 years, bed 4, severe malaria, day 2. Since yesterday evening: no convulsions, temperature 37.9 °C, drinks small amounts, still sleepy. Haemoglobin 6.1 g/dL at 08:00, no signs of breathing difficulty. To do: haemoglobin at 18:00, call the clinician if below 5 or if he breathes fast. Change to oral treatment when he eats." The reader knows the person, the problem, the change and the next step with a limit for calling help.
::

::check
? A patient changes the bed. When do you update the system?
* At the moment of the move
- At the end of the week
- Only if the ward changes
> Other departments rely on the location in the system.

? Where do you record the weight of a newborn?
* In the newborn's own record
- In the chart of the mother
- In the note of the ward
> The newborn is a separate patient.
::

::summary
- Admission starts with a request and ends with a bed in the system.
- Record transfers when they happen.
- A handover note says who, what, what changed and what is next.
- Mother and newborn have separate records.
::

::read o3-docs, openmrs-wiki

@lesson Privacy, downtime and safe habits | 30 | Clinical Dashboards; Clinical Workflows
obj:
- Apply five rules of confidentiality in daily work
- Continue to work during a power or network failure
- Enter paper records afterwards without errors

### Confidentiality
Patients tell you things that they do not tell their family. The electronic record makes it easy to read, and also easy to misuse. OpenMRS can record who opened and changed data. The rules are simple:

1. Open only the records that you need for your work. Curiosity is not a reason, even for a neighbour, a colleague or a famous person.
2. Never share your password, and never write it on the monitor.
3. Lock or sign out when you leave the computer.
4. Do not take photos of the screen with a private phone, and do not send patient data in chat groups.
5. Speak quietly. The corridor hears everything.

If you see a problem, such as a shared password or a photo of a chart, tell the person responsible for data protection. Reporting early protects patients and colleagues.

### Downtime
Every system fails sometimes. A facility needs a **downtime plan** on paper. It says when to change to paper, which forms to use, who keeps them and who enters the data later.

During downtime:
- Write the full name, the identifier if you know it, the date and the time on every form.
- Ask about allergies again. You cannot see the list.
- Keep all forms in one marked box.

After downtime:
- Enter the data within one working day, in the order of time.
- Use the **date and time of the paper**, not the time of the entry.
- Mark each form when it is entered, and compare the number of forms with the number of new visits.

### Safe habits for every day
Read the banner. Read the number again. Read the warning. These three seconds prevent most of the errors that we have seen in this course.

::diagram flow | From failure back to normal
System fails > Wait ten minutes: call support
Wait ten minutes > Paper forms: still down
Paper forms > Marked box: every form
System returns > Enter by time: use the date of the paper
Marked box > Enter by time: one working day
Enter by time > Compare numbers: forms and visits
* Wait ten minutes: Choose the time in your own plan, and write it down.
* Compare numbers: Missing forms are found on the same day, not after a month.
::

::steps Enter paper records after a failure
1. Put the forms in order by date and time.
2. Search for the patient and confirm two identifiers from the form.
3. Start a visit in the past with the date and time from the form.
4. Enter vital signs, diagnoses, orders and notes in the order of time.
5. End the visit with the correct time.
6. Mark the form as entered, with your initials and the date.
7. Count the forms and the visits, and explain every difference.
::

::example Thirty-one forms, twenty-nine visits
After a power failure of six hours, the team at Sefa Health Centre has 31 paper forms. The clerk enters them the next morning and counts 29 new visits. Two forms are missing in the system. One was stuck to another form. The other belonged to a patient with an old open visit, so the data went into a visit of last month. Both are corrected within an hour. Without the count, nobody would have known.
::

::exercise Judge the situation
A colleague sends a photo of an X-ray and the banner to a chat group of 40 clinicians and asks for advice. Is this acceptable? What would you suggest?
::answer
No. The banner shows the name and the date of birth, the photo is stored on many private phones, and the patient did not agree. Suggest another way: ask one specialist through the channel that the facility has approved, remove everything that identifies the person, share only the clinical question and the image that is needed, and note the advice in the chart. If the photo was already sent, ask the group to delete it and tell the person responsible for data protection.
::

::check
? Which date do you enter for a consultation that happened during the power failure yesterday?
* Yesterday, with the time on the paper form
- Today, because you type it today
- No date
> The record must show when the care happened.

? A neighbour is in the hospital, and you want to know how he is. May you open his chart?
* No, if you are not part of his care team
- Yes, if you do not tell anybody
- Yes, because you have a password
> Access is allowed for work, not for curiosity.
::

::summary
- Open only the records that you need for your work.
- A downtime plan on paper keeps the facility working.
- Enter paper forms with the original date and time, and compare the numbers.
- Read the banner, the number and the warning.
::

::read who-dh, digital-principles, openmrs-wiki

@quiz
? A ward nurse finds an admission request. What must she do before she assigns a bed?
* Compare the identity of the patient with the request
- Print the request twice
- Ask the pharmacy for permission
- End all other visits
> The admission is a new chance for a wrong-patient error.

? Which actions break confidentiality?
* Opening the chart of a famous patient out of interest
* Sending a photo of the screen to a chat group
* Leaving the chart open on an unattended computer
- Signing out at the end of the shift
- Discussing the plan with the clinician in charge
> The first three give access to people who are not part of the care.

? During downtime the allergy list cannot be seen, so you must ask the patient again.
= true
> Paper forms should have a field for allergies.

? After a failure, 18 paper forms were completed and 17 visits were entered. What do you do?
* Find the missing form today
- Accept it, because one form is not important
- Enter one visit twice
- Wait for the monthly report
> Comparing the numbers is the control that finds lost data.

? How do you identify a patient on the ward before you give a medicine?
* Full name and date of birth or identifier, compared with the wristband or the patient's answer
- The bed number
- The colour of the blanket
- The name on the door
> Beds change. Identifiers do not.

? A newborn is admitted together with the mother. How many records are needed?
* Two, one for each person
- One, for the mother
- One, for the baby
- None until the discharge
> Each person has a separate record, linked by a relationship.

@exam
? A patient arrives with a card, but the search with the identifier shows a person of another age. What do you do?
* Stop, ask for name and date of birth, and find out whose card it is
- Continue, because the card is official
- Change the age in the record
- Register a new patient with the same identifier
> The card may belong to a relative. Data must not be written in the wrong record.

? Which sequence is correct for an outpatient visit?
* Find the patient, start the visit, vital signs, consultation, orders, end the visit
- Start the visit, find the patient, end the visit, orders
- Orders, vital signs, registration, consultation
- End the visit, start the visit, consultation, vital signs
> The visit starts after the identification and ends after the last service.

? You need to give amoxicillin 1 capsule three times a day for 5 days. What quantity do you enter?
# 15 | 15 capsules | fifteen
> 1 × 3 × 5 = 15.

? Which entries should be coded and not only written as free text?
* Diagnoses
* Allergies
* Medicines
- A description of the family situation
- A comment about the weather on the way to the clinic
> Coded entries can be used for warnings and reports.

? An order for the same medicine is still active from last month. The clinician wants a higher dose. What is correct?
* Modify the active order
- Add a new order and leave the old one
- Void the patient
- Write a note for the pharmacy only
> Modify stops the old order and starts the new one.

? A form does not show the questions about pregnancy for a female patient of 25. What do you check first?
* The answers that control these questions, such as sex, age or an earlier question
- The printer
- The password
- The stock of the pharmacy
> Skip rules depend on earlier answers.

? The user who is signed in is responsible for what is written in the record.
= true
> This is why accounts must never be shared.

? A result shows haemoglobin 65. The normal unit in your facility is g/dL. What do you think?
* The value is probably in g/L, so check the unit before you act
- The patient has too much haemoglobin
- The value is normal
- The patient is a newborn
> 65 g/L equals 6.5 g/dL. Always read the unit.

? Which list helps you to find patients whose results arrived after they went home?
* A follow-up patient list
- The list of users
- The list of concepts
- The list of locations
> A list with a clear purpose closes the loop between result and action.

? Match the person with the main task in O3.
Registration clerk == Finds or registers the patient
Triage nurse == Records vital signs and priority
Laboratory technician == Picks up the order and enters the result
Pharmacist == Records what was dispensed
> Each role adds one part to the same record.

? A patient died at home, and the family informs the clinic. What is the correct way?
* Follow the procedure for confirmation, then mark the patient as deceased with date and cause if known
- Delete the record
- End the visit and do nothing else
- Change the name in the record
> The record stays. The status changes after the confirmation.

? What does "voided" mean in OpenMRS?
* The entry is hidden, but the system keeps it with the user and the reason
- The entry was printed
- The entry was sent to another facility
- The entry is waiting for approval
> Voiding makes corrections traceable.

@assignment A complete outpatient visit | 100 | 4
Document one complete outpatient visit in an OpenMRS 3 training system. If you have no access to a training system, use the simulators of this course and write the record on paper in the same structure. Use this training patient: Halima Yusuf, about 34 years old, date of birth not known, from Duma village, phone 0700 111 222, allergic to penicillin (skin rash), fever for two days, temperature 38.8 °C, blood pressure 118/74 mmHg, weight 61.5 kg, positive malaria rapid test.

Hand in one document with (1) the searches that you did before the registration, (2) the registration data, (3) the vital signs with units, (4) the allergy and the diagnosis, (5) the laboratory order with reason and result, (6) the medication order with dose, frequency, duration and quantity according to the guideline of your country, (7) a visit note in SOAP format, (8) the appointment, and (9) one paragraph about the risks that you noticed and how you avoided them. Do not use data of a real patient.

@rubric
- Identification | 20 | At least three searches are described, two identifiers are confirmed, and the estimated age is recorded as an estimate
- Clinical data | 20 | Vital signs have units, the allergy has a reaction and a severity, and the diagnosis is coded
- Orders | 25 | Laboratory and medication orders are complete, the quantity is calculated correctly, and no penicillin is used
- Visit note | 20 | The note follows SOAP and the plan can be carried out by another person
- Safety and privacy | 15 | Risks are named with a real preventive action, and no real patient data is used

@checklist Ready to work with real patients in OpenMRS 3
- I have a personal account and I never share the password
- I can choose and change my location
- I search in at least three ways before I register a patient
- I confirm two identifiers with open questions
- I can start and end a visit and I check active visits at the end of the day
- I record allergies with reaction and severity, and I record "no known allergies"
- I calculate the quantity of every prescription before I sign
- I label samples at the bedside
- I know our critical values and the person to call
- I know where the downtime forms are and when to use them
- I sign out when I leave the computer

@trainer
Plan two days for this course, or four half days. The first half day covers modules 1 and 2, and the second covers module 3. Use the third for orders and the fourth for the ward, downtime and the assignment. Work in pairs with one computer: one person speaks as the patient, the other enters the data, and then they change.

Prepare ten training patients with small traps, for example two women with the same name, a patient with an estimated age, a patient with an open visit from last week and a patient with a penicillin allergy. Never use a copy of real data. The public OpenMRS demonstration server is reset often and everybody can read it, so do not enter anything there that could identify a person.

Common difficulties: participants register before they search, forget to end the visit, and add a second order instead of modifying the first. Repeat these three points each day. For the assessment, observe each participant during one complete visit and use the checklist. A participant who opens the wrong patient chart and continues must repeat the practical part, even if the quiz result is good.

@glossary
- EMR: Electronic medical record, a system that stores the health information of the patients of a facility
- O3: Short name for OpenMRS 3, the current user interface and platform
- Visit: The time from the arrival of the patient to the departure
- Encounter: One contact or activity for a patient within a visit
- Observation: One stored fact, such as a weight or a test result
- Concept: An entry in the dictionary that gives a question or an answer its meaning
- Workspace: A panel in O3 for writing orders, notes and forms beside the chart
- Order basket: The place where medicines and tests are collected before they are signed
- Service queue: The list of patients who wait for one service
- Void: To hide an entry while the system keeps it with the user and the reason
- Merge: To join two records of the same person
- Triage: The first assessment that decides how urgent the care is
