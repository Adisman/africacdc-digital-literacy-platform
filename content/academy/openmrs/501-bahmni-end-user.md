@course bahmni-101
academy: openmrs
code: BAH 101
level: 1
levelname: Level 1 · End user
title: Bahmni for Hospital Teams
difficulty: Beginner
version: Bahmni Standard and Bahmni Lite 1.x (labels from the standard configuration, December 2026)
reviewed: December 2026
tags: Bahmni, hospital information system, registration, consultation, pharmacy, laboratory, radiology, inpatient, billing, stock
professions: nurse, midwife, clinical_officer, physician, pharmacist, lab_tech, data_officer, other
summary: Use the Bahmni apps for registration, appointments, consultation, medicines, laboratory, radiology, billing, stock and inpatient care.
description: This course trains the teams of a hospital that uses Bahmni. You learn how Bahmni combines an electronic medical record with laboratory, radiology and billing systems. You then follow the patient from the registration desk to the consultation, the laboratory, the cashier, the pharmacy and the ward. Each lesson explains the work of one role and what the next role needs from it.
audience: Registration clerks, nurses, clinicians, laboratory, radiology and pharmacy staff, cashiers, store keepers and ward staff in facilities that use Bahmni.
prereq: Digital literacy basics; No experience with an electronic medical record is needed; Access to a Bahmni training system is useful but not required
icon: 🏥

@intro
A hospital is more than consultations. A patient pays or is exempted, a sample travels to the laboratory, an X-ray is taken, a box of medicine leaves the store, and somebody sleeps in bed 14. Bahmni was made for hospitals and clinics that want to see all of this as one process.

In this course you work at Mandi District Hospital, an invented hospital with an outpatient department, a laboratory, an X-ray room, a pharmacy with a store, and two wards. You follow several training patients. At each station you learn the app that is used there, the entries that the next colleague depends on, and the mistakes that cost time or put a patient at risk. The screens at your hospital can differ, because Bahmni is configured for each site. The names of the apps and the logic of the work stay the same.

@outcomes
- Explain what Bahmni is and how it uses OpenMRS and other systems
- Sign in and choose the right app for a task
- Register patients, start visits and manage appointments
- Read the patient dashboard and work with patient lists
- Complete and save a consultation with observations, diagnosis, medicines, orders and disposition
- Follow a laboratory test and an X-ray from order to result
- Understand bills, payments and stock movements
- Admit, transfer and discharge patients with bed management
- Hand over information so that the next station can work without asking

@competencies
- Chooses the correct app and location for each task
- Saves the consultation before leaving it and checks the result on the dashboard
- Writes orders that laboratory, radiology and pharmacy can carry out
- Records movements of patients, money and medicines at the moment they happen
- Protects patient information at shared workplaces

@module Bahmni and your workplace
You learn what is behind the name and how the home page leads you to your work.

@lesson What Bahmni is, and how it relates to OpenMRS | 30 | Introduction; OpenMRS Integration
obj:
- Name the systems that work together in Bahmni
- Explain the relationship between Bahmni and OpenMRS
- Describe the difference between Bahmni Standard and Bahmni Lite

### A hospital system made of open parts
Bahmni is an open-source hospital information system. It does not try to do everything with one program. It connects several proven open-source systems and gives the staff a common user interface.

| Part | System behind it | Used by |
|---|---|---|
| Medical record: registration, consultation, wards, orders | **OpenMRS** | Clerks, nurses, clinicians |
| Laboratory | **OpenELIS** (Standard) | Laboratory staff |
| Billing, purchase and stock | **Odoo** (Standard) | Cashiers, pharmacy, store |
| X-ray and other images | **dcm4chee**, an image archive | Radiology staff, clinicians |

**Bahmni Standard** contains all of these. **Bahmni Lite** is for smaller clinics. It has the medical record, appointments, a simple laboratory function and a simple billing program. Ask your ICT officer which one you use, because the screens for laboratory and billing are different.

### Bahmni and OpenMRS: not the same, but related
The medical record of Bahmni **is** an OpenMRS server. Patients, visits, observations and orders are stored in the OpenMRS database, with the same data model. But the user interface is different. Bahmni has its own apps for the hospital workflow. OpenMRS 3 has another user interface, which is taught in the course OMRS 101.

So a person who knows OpenMRS 3 understands the words in Bahmni at once: patient, visit, encounter, observation, concept. The screens and the steps have to be learned new. If your facility uses OpenMRS 3 and not Bahmni, take the other course.

### How the systems talk to each other
When a clinician saves a test order, the laboratory system hears about it after a short time. When a medicine is prescribed, the billing system can create a line for the quotation. This exchange runs in the background, usually within a minute. If the laboratory does not see an order after five minutes, do not write it a second time. Tell the ICT officer, because the exchange may have stopped.

::diagram layers | The parts of Bahmni Standard
What you see: Bahmni apps | Laboratory | Billing and stock
Systems: OpenMRS | OpenELIS | Odoo | dcm4chee
Connection: Exchange of patients, orders and results
Databases: One for each system
* Bahmni apps: Registration, Clinical, InPatient, Orders, Reports and others.
* Exchange of patients, orders and results: Works in the background and needs some seconds.
::

::steps Find out what your hospital uses
1. Ask whether you work with Bahmni Standard or Bahmni Lite.
2. Ask which app is used at your workplace and which system is behind it.
3. Write down the address and the person who gives you an account.
4. Ask how long an order normally needs to reach the laboratory.
5. Find the paper forms for a power failure.
::

::example The order that was written three times
A clinician orders a blood count. The laboratory calls: "We have nothing". He orders again, and then a third time. Ten minutes later three orders appear, and the patient gives blood three times. The exchange between the systems had stopped for eight minutes. The rule at Mandi is now: wait five minutes, then call ICT, and never order twice.
::

::exercise Which system?
Say in which part of Bahmni each piece of information is stored first: (a) blood pressure, (b) result of a blood count in Bahmni Standard, (c) payment for an X-ray, (d) number of amoxicillin boxes in the store, (e) the X-ray image, (f) the diagnosis.
::answer
(a) OpenMRS, as an observation. (b) OpenELIS, and then it is sent to OpenMRS so that the clinician sees it. (c) Odoo. (d) Odoo. (e) dcm4chee, the image archive. (f) OpenMRS. The clinician sees almost all of this in one place, the patient dashboard, although it comes from several systems.
::

::check
? What is the relationship between Bahmni and OpenMRS?
* OpenMRS stores the medical record behind the Bahmni apps
- They are two names for the same user interface
- Bahmni is a laboratory device for OpenMRS
> Bahmni adds its own apps and connects laboratory, billing and images.

? The laboratory does not see your order after one minute. What do you do?
* Wait some minutes, then inform ICT, and do not order again
- Order again at once
- Register the patient again
> The systems exchange data in the background.
::

::summary
- Bahmni connects OpenMRS, a laboratory system, a billing system and an image archive.
- The medical record is OpenMRS, and the screens are Bahmni.
- Standard is for hospitals, and Lite is for smaller clinics.
- Orders travel between systems with a short delay.
::

::read bahmni-site, bahmni-wiki, openelis

@lesson Sign in, choose an app and follow the patient | 25 | Introduction; Outpatient
obj:
- Sign in with the right location
- Describe what each app on the home page is for
- Explain the path of an outpatient through the apps

### Sign in
You enter your user name and password and choose the **login location**, for example OPD-1, Registration Desk or General Ward. Some hospitals also use a one-time code. The location is stored with your entries, so choose the place where you really work.

### The home page
After the sign-in you see a page with tiles. Each tile is an **app**. You see only the apps for which you have permission.

| App | What it is for |
|---|---|
| Registration | Find and register patients, start visits |
| Appointment Scheduling | Plan and manage appointments |
| Clinical | Patient lists, dashboard, consultation |
| InPatient | Admission, beds, transfer, discharge |
| Radiology Upload, Patient Documents | Add images and scanned papers |
| Orders | Work with open orders, for example in radiology |
| Operation Theatre | Plan surgery |
| Programs | Enrol patients in programmes such as TB or HIV |
| Reports | Run the reports of the hospital |
| Admin, Implementer Interface | Only for trained administrators |

### The outpatient path
The order of the stations differs from hospital to hospital. A common one is: registration, payment of the consultation fee if there is one, vital signs, consultation, payment for tests and medicines, laboratory or X-ray, back to the consultation, pharmacy. Learn the order of your hospital, and learn who tells the patient where to go next. Many delays do not come from the computer but from patients who wait at the wrong door.

### Three rules
1. Always return to the home page before you leave the computer, and sign out.
2. If you see a tile that you do not need, tell the administrator. Fewer permissions are safer.
3. If a page behaves strangely, reload it. If data is missing after that, ask for help before you enter it again.

::diagram flow | A typical outpatient path
Registration > Vital signs: visit started
Vital signs > Consultation: patient in the list
Consultation > Cashier: orders and prescription
Cashier > Laboratory: paid or exempted
Laboratory > Consultation: result ready
Cashier > Pharmacy: paid or exempted
Pharmacy > Home: medicines and advice
* Cashier: Not every hospital asks for payment, and emergencies never wait for it.
* Consultation: The patient often comes back after the result.
::

::steps Your first day with Bahmni
1. Open the address in Chrome or Firefox.
2. Sign in and choose your login location.
3. Read the names of the tiles that you see.
4. Open your main app and find a training patient.
5. Go back to the home page with the home button.
6. Change your password if it was given to you by somebody else.
7. Sign out, and check that the next person sees the sign-in page.
::

::example The empty list
A new nurse opens the Clinical app and sees no patients, although twelve people are waiting. She calls ICT. The first question is: "Which location did you choose?". She had chosen General Ward, because it was the first in the list. With OPD-1 all twelve names appear. The location is not a formality.
::

::exercise Draw your path
Draw the path of an outpatient in your facility with all stations. Mark with a star each point where a patient does not know where to go next. Suggest one improvement that needs no computer.
::answer
A good drawing has six to nine stations. Typical stars are after the consultation (cashier or laboratory first?) and after the laboratory (wait here or go back?). Improvements without a computer: coloured lines on the floor, a sentence that every clinician says at the end ("Please go to the cashier, window 2, and then to the laboratory"), or a small card with the stations on which each station makes a mark.
::

::check
? You do not see the Clinical tile. What is the most likely reason?
* Your account does not have the permission for this app
- The hospital has no clinicians
- The patient list is empty
> The home page shows only the apps that you may use.

? Which information decides which patient lists you see?
* The login location
- The size of the screen
- The language of the browser
> Lists can be filtered by location.
::

::summary
- Each tile on the home page is an app for one kind of work.
- The login location is stored with your entries and filters the lists.
- Know the path of the patient and tell the patient the next station.
- Sign out when you leave.
::

::read bahmni-wiki, bahmni-site

@quiz
? Which systems belong to Bahmni Standard?
* OpenMRS
* OpenELIS
* Odoo
- Microsoft Word
- DHIS2
> dcm4chee for images also belongs to it.

? A clinic with one doctor and a small laboratory wants a light installation. Which version fits better?
* Bahmni Lite
- Bahmni Standard
- Both are the same
- None, Bahmni is only for large hospitals
> Lite has a simple laboratory and billing function.

? Data entered in the Clinical app is stored in the OpenMRS database.
= true
> Bahmni uses OpenMRS as its medical record.

? You enter vital signs on the ward, but your login location is Registration Desk. What is the effect?
* The entries carry the wrong location, and lists and reports are wrong
- There is no effect
- The entries are deleted
- The patient is discharged
> Change the location before you work.

? Match the task with the app.
Start a visit == Registration
Write a diagnosis == Clinical
Assign a bed == InPatient
Plan surgery == Operation Theatre
> Each app belongs to one part of the hospital work.

? An order has not arrived in the laboratory after ten minutes. What is the correct reaction?
* Inform ICT that the exchange between the systems may have stopped
- Write the order again
- Ask the patient to come back next week
- Restart your computer
> The exchange runs on the server and not on your computer.

@module Reception: registration and appointments
The first contact decides the quality of all later data.

@lesson Register a patient and start the visit | 35 | Patient Registration
obj:
- Search, register and update a patient in the Registration app
- Record age, address and relationships correctly
- Start and close a visit

### Search first
The Registration app opens with a search. You can search by the **identifier**, by **name**, and in many hospitals by phone number or village. If the patient has a card with a barcode, scan it. Search with at least two methods before you choose the button for a new patient. A second record splits the history of a person.

### Page 1: who is the patient?
- **First, middle and last name** as on the document.
- **Gender**.
- **Age or date of birth.** If you know only the age, enter years, months and days, and mark the date as **Estimated**. For babies the days matter.
- **Address.** Bahmni uses an address hierarchy. Start to type the village and choose the correct line. Bahmni fills in the levels above. Do not type an address that is not in the list. Ask the person who maintains the list to add it.
- **Additional information** such as phone number, next of kin or insurance, depending on the hospital.
- **Relationships**, for example the mother of a child.

### Page 2: visit details
After saving, start the visit. The button shows the type, for example **Start OPD visit**. Other types are IPD for inpatients and emergency. Then *Enter Visit Details* opens the second page, on which some hospitals record height, weight, the registration fee or the department.

Print the registration card if your hospital uses it. The card with the identifier saves minutes at the next visit.

### Close the visit
At the end, the visit is closed. Many hospitals close outpatient visits automatically at midnight. Inpatient visits are closed after the discharge. If the button **Close Visit** asks for confirmation, check that the patient has no open tests or medicines that wait in the pharmacy.

::diagram flow | Registration in Bahmni
Search by identifier > Open the patient: found
Search by identifier > Search by name and village: not found
Search by name and village > Open the patient: found
Search by name and village > New patient, page 1: not found
New patient, page 1 > Save: identifier is created
Save > Start visit: choose the type
Open the patient > Start visit: check phone and address
Start visit > Visit details, page 2: height, weight, fee
* Start visit: Without an active visit, the patient does not appear in the lists of the clinicians.
::

::steps Register a new patient in the Registration app
1. Open the Registration app and search by identifier, then by name and village.
2. If nothing fits, choose New Patient.
3. Enter the names, and let the patient check the spelling.
4. Enter the gender and the age, and mark an estimated date.
5. Type the village and choose the correct line of the address list.
6. Enter the phone number and read it back.
7. Save, then start the visit with the correct type.
8. Complete the visit details, print the card and tell the patient where to go next.
::

::sim e-reg

::example Four villages with the same name
A mother says that she lives in Kisima. The address list shows four villages with this name in different districts. The clerk chooses the first. Two weeks later the surveillance team searches for the contacts of a child with measles in the wrong district and loses three days. The clerk now asks one more question: "In which district is it?". Choosing from the list is not enough. The line must be the right one.
::

::exercise Plan the registration of twins
A mother comes with twins who are six days old. Both have no name yet. How do you register them so that nobody can mix them up?
::answer
Register two separate patients. Use the rule of your hospital for names, for example "Baby 1 of Amina Said" and "Baby 2 of Amina Said", or "Twin A" and "Twin B", in the order of birth. Enter the age as six days with the exact date of birth, and the correct gender for each. Add the mother as a relationship for both. Give each child an own card and an own wristband. When the names are known, change them in the registration data. The two identifiers stay the same.
::

::check
? A patient was registered but does not appear in the list of the clinician. What was probably forgotten?
* To start the visit
- To print the card
- To enter the phone number
> The lists show patients with an active visit.

? The village of the patient is not in the address list. What do you do?
* Choose the nearest correct level and ask the responsible person to add the village
- Type any village
- Leave without saving
> A structured address is needed for reports and for finding contacts.
::

::summary
- Search in two ways before you register.
- Mark estimated ages, and use days and months for babies.
- Choose the exact line in the address list.
- Start the visit, otherwise nobody sees the patient.
::

::read bahmni-wiki, openmrs-wiki

@lesson Appointments | 25 | Appointment Management
obj:
- Create, change and check in an appointment
- Read the calendar and list view
- Reduce missed appointments

### Services and slots
The Appointment Scheduling app works with **services**. A service is a clinic such as "Diabetes" or "Eye clinic". It has days, times, a duration and often a maximum number of patients. The administrator defines it. A **speciality** groups several services.

### Two views
- The **calendar** shows the day or the week for each provider. It is good for finding a free time.
- The **list** shows the appointments with their status. It is good for the reception.

### The status of an appointment

| Status | Meaning |
|---|---|
| Scheduled | Planned |
| Checked in | The patient has arrived |
| Completed | The contact took place |
| Missed | The patient did not come |
| Cancelled | It was cancelled in advance |

Change the status when it happens. The clinician sees who has arrived, and the report at the end of the month shows how many people did not come. *Missed* and *Cancelled* are different. For a missed appointment somebody has to act.

### Recurring appointments
Some patients come regularly, for example for dialysis or physiotherapy. Create a series with a pattern, such as every Tuesday for eight weeks. When you change one date, the system asks whether you mean only this one or all that follow. Read this question carefully.

### People who come without an appointment
A clinic with appointments also needs a rule for others. Many hospitals keep two or three free places in each session. If you book every place, urgent patients push everybody back.

::diagram flow | From booking to the visit
Agree on the date with the patient > Scheduled
Scheduled > Reminder: one day before
Reminder > Checked in: patient arrives
Reminder > Missed: patient does not come
Checked in > Completed: after the contact
Missed > Phone call: within two days
Phone call > Scheduled: new date
* Checked in: Start the visit in the Registration app if your hospital works this way.
::

::steps Book an appointment in Bahmni
1. Open Appointment Scheduling, and choose the button for a new appointment.
2. Search for the patient and confirm two identifiers.
3. Choose the service, and the provider if needed.
4. Choose the date and time, and look at the number of places that are taken.
5. Add a short note only if it helps on the day.
6. Save, and write the date on the card of the patient.
7. Check the phone number for the reminder.
::

::example The full Monday
Every Monday 60 people wait for the hypertension clinic, and on Thursday the room is empty. All appointments were given for "four weeks from today", and most patients had started on a Monday. The clerk now looks at the number of places before she offers a day. After two months, Monday has 34 and Thursday 29 patients. Nobody had to work more.
::

::exercise Change a series
A patient has physiotherapy every Tuesday and Friday for six weeks. In week three she travels on Friday, and from week four she can only come on Wednesdays instead of Tuesdays. What do you change?
::answer
Cancel only the Friday of week three, and offer another day in the same week if the therapist agrees. For the change from Tuesday to Wednesday, open the Tuesday appointment of week four, change the day, and choose that the change is valid for this and all following appointments. Check that the Wednesday has free places in weeks four to six. Write the new plan on the card of the patient, and read it aloud with her.
::

::check
? A patient calls in the morning and says that she is ill at home. Which status do you use?
* Cancelled, and offer a new date
- Missed
- Completed
> She informed you in advance, so the place can be used by another person.

? Why should some places stay free in each session?
* For urgent patients who come without an appointment
- So that the clinic can close earlier
- Because the system does not allow full days
> A full plan has no room for the unexpected.
::

::summary
- Appointments belong to services with days, times and limits.
- Change the status at the moment when it happens.
- For series, read the question about one or all dates.
- Spread the patients over the week and keep some places free.
::

::read bahmni-wiki, bahmni-site

@quiz
? The patient does not know the date of birth but is about 60. What do you enter?
* Age 60 years, marked as estimated
- 01/01 of any year without a mark
- Nothing
- The date of the visit
> The mark shows everybody that the date is not exact.

? Which visit type do you choose for a person who comes for a consultation and goes home the same day?
* OPD
- IPD
- Operation Theatre
- Laboratory
> OPD means outpatient department.

? What do you do before you create a new patient?
* Search by identifier
* Search by name and village
- Ask the patient to wait outside for an hour
- Delete older patients
> Duplicate records hide a part of the history.

? Match the status with the situation.
Checked in == The patient sits in the waiting room
Missed == The patient did not come and did not call
Cancelled == The patient called yesterday
Completed == The consultation is over
> Correct status values make the monthly report useful.

? Twins need two separate records.
= true
> Each person has an own record, identifier and wristband.

? The address list shows the village twice. How do you choose?
* Ask for the district and choose the matching line
- Take the first line
- Take the shorter line
- Type the name in capital letters
> The levels above the village make the difference.

@module Consultation and medicines
This is the clinical centre of Bahmni. You learn to read the dashboard, to write on the consultation pad and to prescribe.

@lesson Patient lists and the patient dashboard | 30 | Clinical Management
obj:
- Find patients in the lists of the Clinical app
- Read the dashboard in a useful order
- Recognise missing or old information

### The lists
The Clinical app opens with a page of patient lists. The tabs depend on your hospital. Usual ones are **Active** (patients with an active visit), **My Patients** (assigned to you), **To Admit**, **Admitted** and **All**. You can also search by name or identifier. A click on the patient opens the dashboard.

Compare the name, the age and the identifier with the person in front of you. In a list, similar names stand directly below each other.

### The dashboard
The dashboard is a page for **reading**. It is made of boxes, called display controls. Usual ones are patient information, vital signs, diagnoses, treatments, laboratory results, radiology, disposition, visits and graphs. The hospital decides which boxes are shown and in which order. Some hospitals have several dashboards, for example a general one and one for diabetes.

Read in this order:

1. **Who?** Name, age, gender, allergies.
2. **What is known?** Diagnoses and conditions, last discharge.
3. **What is taken?** Active treatments and their end dates.
4. **What is new?** Vital signs of today, results since the last visit.
5. **What was planned?** Disposition and notes of the last visit.

Then you ask the first question. A patient notices if you already know the story.

### Is it complete?
A dashboard shows only what somebody entered. An empty box for allergies is not a statement. A treatment without an end date may have ended long ago. A result can wait in the laboratory for its approval. If something does not fit, ask the patient and correct it.

### A visit in detail
A click on a date in the list of visits opens the visit page. There you see everything that happened during this visit, day by day. For inpatients this page is very useful, because it shows medicines and observations in a time order.

::diagram flow | How to read the dashboard in one minute
Who > Known problems: allergies checked
Known problems > Current treatment
Current treatment > New today: vital signs, results
New today > Last plan: disposition, notes
Last plan > First question to the patient
* Who: Name, age, identifier and allergies.
* First question to the patient: "Last time we changed your tablets. How did you feel after that?"
::

::steps Prepare a consultation with the dashboard
1. Open the Clinical app and find the patient in the active list.
2. Confirm two identifiers with the person.
3. Read allergies, diagnoses and active treatments.
4. Look at the vital signs of today and compare them with the last visit.
5. Open new results and check date and unit.
6. Read the plan of the last visit.
7. Choose the button for the consultation when you are ready to write.
::

::example The plan that nobody read
A patient with diabetes comes for the third time. In the last visit the clinician wrote: "HbA1c 10.2, start second medicine if above 9 at next visit". The new colleague does not read the disposition and repeats the same prescription. Three months are lost. At Mandi the team now starts each consultation of a chronic patient with the sentence: "The plan was …".
::

::exercise What is missing?
A dashboard shows: Moses, 52, diagnosis hypertension, treatment amlodipine ended six weeks ago, blood pressure today 171/102, allergies empty, no result this year, disposition of the last visit "follow-up in 4 weeks", last visit 11 weeks ago. What do you ask and do?
::answer
Ask whether he has an allergy, and record the answer. Ask why he came later than planned and whether he has tablets at home. The treatment ended six weeks ago, so the high value may mean "no treatment" and not "treatment does not work". Do not add a second medicine before this is clear. Repeat the blood pressure after a rest. Check whether the yearly tests of your guideline, for example creatinine, are due. Write a clear plan with a date, and find a way to remind him.
::

::check
? What is the purpose of the patient dashboard?
* To read the history and the present state of the patient
- To write the prescription
- To print money receipts
> Writing happens on the consultation pad.

? An active list shows two patients with almost the same name. How do you choose?
* Compare age and identifier with the person
- Take the one that is higher in the list
- Open both and write in both
> Names in a list are easily confused.
::

::summary
- Lists show patients by status, and the dashboard shows one patient.
- Read who, known, taken, new and planned before you ask.
- Empty boxes mean "not entered", not "nothing".
- The visit page shows everything of one visit.
::

::read bahmni-wiki, who-dh

@lesson The consultation: observations, forms, diagnosis and disposition | 45 | Consultation Workflows; Clinical Forms; Outpatient
obj:
- Work with the tabs of the consultation pad
- Record coded diagnoses with order and certainty
- Save the consultation and check the result

### One pad with several tabs
The button **Consultation** opens the pad. Its tabs depend on the hospital. The standard configuration has Observations, Diagnosis, Medications, Orders, Disposition, Bacteriology and Consultation notes.

All tabs belong together. You can move between them, and nothing is lost. But **nothing is stored until you choose Save**. If you leave the pad without saving, Bahmni asks what to do with the changes. The option *Don't Save* deletes everything that you entered. Save also during a long consultation, for example before you send the patient to the laboratory.

### Observations and forms
In the tab Observations you choose a form, for example "Vitals", "History and Examination" or a form of a programme. A form has fields for numbers, dates, choices and text. Fields can depend on each other. If a value is outside the normal range, Bahmni marks it. You can open several forms in one consultation. Forms that you use often can be shown automatically.

### Diagnosis
Search for the diagnosis and choose the entry from the list. Then set:

- **Order**: Primary or secondary. The primary diagnosis is the main reason for the care.
- **Certainty**: Confirmed or presumed.
- **Status**, if it applies: for example inactive or ruled out.

If you do not find an entry, search with another word. Free text is possible in many hospitals, but it is not counted in reports.

### Disposition
The disposition says where the patient goes next: home, admission, referral, or another choice of your hospital. **Admit Patient** puts the person into the list *To Admit* of the ward. If you forget it, the ward does not know that the patient is coming.

### Consultation notes
Write what the coded fields cannot say, in two to five sentences. The best notes contain the reasoning and the plan.

::diagram tree | The consultation pad
Consultation pad
  Observations
    Vitals
    History and examination
  Diagnosis
    Primary, confirmed
  Medications
  Orders
    Laboratory
    Radiology
  Disposition
  Notes
  Save
* Save: Stores all tabs together. Without it, nothing is kept.
* Disposition: Tells the ward or the front desk what happens next.
::

::video v-b-consult

::steps Complete a consultation
1. Choose Consultation on the dashboard.
2. Open the form that fits, and record the observations.
3. Search for the diagnosis, and set order and certainty.
4. Write orders and medicines if they are needed.
5. Choose the disposition and write a short note.
6. Choose Save and wait for the confirmation.
7. Look at the dashboard and check that everything appears.
8. Tell the patient the plan and the next station.
::

::lab bahmni-consultation-sim

::example Twenty minutes in one click
Dr. Naledi examines a patient with a complicated history and fills in three tabs. The phone rings, she goes back to the patient list, a window appears, and she clicks *Don't Save*, because she wants to be quick. Everything is gone. Since that day she saves twice: once before the patient goes to the laboratory, and once at the end. The second save adds to the same consultation.
::

::exercise Code the diagnosis
Set diagnosis, order and certainty: a woman of 28 comes with fever and a positive malaria test. She also has anaemia with a haemoglobin of 8.1 g/dL. The clinician thinks that she may have a urinary tract infection too, and orders a urine test.
::answer
Malaria: primary, confirmed, because the test is positive. Anaemia: secondary, confirmed, because of the haemoglobin value. Choose the entry with the correct degree if the list has one. Urinary tract infection: secondary, presumed. After the urine test, change it to confirmed, or mark it as ruled out. Do not leave a presumed diagnosis open forever, because the next clinician cannot know what happened.
::

::check
? When are the entries of the consultation pad stored?
* When you choose Save
- When you change the tab
- After ten minutes automatically
> All tabs are stored together.

? What happens if you forget the disposition "Admit Patient"?
* The ward does not see the patient in its list
- The patient is discharged automatically
- The diagnosis is deleted
> The list To Admit is filled by the disposition.
::

::summary
- The dashboard is for reading, and the pad is for writing.
- Save before you leave, and also in the middle of a long consultation.
- Diagnoses need order and certainty.
- The disposition connects you with the ward and the front desk.
::

::read bahmni-wiki, who-dh, icd11

@lesson Medicines: prescribe, refill, stop and dispense | 40 | Medication Management; Pharmacy
obj:
- Write a complete prescription in the Medications tab
- Refill, revise and stop a treatment
- Describe the work of the pharmacy with prescriptions and stock

### A new prescription
Open the tab **Medications**. Type the name of the medicine and choose the entry with the right strength and form. Then enter dose, units, **frequency**, **route**, start date, **duration** and the instruction, for example "after meals". Bahmni calculates the **total quantity**. Check it. It is wrong when the unit is wrong. Choose **Add**, and the medicine appears in the list of new prescriptions. It is stored when you save the consultation.

If a patient takes different amounts during the day, use the pattern morning, noon and evening, for example 1-0-1. For a medicine that is taken only when needed, use the mark **SOS** (as needed) and write the maximum per day in the instructions.

### Continue, change, stop
Below the new prescriptions you see the active and the past treatments.

- **Refill** copies the prescription for another period. Check dose and duration before you accept.
- **Revise** changes an active treatment, for example the dose.
- **Stop** ends it. Give the reason, for example "side effect: cough".

Do not write a new line for a medicine that is still active. The patient may take both.

### Order sets
For some conditions the hospital prepares an **order set**, a group of medicines with usual doses. This saves time, but each line must be checked for this patient: weight, allergy, pregnancy, kidneys.

### In the pharmacy
In Bahmni Standard, the prescription appears in Odoo as a quotation for the patient. The pharmacist checks the prescription clinically, looks at the stock, confirms the quantity, and the sale reduces the stock. If only a part is available, dispense this part and write what is missing. In Bahmni Lite the pharmacy works with the printed or displayed prescription and a simpler program.

The pharmacist is the last control before the medicine reaches the patient. A question to the prescriber is part of the work and not a criticism. Look for an allergy, a double medicine, an unusual dose, and a quantity that does not fit.

Give each medicine with four sentences: what it is for, how much and when, how long, and what to do in case of problems. Ask the patient to repeat it.

::diagram sequence | A prescription from the clinic to the patient
actors: Clinician | Bahmni | Pharmacy | Patient
Clinician > Bahmni: adds the medicine and saves
Bahmni > Pharmacy: prescription and quantity
Pharmacy > Pharmacy: checks allergy, dose, stock
Pharmacy > Clinician: asks if something is unclear
Pharmacy > Patient: gives and explains the medicine
Patient > Pharmacy: repeats the instructions
::

::steps Refill a treatment safely
1. Open the consultation and the tab Medications.
2. Look at the active treatments and their end dates.
3. Ask the patient how the medicine is really taken and which problems occur.
4. Choose Refill for each medicine that continues.
5. Check dose, duration and quantity, and change them if needed.
6. Stop what is no longer needed, with a reason.
7. Save, and check the list of active treatments on the dashboard.
::

::example 1-0-1 and twice daily
An older prescription says "metformin 500 mg 1-0-1", and a new one says "metformin 500 mg, twice a day". Both are active, because the clinician added a new line instead of a refill. The pharmacy prepares 120 tablets for 30 days. The pharmacist sees that both lines mean the same and calls. The patient would have taken 2,000 mg instead of 1,000 mg each day.
::

::exercise Check the prescription
A child of 11 kg, 18 months, gets: paracetamol syrup 120 mg/5 mL, 10 mL, four times daily, 5 days. The usual dose is 10 to 15 mg per kg for each dose. Is it correct? What do you do as the pharmacist?
::answer
10 mL contains 240 mg. For 11 kg the dose should be between 110 and 165 mg, that is about 5 to 7 mL. The prescription is almost twice the usual single dose, and the daily amount would be 960 mg, about 87 mg per kg, which is above the usual maximum of 60 to 75 mg per kg. Call the clinician and suggest 5 mL (120 mg) up to four times a day, for a short time and only when needed. Record the change in the system, and do not simply write a new label. Always use the guideline of your country and the information on the product.
::

::check
? A treatment is still active and the dose must be increased. What do you use?
* Revise
- A new line in addition
- Refill without a change
> Revise replaces the active treatment.

? The total quantity shows 300 tablets for 5 days. What is the most likely reason?
* The dose or the unit is wrong
- The patient is very tall
- The pharmacy is far away
> Check the calculation before you add the medicine.
::

::summary
- A prescription needs dose, unit, frequency, route, duration and a checked quantity.
- Refill, revise and stop keep one active line for each medicine.
- The pharmacist checks allergy, double medicines, dose and quantity.
- Patients repeat the instructions in their own words.
::

::read bahmni-wiki, who-dh

@quiz
? You leave the consultation pad and Bahmni asks about unsaved changes. What do you choose if you want to keep your work?
* Save
- Don't Save
- Close the browser
- Restart the computer
> Don't Save deletes everything that was entered since the last save.

? Which entries belong to a complete diagnosis in Bahmni?
* The coded name
* Order: primary or secondary
* Certainty: confirmed or presumed
- The price of the treatment
- The name of the cashier
> Order and certainty are needed for reports and for the next clinician.

? A box on the dashboard for allergies is empty. What does it mean?
* Nobody has entered anything
- The patient has no allergies
- The patient is allergic to everything
- The page is broken
> Ask the patient and record the answer.

? A medicine should be taken 1-0-1 for 14 days, one tablet each time. What is the total quantity?
# 28 | 28 tablets
> Two tablets per day for 14 days.

? A result has arrived after you saved the consultation. Where do you see it first?
* On the patient dashboard
- In the Registration app
- In the address list
- In the appointment calendar
> The dashboard collects results from the laboratory and radiology.

? Match the action with the situation.
Refill == The treatment continues unchanged
Revise == The dose changes
Stop == The medicine caused a side effect
Add == A new medicine starts
> Choose the action that keeps one active line for each medicine.

? A presumed diagnosis should be confirmed or ruled out when the result is available.
= true
> Otherwise the record stays uncertain, and reports count cases that never existed.

@module Laboratory, imaging, billing and stock
Many people work behind the consultation. This module shows how orders, images, money and medicines move.

@lesson Laboratory: from order to validated result | 35 | Laboratory
obj:
- Order tests with priority and notes
- Describe the steps in the laboratory system
- Read and communicate results

### The order
In the consultation, open the tab **Orders** and choose the tests or panels, for example "Full blood count". Mark an urgent test as urgent, and add a note that helps the laboratory: "fever 5 days, on antibiotics since Monday". Save the consultation. The order goes to the laboratory system.

### The steps in the laboratory
In Bahmni Standard the laboratory works with OpenELIS. The dashboard there shows how many samples are in each step.

1. **Sample collection.** The patient appears in the list. The technician confirms the identity, collects the sample and gives it an **accession number** with a label.
2. **Result entry.** The result is typed, or it comes from the machine.
3. **Validation.** A second qualified person checks the result: is it possible, does it fit the earlier values, was the control sample correct?
4. **Release.** After validation the result travels to the medical record. The clinician sees it on the dashboard.

In Bahmni Lite, there is a simpler laboratory function inside Bahmni. The orders appear in a list, and the result is entered or uploaded as a file. The four steps are the same idea, even if one person does all of them.

### When something is wrong with the sample
Reject it with a reason: not labelled, clotted, too little, wrong tube, too old. The clinician must see the rejection. Collect a new sample instead of guessing.

### Critical values
Agree on a list, such as haemoglobin below 5 g/dL, glucose below 2.5 mmol/L or a positive blood culture. The laboratory calls the ward or the clinician at once and writes the name and the time of the call. Do not wait until somebody opens the dashboard.

::diagram flow | The laboratory process
Order saved > Sample collected: label with accession number
Sample collected > Result entered: typed or from the machine
Sample collected > Rejected: with a reason
Rejected > Order saved: new sample
Result entered > Validated: second person
Validated > Dashboard of the patient: clinician reads
Validated > Phone call: critical value
* Validated: Before this step the clinician does not see the result.
::

::steps Process one sample correctly
1. Open the list of new orders and choose the patient.
2. Ask for name and date of birth, and compare with the order.
3. Collect the sample and label it beside the patient.
4. Record the collection, so that the time is stored.
5. Do the test with the control, and enter the value with the correct unit.
6. Let the second person validate it.
7. Call for critical values, and note the name and the time.
8. Check at the end of the day that no sample is left without a result.
::

::example The result that waited for a signature
A clinician waits for the potassium value of a dialysis patient and calls the laboratory twice. The value was entered at 09:10, but the person who validates is in a meeting until 11:30. The potassium is 6.9. Since then, there is always a second person who can validate, and a critical value is called before the validation, with the words "not validated yet".
::

::exercise Where is the time lost?
Average times at Mandi: order to sample 55 minutes, sample to result entry 40 minutes, entry to validation 95 minutes, validation to reading by the clinician 20 minutes. Where do you begin, and with which measure?
::answer
Begin with the validation, because 95 of 210 minutes are lost there and no work is done on the sample in this time. Name a second person who can validate, and fix times, for example every 30 minutes. The next step is the time from order to sample. Perhaps patients wait at the cashier first or do not know the way. Measure again after four weeks. A faster machine would only shorten the 40 minutes and is expensive.
::

::check
? When does the clinician normally see the result from OpenELIS on the dashboard?
* After the validation
- When the sample is collected
- When the order is written
> Validation releases the result.

? A tube arrives without a name. What do you do?
* Reject it with the reason and ask for a new sample
- Write the name of the patient who is next in the list
- Test it and decide later
> A guess can give a wrong result to a patient.
::

::summary
- Order with priority and a useful note.
- Collection, entry, validation and release are separate steps.
- Reject unusable samples with a reason.
- Call critical values and document the call.
::

::read openelis, bahmni-wiki

@lesson Radiology, images and patient documents | 25 | Radiology and Imaging
obj:
- Order an examination with a clinical question
- Explain how images reach the record
- Add documents without a risk for privacy

### The order
Choose the examination in the tab Orders, for example "Chest X-ray, front view". The most important field is the **clinical question**: "Cough 3 weeks, weight loss. TB?". Without a question the radiology team does not know what to look for. Write also what they must know for safety: pregnancy is possible, the patient cannot stand, an allergy to contrast.

### Two ways for the image
**With an image archive (PACS).** Digital machines produce images in the format **DICOM**. Bahmni Standard can use dcm4chee as an archive. The order is sent to the archive, the machine shows it in its worklist, the images are stored with the correct patient, and the clinician opens them from the dashboard with a viewer.

**With an upload.** If the hospital has film or a machine without a connection, a staff member takes a photo or a scan and adds it with the app **Radiology Upload**. The image belongs to the visit and to the type of examination.

### The report
An image without a report is only half of the work. The person who reads the image writes what is seen and what it means. A good report answers the question of the order in the last sentence: "No signs of active tuberculosis."

### Patient documents
The app **Patient Documents** stores scanned papers such as a referral letter, an old discharge summary or a consent form. Scan only what is needed. Check three things before you save: the right patient, the right visit, and readability. A letter in the wrong record is a breach of confidentiality and a clinical risk.

Never send images or documents through a private phone.

::diagram flow | Two ways to an image in the record
Order with a question > Worklist of the machine: digital machine
Worklist of the machine > Image archive: DICOM
Image archive > Dashboard: open with the viewer
Order with a question > Film or paper: no digital connection
Film or paper > Radiology Upload: photo or scan
Radiology Upload > Dashboard
Dashboard > Report: answer to the question
* Worklist of the machine: The name comes from the order, so nobody types it again.
* Radiology Upload: Check the patient and the visit before you save.
::

::steps Upload an X-ray photo correctly
1. Open Radiology Upload and find the patient with two identifiers.
2. Choose the active visit.
3. Check that the photo is sharp and shows the side mark.
4. Make sure that the name on the film is the name of the patient.
5. Choose the type of examination and add the file.
6. Save, and open the image once from the dashboard.
7. Delete the photo from the camera or the scanner folder.
::

::example Left or right?
A film of a hand is photographed from the back side and uploaded. The fracture seems to be in the right hand. The mark on the film cannot be read. The surgeon asks the patient and sees the swollen left hand. In the new instruction the photo must show the side mark, and the person who uploads the image compares it with the order.
::

::exercise Improve the order
"X-ray, urgent." Write a better order for this case: a man of 61, fell from a ladder two hours ago, pain in the right hip, cannot walk, takes medicine against blood clots.
::answer
"X-ray of the pelvis, front view, and right hip, side view. Urgent. Fall from about 2 metres two hours ago, pain in the right hip, cannot stand or walk. Fracture? Takes warfarin. Please examine lying down, and call the emergency room (phone 118) when the image is ready." The radiology team knows what to take, how to position the patient, how urgent it is and whom to call.
::

::check
? What makes a radiology order useful?
* A clear clinical question and safety information
- A long title
- The word "please"
> The question decides which images are taken and what the report answers.

? What is DICOM?
* The format in which medical images are exchanged and stored
- A medicine against pain
- The name of a hospital
> Digital machines and archives use it.
::

::summary
- Write a clinical question in every order.
- Digital images go to the archive, and films are uploaded.
- Check patient, visit and side before you save an image.
- Remove photos from cameras and scanner folders.
::

::read bahmni-wiki, bahmni-site

@lesson Billing, stock and the pharmacy store | 40 | Billing; Inventory; Pharmacy
obj:
- Explain the path from an order to a payment
- Record stock movements correctly
- Prevent stock-outs and expired medicines

### From care to the bill
In Bahmni Standard, orders and prescriptions are sent to Odoo. There a **quotation** is created for the patient. The cashier opens it, checks the lines, applies an exemption or insurance if there is one, confirms it, and registers the payment. The patient receives a receipt. In Bahmni Lite, a smaller billing program does a similar job.

Some rules protect patients and staff:

- **Emergencies are treated first.** The bill comes later.
- **Exemptions** follow a written rule, for example for children under five, and are not decided at the window.
- **Corrections** are made with a refund or a credit note. A paid bill is never deleted.
- **One cashier, one account, one drawer.** At the end of the shift the amount in the system and in the drawer are compared.

### Stock has only a few movements

| Movement | Example |
|---|---|
| Receipt | 40 boxes arrive from the central store |
| Transfer | 5 boxes go from the store to the dispensary |
| Sale or dispensing | 20 tablets for a patient |
| Adjustment | 3 broken bottles are removed, with a reason |
| Return | Unopened packs come back from the ward |

Record each movement when it happens, with the **batch number** and the **expiry date**. The system can then give out the batch that expires first. This rule is called **FEFO**: first expired, first out.

### Never without medicines
Calculate the **average monthly consumption** (AMC) from the last three to six months, without the months in which the medicine was missing. The **months of stock** are the present stock divided by the AMC. If the delivery needs two months, order when you have about three months left. Look at slow and fast medicines every week.

### Count
Once a month, count a part of the store and compare it with the system. Differences have reasons: an entry that was forgotten, a wrong unit such as box instead of tablet, damage or theft. Find the reason before you correct the number.

::diagram flow | Medicines and money
Central store > Hospital store: receipt with batch and expiry
Hospital store > Dispensary: transfer
Dispensary > Patient: dispensing
Prescription > Quotation: from the consultation
Quotation > Payment: or exemption
Payment > Dispensary: ready to dispense
Dispensary > Hospital store: return
* Payment: Emergencies do not wait for this step.
* Hospital store: The batch that expires first leaves first.
::

::steps Do a monthly stock check
1. Choose twenty medicines, always including the ten most important ones.
2. Stop the movements of these medicines for the time of the count.
3. Count the units, and compare them with the system.
4. Check the expiry dates, and move the earliest to the front.
5. Look for the reason of each difference.
6. Record an adjustment with the reason and a second signature.
7. Calculate the months of stock and order what is below your limit.
::

::example Boxes and tablets
The system shows 12,000 tablets of metformin, but the shelf holds only 1,200. A receipt of 12 boxes with 100 tablets was entered as 12 boxes with 1,000. For two months the hospital believed that it had enough and did not order. The mistake was found in the monthly count. A count in the first week, or a look at the unit in the receipt, would have saved the stock-out.
::

::exercise When do you order?
Stock of amoxicillin 250 mg: 9,000 tablets. Consumption in the last four months: 4,200, 3,900, 0 (stock-out), 4,500. A delivery takes 8 weeks. Do you order now?
::answer
Leave out the month with the stock-out. The average of the other three months is (4,200 + 3,900 + 4,500) / 3 = 4,200 tablets per month. The stock lasts 9,000 / 4,200 = 2.1 months. The delivery takes about two months, so the last tablet would be used on the day of the delivery, without any reserve. You should have ordered already. Order now, inform the prescribers, and prepare an alternative.
::

::check
? A paid bill contains an error. What do you do?
* Make a refund or a credit note with the reason
- Delete the bill
- Change the amount with a pen
> The history of money must stay complete.

? What does FEFO mean?
* The batch that expires first is given out first
- The newest batch is given out first
- The cheapest medicine is given out first
> This prevents expired medicines in the store.
::

::summary
- Orders become quotations, and quotations become bills with payment or exemption.
- Emergencies are treated before payment.
- Record each stock movement with unit, batch and expiry date.
- Calculate months of stock without the months of stock-out.
::

::read bahmni-wiki, bahmni-site, openlmis

@quiz
? Put the laboratory steps into words that match.
Collection == The sample gets a label with an accession number
Entry == The value is typed or read from the machine
Validation == A second person checks the value
Release == The clinician can see the result
> Each step has a time, so you can find where patients wait.

? A clinician writes "chest X-ray". What is missing?
* The clinical question
- The colour of the image
- The name of the machine
- The price
> The report should answer a question.

? The average monthly consumption is 600 tablets, and the stock is 1,500. How many months of stock are left?
# 2.5 | 2,5 | 2.5 months
> 1,500 / 600 = 2.5.

? A patient in shock arrives in the emergency room without money. What comes first?
* Treatment
- Payment
- Registration of the insurance
- A quotation
> The bill can be written later.

? Which reasons for rejecting a sample are correct?
* No label
* Clotted blood for a blood count
- The patient is not friendly
- The sample arrived early
> A rejection needs a clear reason and a new sample.

? A scanned letter was saved in the record of another patient. This is only a small clerical error.
= false
> It breaks confidentiality and can lead to wrong treatment. Report it and have it corrected at once.

? Which information must be recorded when a medicine enters the store?
* Quantity with the unit
* Batch number
* Expiry date
- The weather on the day of delivery
- The name of the first patient
> Unit errors are the most frequent reason for wrong stock numbers.

@module Inpatient care
The last module follows the patient to the ward and to the operating theatre, and back home.

@lesson Admission, beds, ward work and discharge | 45 | Inpatient
obj:
- Admit, transfer and discharge a patient with bed management
- Record care on the ward so that each shift can continue
- Write a useful discharge summary

### The way to the bed
1. The clinician chooses the disposition **Admit Patient** and saves the consultation.
2. In the app **InPatient** the patient appears in the list *To Admit*.
3. The nurse opens the patient, chooses the ward and a free bed, and selects **Admit**. The visit becomes an inpatient visit.
4. The patient is now in the list *Admitted*, and the bed is shown as occupied.

The ward view shows the beds of a room, with colours for free and occupied. **Tags** can give more information, for example "isolation" or "cleaning needed".

### Transfer and discharge
Choose **Transfer** when a patient moves to another bed or ward, at the moment of the move. For the end of the stay, the clinician first chooses the disposition for the discharge and writes the summary, and the nurse then selects **Discharge** in the InPatient app. The bed becomes free. If the nurse forgets this step, the system believes that the hospital is full.

### Work on the ward
Vital signs, fluid balance, nursing notes and medicines are recorded for each patient. Newer versions have an inpatient dashboard with a **drug chart**. It shows for every medicine the planned times and whether the dose was given, by whom, or why not. A dose that was not given needs a reason, such as "vomiting" or "not in stock". An empty field is a question that nobody can answer later.

### Operating theatre
The app **Operation Theatre** shows the plan of the day: patient, procedure, surgeon, time and status. Before the operation the team uses the WHO Surgical Safety Checklist. The plan in the system does not replace this conversation.

### The discharge summary
The next health worker needs one page: reason for admission, main diagnosis, what was done, important results, medicines with doses and duration, what must be checked and when, and warning signs for the family. Write it on the day of discharge. A summary that is written two weeks later is often wrong or never written.

::diagram flow | An inpatient stay in Bahmni
Disposition Admit > List To Admit
List To Admit > Bed chosen: Admit
Bed chosen > Ward care: vital signs, drug chart, notes
Ward care > Transfer: other bed or ward
Transfer > Ward care
Ward care > Discharge summary: clinician
Discharge summary > Discharge: nurse frees the bed
Discharge > Follow-up: appointment
* Bed chosen: The bed in the system is the bed in the room.
* Discharge: Two steps, clinician and nurse.
::

::steps Discharge a patient completely
1. The clinician checks results that are still open, and writes the summary.
2. The clinician chooses the disposition for the discharge and saves.
3. The pharmacy prepares the medicines for home.
4. The nurse explains medicines and warning signs, and the family repeats them.
5. The nurse books the follow-up appointment.
6. The nurse selects Discharge in the InPatient app, and the bed becomes free.
7. The bill is closed according to the rule of the hospital.
::

::example The hospital that was full on paper
On Thursday the system shows 58 of 60 beds occupied. The referral centre sends an ambulance to another hospital, 40 km away. In reality 17 beds are empty. The patients had gone home, but nobody had selected *Discharge*. The night nurse now compares the ward view with the beds every evening at 21:00. It takes four minutes.
::

::exercise Write a discharge summary
Child, 3 years, admitted with severe pneumonia, oxygen for two days, antibiotics by injection for three days and then by mouth, today day 5, no fever for 48 hours, eats well, weight 12.1 kg. Write the summary with at most 90 words.
::answer
Example: "3 years, 12.1 kg. Admitted with severe pneumonia. Oxygen for 2 days, antibiotic injections for 3 days, then by mouth. No fever for 48 hours, normal breathing, eats well. Discharged on day 5. Continue amoxicillin by mouth for 2 more days, dose according to weight on the label. Please check breathing and weight at the health centre in 3 days. Return at once if the child breathes fast, cannot drink, or has fever again. Vaccination card checked, measles 2 is due." The reader knows what happened and what to do.
::

::check
? Who frees the bed in the system?
* The nurse, with Discharge in the InPatient app
- The cashier
- It happens automatically when the patient walks out
> The clinician decides, and the nurse completes the step.

? A dose was not given because the patient vomited. What do you record?
* That it was not given, with the reason
- Nothing
- That it was given
> A wrong or empty entry misleads the next shift.
::

::summary
- Admission starts with the disposition and ends with a bed.
- Record transfers and discharges when they happen.
- The drug chart needs an entry for each planned dose.
- A discharge summary is written on the day of discharge.
::

::read bahmni-wiki, who-dh, openmrs-wiki

@quiz
? A patient was admitted by the clinician but is not in the list To Admit. What was probably forgotten?
* To save the consultation with the disposition Admit Patient
- To print the wristband
- To pay the bill
- To close the visit
> The list is filled by the saved disposition.

? When do you record a transfer to another bed?
* When the patient moves
- At the end of the month
- When the relatives ask
- Never, only wards count
> Medicines, results and food go to the place in the system.

? What belongs in a discharge summary?
* Main diagnosis and what was done
* Medicines with dose and duration
* What must be checked and when
- The password of the clinician
- The names of the other patients in the room
> The next health worker must be able to continue the care.

? The surgical plan in the system replaces the safety checklist of the team.
= false
> The checklist is a conversation before, during and after the operation.

? The ward view shows bed 12 as occupied, but it is empty. What do you check?
* Whether the last patient was discharged or transferred in the system
- Whether the bed is broken
- Whether the light is on
- Whether the patient list is sorted
> The system shows what was entered.

? Match the person with the step at discharge.
Clinician == Writes the summary and the disposition
Pharmacist == Prepares the medicines for home
Nurse == Explains, books the follow-up and frees the bed
Cashier == Closes the bill according to the rule
> Four people make one good discharge.

@exam
? What stores the medical record behind the Bahmni apps?
* OpenMRS
- Odoo
- The browser
- dcm4chee
> Odoo is for billing and stock, and dcm4chee is for images.

? You enter a prescription and choose Add. Is it stored now?
* No, only after the consultation is saved
- Yes, for ever
- Yes, for ten minutes
- Only if the printer works
> Save stores all tabs of the pad.

? Which two searches are the minimum before a new registration?
* Identifier
* Name together with village or phone number
- Favourite colour
- Name of the clinician
> A new record is created only if both find nothing.

? The clinician does not see a new patient in the active list. Which reasons are possible?
* The visit was not started
* The clinician uses another login location
- The patient has a long name
- The patient has no phone
> Check the visit first, and then the location.

? A patient takes 1 tablet morning and evening for 10 days. The system shows a total quantity of 10. What do you think?
* It is wrong, because 20 tablets are needed
- It is correct
- The patient must pay twice
- The medicine is an injection
> 2 × 10 = 20. Check the frequency.

? What should you do with a critical laboratory value?
* Call the responsible clinician and write the name and the time
- Wait for the next round
- Print it for the file
- Repeat the test every hour without telling anybody
> Critical values need action at once.

? The exchange between the medical record and the laboratory has stopped. Which effects do you see?
* New orders do not appear in the laboratory
* New results do not appear on the dashboard
- The registration form has other colours
- Beds become free
> Tell ICT, and do not repeat the orders.

? A child gets a temporary name after birth. Later the mother gives the name. What do you do?
* Change the name in the registration data and keep the identifier
- Register the child again
- Write the name in a note
- Wait until the child goes to school
> One person keeps one record.

? A shift ends and the cash drawer has less money than the system shows. What is the right way?
* Report the difference, look for the reason and document it
- Put own money into the drawer without telling anybody
- Delete a bill
- Change the numbers in the system
> A documented difference can be explained. A hidden one cannot.

? Match the list with the patients in it.
Active == Patients with an active visit
To Admit == Patients who wait for a bed
Admitted == Patients in a bed
All == Every patient who can be searched
> Lists follow the status of the visit and the disposition.

? A sample without a label can be tested if the technician remembers the patient.
= false
> Memory is not an identification. A new sample is needed.

? The hospital wants to know how many patients did not come to the diabetes clinic. Which entries must be correct?
* The status of the appointments
- The colour of the calendar
- The number of beds
- The batch numbers
> Missed and cancelled must be separated.

@assignment One patient through the whole hospital | 100 | 5
Work in a group of four to six people. Each person takes one role: registration clerk, nurse, clinician, laboratory technician, pharmacist or cashier, and ward nurse. Use this training patient: Esther Moyo, 26 years, from Sefa village, pregnant for 30 weeks, comes with fever and pain when passing urine, is very pale, and must be admitted for two days.

Do the complete path in a Bahmni training system. If you do not have one, use paper forms with the same fields. Hand in one document with: (1) the drawing of the path with the time at each station, (2) the registration data and the visit type, (3) the consultation with observations, coded diagnoses with order and certainty, orders with a clinical question, medicines that are allowed in pregnancy according to your guideline, and the disposition, (4) the laboratory steps with a critical haemoglobin of 5.8 g/dL and the documented phone call, (5) the admission with the bed, one transfer and the drug chart of one day, (6) the discharge summary, and (7) for each station one sentence about what the next colleague needed from you. Do not use data of a real patient.

@rubric
- Registration and path | 15 | Data is complete, the search is described, and the times show where the patient waits
- Consultation | 25 | Diagnoses are coded with order and certainty, orders have a question, and medicines are safe in pregnancy
- Laboratory | 20 | All four steps are shown, and the critical value is called and documented
- Inpatient care | 20 | Bed, transfer and drug chart are complete, with a reason for each dose that was not given
- Teamwork and handover | 20 | The discharge summary can be used by a health centre, and each station names what the next one needs

@checklist Ready to work with Bahmni
- I can sign in with the right location and find my app
- I search in two ways before I register a patient
- I start the visit and tell the patient the next station
- I read allergies, treatments and the last plan before I write
- I save the consultation before I leave it
- I record diagnoses with order and certainty
- I check the total quantity of each prescription
- I label samples beside the patient and call critical values
- I record stock movements with unit, batch and expiry date
- I update bed, transfer and discharge at the moment they happen
- I know what to do when the system is down

@trainer
Train by role and train together. The first half of each day belongs to the roles: clerks, clinicians, nurses, laboratory, pharmacy and cashiers work with their own app. In the second half the whole team plays a patient path from the gate to the ward. Problems at the connections between the stations appear only in this second part.

Before the course, find out whether the hospital uses Bahmni Standard or Lite and which apps are configured. Prepare the training system with the same wards, tests and medicines as the real one. Load at least 30 training patients, some with similar names, some with active visits, and some with treatments that end soon.

Watch for three typical difficulties. Clinicians leave the consultation pad without saving. Nurses record transfers at the end of the shift. The pharmacy confuses boxes and tablets. Repeat these points every day with a short story. For the assessment, use the group assignment and observe each person at the own station with the checklist. A participant who gives a medicine or a sample to the wrong patient repeats the practical part.

@glossary
- Bahmni: An open-source hospital information system that connects several systems
- App: A tile on the home page for one kind of work
- Login location: The place that you choose at sign-in and that is stored with your entries
- Dashboard: The page on which you read the history and the state of a patient
- Consultation pad: The page with tabs on which a consultation is written
- Disposition: The decision where the patient goes next
- Accession number: The number that identifies a sample in the laboratory
- Validation: The check of a result by a second qualified person
- DICOM: The format for medical images
- PACS: The archive that stores and shows medical images
- Quotation: The list of services and medicines before the bill is confirmed
- FEFO: First expired, first out
- AMC: Average monthly consumption of a medicine
- Drug chart: The plan of doses for an inpatient with a mark for each dose given
