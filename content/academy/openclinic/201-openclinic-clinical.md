@course ocga-201
academy: openclinic
code: OCG 201
level: 2
levelname: Level 2 · Clinical workflows
title: Clinical Workflows in OpenClinic GA
difficulty: Intermediate
version: OpenClinic GA 5 (menus and terms checked against the source code of release 5.213). Forms can differ between hospitals
reviewed: December 2026
tags: encounter, outpatient, inpatient, diagnosis, ICD-10, prescription, laboratory, pharmacy, nursing, discharge, referral, appointment
professions: nurse, midwife, clinical_officer, physician, pharmacist, lab_tech, data_officer, other
summary: Document outpatient and inpatient care in OpenClinic GA, from the encounter to the diagnosis, the laboratory, the medicines, the discharge and the follow-up.
description: This course follows real work in a hospital. You open encounters and manage queues, document a consultation, code diagnoses, prescribe safely, request and validate laboratory tests, deliver medicines from batches, admit and transfer patients, plan nursing care, write discharge summaries and referrals, and use appointments and clinical reports. Four simulators show the workflows of the outpatient department, the ward, the laboratory and the pharmacy with invented patients.
audience: Clinicians, nurses, midwives, laboratory and pharmacy staff, records officers and ward managers.
prereq: OCG 101 or practical experience with registration and navigation; Clinical decisions follow the national guidelines, not this course
icon: 🩺

@intro
At 08:10 the waiting room of Sefa District Hospital is full. Naledi, the nurse at the triage, sees 60 people. Behind the doors work two clinicians, a laboratory with one analyser, a pharmacy with 300 products and four wards. Every person who enters the hospital creates a chain of small steps. If one step is not written, the next person has to guess.

In this course you walk through this chain. You follow Halima Yusuf with abdominal pain and Samuel Banda with fever. You see how an encounter begins, how a diagnosis gets its code, why a result must be validated by a second person, and why the pharmacist looks at the expiry date first. The examples show how the work is documented. They do not tell you how to treat: doses, limits and referral rules come from your national guideline. All patients are invented.

@outcomes
- Update demographic data and patient history at the right moment
- Open, manage and close encounters for outpatients
- Document a consultation and vital signs in a structured way
- Code reasons for encounter and diagnoses with ICD-10 and ICPC-2
- Write complete and safe prescriptions
- Follow a laboratory request from the order to the validated result
- Receive, store and deliver medicines with batch and expiry date
- Admit, transfer and discharge inpatients, and plan nursing care
- Write referrals, plan follow-up and use clinical reports

@competencies
- Documents care at the time when it happens, in the right encounter
- Communicates between departments through the record and not through loose papers
- Recognises dangerous gaps such as open encounters, unread results and missing allergies
- Uses the data of the own department to improve care

@module Outpatient care
From the queue to the coded diagnosis.

@lesson Registration, demographics and patient history | 35 | Patient Registration; Demographics; Patient History
obj:
- Check and update the identity at every contact
- Record the history in the right place
- Use demographic data for care and statistics

### Every contact is a chance
A patient who was registered two years ago has a new telephone number, a new village or a new name after marriage. Ask three short questions at every registration: "Do you still live in …? Is this still your number? Whom may we call?" It takes 15 seconds. When a result is dangerous and nobody can reach the patient, these 15 seconds are worth a life.

### Why demographic data matters

| Data | Use in care | Use in statistics |
|---|---|---|
| Date of birth | Dose, normal values, screening | Age groups of the report |
| Gender | Normal values, pregnancy question | Sex groups of the report |
| Residence | Follow-up, outbreaks | Which area uses the hospital |
| Telephone, contact person | Results, appointments, emergencies | none |
| Insurance | Invoice, permission for services | Income and claims |

A wrong age is not a small error. A child of 10 kg who is registered as 30 years old gets no warning for the dose.

### The patient history
History is what happened before today: illnesses, operations, pregnancies, allergies, chronic medicines, vaccinations, diseases in the family, tobacco and alcohol. In OpenClinic GA the places depend on the configuration of your hospital: problem list and active diagnoses, chronic medication, vaccinations, and fields in the clinical forms. Agree in your hospital on **one** place for allergies and one for chronic diseases. If everybody uses another field, nobody finds them.

### Ask, do not copy
Many forms can load the last values. This saves time and is dangerous. A copied sentence from 2022 looks like an examination of today. Load what does not change, for example an operation in 2015, and ask again what can change.

::diagram flow | From the arrival to an up-to-date record
Arrival > Identity compared: two characteristics
Identity compared > Address and phone checked
Address and phone checked > Insurance checked
Insurance checked > Encounter opened
Encounter opened > History asked: allergies first
History asked > Written in the agreed place
* Address and phone checked: 15 seconds at every contact.
* Written in the agreed place: One place for allergies in the whole hospital.
::

::steps Update a known patient
1. Open the record and compare two characteristics.
2. Choose **Patient > Administration** and look at address, telephone and contact person.
3. Ask, correct and save.
4. Check the insurance: number, category and date of validity.
5. Open the **Medical summary**, and look at allergies and chronic diseases.
6. Ask about allergies again. Write "asked on" with today's date.
7. Ask about medicines that the patient takes now, also from the market or from relatives.
::

::example The potassium at 18:20
The laboratory finds a potassium of 6.9 in the blood of Samuel Banda. He went home at 16:00. The telephone number in the record belongs to a shop that closed in 2021. The nurse calls the health post of his village. By luck, the health worker is his neighbour. He returns at night by motorcycle. The next week the hospital puts a small sign on every registration desk: "Is this still your number?"
::

::exercise Where do you write it?
Decide for each statement where it belongs in your hospital, and what you ask in addition: (a) "I had my appendix removed ten years ago." (b) "My father has diabetes." (c) "I get a rash from this white tablet." (d) "I take something for my blood pressure since May."
::answer
(a) History of operations: year, hospital, complications. (b) Family history: which type, since when, other relatives. (c) Allergy, in the one agreed place: which medicine, which reaction, when, how severe. Try to find the name, for example with the empty package. (d) Chronic medication and problem list: name, dose, who prescribed it, whether it is taken every day. "Something" is not enough. Ask the family to bring the package.
::

::check
? What do you ask at every contact, even if the patient is well known?
* Whether address and telephone number are still correct
- The date of birth of all children
- Nothing
> Contact data changes most often.

? Why is copying old text dangerous?
* It looks like an examination of today
- It uses too much ink
- The system forbids it
> The next reader cannot see that nobody asked again.
::

::summary
- Compare and update the identity at every contact.
- Age, sex and residence are used for care and for statistics.
- Agree on one place for allergies and chronic diseases.
- Ask again what can change, and write the date.
::

::read ocga-project, ocga-code, icd11

@lesson Encounters, queues and the outpatient workflow | 40 | Encounters; Outpatient Workflows
obj:
- Open a visit with the correct data
- Use queues and triage to organise the day
- Close visits on the same day

### The encounter is the folder of the visit
Choose **Applications > ADT > New encounter** or the button in the record. The most important fields:

| Field | Meaning | Example |
|---|---|---|
| Type | Visit or Admission | Visit |
| Outset date | Begin with date and time | today, 08:25 |
| Origin | How the patient came | own initiative, referred by a health centre |
| Service | The department that cares for the patient | Outpatient clinic |
| Administrator | The responsible clinician | Dr Banda |
| Situation | Where the patient lives in relation to the area of the hospital | inside the zone, outside the district |
| Reasons for encounter | What the patient complains about, coded | fever |
| Final date and evolution | End and result | completed at the end |

One visit is one encounter, even if the patient sees the nurse, the clinician and the laboratory. If the clinician sends the patient to another specialist on the same day, follow the rule of your hospital: change of the service, or a second encounter.

### Queues
With **Applications > Queue management** the hospital can work with numbers. The patient gets a ticket, and a screen or a voice calls the number. The staff sees who waits, since when and for which service. A queue is fair only if urgent patients do not wait in it.

### Triage before the queue
In the first minutes, a trained person looks for signs of an emergency and measures vital signs. The level decides who is seen first. OpenClinic GA contains triage forms that a hospital can activate. The number of the ticket is never more important than the condition of the patient.

### The way of an outpatient
Registration → triage → waiting → consultation → laboratory or imaging → back to the clinician → pharmacy → cashier → home with a date for the follow-up. The order of cashier and care depends on the rules of the hospital. An emergency is treated before anybody asks for money.

### Close the visit
At the end, the encounter needs a final date and an evolution (outcome). Many hospitals close visits automatically at midnight. Ask your administrator. Open visits make the lists long and the statistics wrong.

::diagram flow | A morning in the outpatient department
Arrival > Triage: first look
Triage > Emergency room: danger sign
Triage > Queue with a ticket: stable
Queue with a ticket > Consultation
Consultation > Laboratory
Laboratory > Consultation: result
Consultation > Pharmacy: prescription
Pharmacy > Visit closed: final date and outcome
* Triage: Decides by condition, not by arrival.
* Visit closed: On the same day.
::

::video v-oc-opd

::steps Open and close a visit
1. Open the right patient, and check that no old visit is still open.
2. Choose **New encounter** and the type *Visit*.
3. Enter outset date and time, origin, service and administrator.
4. Add the reason for the encounter in the words of the patient, and code it.
5. Save, and look whether the patient appears in the list of the service.
6. After the consultation, enter the final date and the evolution.
7. At the end of the day, open the list of the service and look for open visits.
::

::lab ocga-outpatient

::example The queue that saved two hours
At Sefa everybody waited in front of the same door. The average waiting time was 3 hours 40 minutes. The team used the times of the encounters for one week and saw: 45% of the patients came only for a repeat prescription. They opened a second queue with a nurse and a pharmacist for these patients. The waiting time fell to 1 hour 30 minutes, without one additional doctor. The data had been in the system for a year.
::

::exercise Complete the encounter
Samuel Banda (46) was sent by the health centre of Duma with a letter: fever for three days, negative malaria test. He lives outside the district. He arrives at 09:10 and is seen by Dr Okoro in the outpatient clinic. Write the values for the fields. Which question do you still have to ask?
::answer
Type: Visit. Outset date: today, 09:10. Origin: referred by a health centre (Duma). Service: outpatient clinic. Administrator: Dr Okoro. Situation: outside the district. Reason for encounter: fever. Questions: Has he a danger sign, so that he must not wait? What was given at the health centre? Is there an open visit from before? After the visit, the health centre should get an answer (back-reference), so keep the letter with the record.
::

::check
? The patient sees the nurse, the clinician and the laboratory on one morning. How many visits are this normally?
* One
- Three
- Six
> One contact with the hospital is one encounter.

? Who is seen first?
* The patient with the most urgent condition
- The patient with the lowest number
- The patient who pays first
> Triage comes before the queue.
::

::summary
- The encounter connects everything that happens in one visit.
- Origin, service and responsible clinician are needed for care and statistics.
- Triage decides by condition, and the queue organises the rest.
- Close every visit on the same day.
::

::read ocga-project, ocga-code, who-dh

@lesson Consultation and vital signs | 40 | Consultations; Treatment Documentation
obj:
- Write a structured note that others can use
- Enter vital signs without unit errors
- Use the clinical forms of the hospital well

### The right form
In the medical summary you create a new document. OpenClinic GA has many clinical forms: a general clinical examination, paediatric, gynaecological, surgical and other specialised consultations, emergency forms, and forms for programmes. Your hospital activates the ones it needs and can design more. Do not use the most beautiful form. Use the one that was agreed for your department, otherwise the reports do not find your data.

### A note in four parts
Whatever the form looks like, a good consultation answers four questions:

1. **Subjective**: What does the patient tell me? Since when, how strong, what else?
2. **Objective**: What do I find? Vital signs, examination, results.
3. **Assessment**: What do I think? Diagnosis and other possibilities.
4. **Plan**: What do we do? Tests, treatment, advice, next contact.

Write short sentences. "Abdomen soft, pain in the right lower part, no guarding" helps the surgeon at night. "Abdomen o.k." does not.

### Vital signs
Temperature, pulse, breathing rate, blood pressure, oxygen saturation, weight and height. Three typical errors:

| Error | Example | Prevention |
|---|---|---|
| Decimal point | 385 instead of 38.5 °C | Look at the limits, read the number again |
| Unit | Weight in pounds, height in metres | Unit is written on the scale and on the form |
| Wrong patient | Values of the bed next door | Compare the name before you save |

In **Nursing > Vital signs graph** you see the course. A pulse of 110 alone says little. 80, 95, 110 in six hours says: look at this patient now.

### Write now, not later
Notes that are written in the evening are shorter, and some of them belong to the wrong person. If you cannot type during the conversation, write directly after it, before the next patient enters. Tell the patient what you are typing. It builds trust, and the patient corrects you.

### Correct openly
If you find an error, correct it and write why: "Weight corrected from 86 to 68, typing error." The system keeps the old version and shows who changed it. This is not a shame. It protects you.

::diagram layers | A consultation that others can use
Subjective: Complaint in the words of the patient | Since when | Allergies
Objective: Vital signs | Examination | Results
Assessment: Diagnosis | Other possibilities | How sure
Plan: Tests | Treatment | Advice | Next contact
* Assessment: Say how sure you are.
* Plan: Without a next contact the plan is not complete.
::

::steps Document a consultation
1. Read the patient bar and the last document.
2. Open the agreed form in the current encounter.
3. Write the complaint in the words of the patient, with the duration.
4. Enter the vital signs, and look at each number once more.
5. Write the findings, also important negative ones, for example "no stiff neck".
6. Write the assessment and the plan.
7. Read the document from the beginning, save it, and tell the patient the plan.
::

::example "As last time"
A patient with diabetes comes every month. In the record stands eleven times "as last time". In December she comes with a foot ulcer. Nobody can say when the feet were last examined. The clinic changes the form: three fields, "feet looked at: yes or no", "sensation", "wound". It takes 40 seconds. In the next three months seven early wounds are found.
::

::exercise Improve the note
The note says: "Pat. comes with pain. Fever. Exam normal. Paracetamol." Rewrite it for a 34-year-old woman with pain in the lower abdomen for two days. Invent the missing information in a realistic way.
::answer
"Pain in the lower right abdomen for two days, began around the navel. Vomited twice. No diarrhoea, no burning when passing urine. Last period three weeks ago. No known allergy (asked today). Temperature 38.1 °C, pulse 96, blood pressure 118/74, weight 61 kg. Abdomen: pain on pressure right lower part, light guarding, bowel sounds present. Pregnancy test: requested. Assessment: possible appendicitis; other possibilities: pregnancy outside the womb, urinary infection. Plan: blood count, urine, pregnancy test, surgeon to see today, nothing to eat, pain relief after the guideline. Next look at 14:00." The next clinician knows what was thought and what is open.
::

::check
? Which part of the note is missing in "Fever for two days, 38.6 °C, malaria test positive"?
* Assessment and plan
- The complaint
- The temperature
> What do you conclude, and what happens now?

? You see 385 °C in your own document. What do you do?
* Correct it, and write the reason
- Leave it, everybody understands
- Delete the record
> The history of the change stays visible.
::

::summary
- Use the form that was agreed for your department.
- Subjective, objective, assessment and plan make a note useful.
- Check decimal point, unit and person for every vital sign.
- Write during or directly after the contact, and correct openly.
::

::read ocga-code, ocga-project, who-dh

@lesson Diagnoses and reasons for encounter | 40 | Diagnoses
obj:
- Distinguish a complaint from a diagnosis
- Find a suitable ICD-10 or ICPC-2 code
- Record certainty and new cases correctly

### Two questions, two codes
**Reason for encounter**: Why does the patient come? "Fever", "cough", "wound". It is known at the beginning and is recorded in the encounter.

**Diagnosis**: What is the problem, in the opinion of the clinician? "Pneumonia", "malaria". It is known after the examination, sometimes only days later.

A report of complaints tells the management which services are needed. A report of diagnoses tells which diseases exist.

### Two classifications

| | ICD-10 | ICPC-2 |
|---|---|---|
| Made for | Diseases in hospitals and statistics | Complaints and problems in primary care |
| Example | J18.9 Pneumonia, unspecified | A03 Fever, R81 Pneumonia |
| Size | Many thousand codes | About 700 codes |

OpenClinic GA supports both, and it contains a thesaurus that connects common words with the codes. You search with a word, for example `pneumo`, and choose from the list. ICD-11 is the newer version of the World Health Organization. Your ministry decides when it changes.

### Choose the right code
1. As exact as you can prove. A positive malaria test allows "malaria, confirmed". Without a test, use the code for the symptom or for the unconfirmed disease, after the national rule.
2. As specific as useful. "Diabetes" alone is weak. Type 2 without complications is better.
3. Never a more serious code for the insurance. This is fraud, and it stays in the record of the patient.
4. One main diagnosis for the encounter, and other diagnoses if they needed care.

### Certainty, gravity and new case
With a diagnosis, OpenClinic GA can record how certain you are, how severe the disease is, whether it was present on admission, and whether it is a **new case**. The last field is important: a patient with diabetes who comes every month is one new case in the first month and an old case afterwards. If everybody marks "new", one patient becomes twelve new diabetics per year.

### Change is normal
At the admission: "fever of unknown origin". After three days: "typhoid fever, confirmed". Correct the diagnosis at the discharge. The final diagnosis belongs into the discharge summary and into the statistics.

::diagram flow | From the complaint to the final diagnosis
Patient says fever > Reason for encounter: coded
Reason for encounter > First diagnosis: not certain
First diagnosis > Tests
Tests > Diagnosis confirmed: exact code
Tests > Another diagnosis: first idea was wrong
Diagnosis confirmed > Final diagnosis at the end
Another diagnosis > Final diagnosis at the end
* First diagnosis: Say how certain you are.
* Final diagnosis at the end: This one goes into the statistics.
::

::steps Record a diagnosis
1. Open the current encounter and the page for the diagnoses.
2. Type a part of the word, and wait for the list.
3. Read the complete text of the code, not only the first word.
4. Choose certainty and gravity after the rules of your hospital.
5. Decide whether it is a new case of this disease.
6. Mark the main diagnosis, and add others that needed care.
7. Save, and look at the medical summary: does it say what you mean?
8. At the end of the encounter, look at all diagnoses again.
::

::example 3,000 cases of "other"
In the yearly report of Sefa, the most frequent diagnosis is "R69 Unknown cause of illness". Clinicians had learned that this code is the fastest way to close a visit. The medical director does not write a letter. She sits down with four clinicians and makes a list of the 40 diagnoses that cover 85% of the visits, with the codes. The list is put into the quick list of the system. In the next quarter R69 falls from 31% to 4%. For the first time the hospital knows its diseases.
::

::exercise Choose
What do you record as the reason and as the diagnosis, and is it a new case? (a) A child with fever, malaria test positive. (b) A man with known high blood pressure comes for his monthly tablets. (c) A woman with cough for three weeks; the sputum result comes tomorrow.
::answer
(a) Reason: fever. Diagnosis: malaria, confirmed by test, new case. (b) Reason: repeat medication or control. Diagnosis: essential hypertension, not a new case. (c) Reason: cough. Diagnosis for today: cough, or suspected tuberculosis marked as not certain, after the national rule. Do not record "tuberculosis" as confirmed before the result. Tomorrow you complete it.
::

::check
? What is "fever" when a patient says it at the registration?
* A reason for encounter
- A final diagnosis
- An allergy
> The diagnosis comes after the examination.

? A patient with diabetes comes for the fifth time this year. Is it a new case?
* No
- Yes, each visit is a new case
- Only on Mondays
> She was a new case at the first diagnosis.
::

::summary
- The reason is the view of the patient, and the diagnosis is the view of the clinician.
- Search with a word, read the full text, and be as exact as you can prove.
- Mark new cases only once.
- Update the diagnosis at the end of the encounter.
::

::read icd11, ocga-code, ocga-project

@quiz
? Which information is asked at every contact because it changes often?
* Telephone number and address
- Blood group
- Date of birth
- Name of the mother
> Contact data must be correct on the day when a result is dangerous.

? A patient was referred by a health centre. Where do you record it?
* In the field Origin of the encounter
- In the name of the patient
- In the allergy
- Nowhere
> Later, the health centre can get an answer.

? Match the statement with the part of the note.
"Pain since yesterday" == Subjective
"Temperature 38.4 °C" == Objective
"Probably pneumonia" == Assessment
"Chest X-ray, control tomorrow" == Plan
> The next clinician finds each answer in its place.

? The malaria test is negative, and the fever continues. Which diagnosis can you record today?
* A code for fever, or another disease that you can support
- Malaria, confirmed
- Any code that the insurance pays
- No entry at all
> Record what you can prove, and mark uncertain diagnoses.

? Every monthly control of a chronic disease is a new case.
= false
> It is a new case only at the first diagnosis.

? Open visits of yesterday appear in the list of the outpatient clinic. What do you do?
* Check each one, and enter final date and evolution
- Ignore them
- Delete the patients
- Open new visits for all
> Open visits disturb the lists and the statistics.

@module Orders and medicines
Requests, results and medicines move between departments without loose papers.

@lesson Prescriptions and medication safety | 45 | Medication; Treatment Documentation
obj:
- Write a complete prescription
- Check allergy, interaction, dose and quantity
- Document changes and the end of a treatment

### The parts of a prescription
Open **Applications > Prescriptions > Drug prescription**. A complete prescription has:

| Part | Example |
|---|---|
| Product with strength and form | Paracetamol 500 mg, tablet |
| Dose | 2 tablets |
| How often | 3 times per day |
| Period | from 14 to 16 December (3 days) |
| Quantity | 18 tablets |
| Schema | 08:00, 14:00, 20:00 |
| Prescriber | your account |

The system compares the quantity with the schema: 2 × 3 × 3 = 18. If the numbers do not fit, it shows a message. Do not click it away. It is one of the cheapest safety checks in the hospital.

### Four checks before you save
1. **Right patient**: read the patient bar again.
2. **Allergy**: look at the agreed place, and ask.
3. **Interaction**: OpenClinic GA can warn about known interactions between medicines, if the products have the necessary codes. No message does not mean "safe". It means that nothing was found.
4. **Dose**: for children by weight, with the weight of today. For kidney disease and pregnancy after the guideline.

### Care prescriptions
Not everything is a medicine: "Blood pressure every 4 hours", "Change of position every 2 hours", "Dressing daily". Use **Care prescriptions**. The nurse sees them in the care plan, and each completed task gets a time and a name.

### Change and stop
If a treatment changes, stop the old prescription and write a new one. Two active prescriptions for the same medicine lead to a double dose. At the discharge, look at all active medicines: which continue at home, which end today? The page **Drug prescription history** shows what the patient received before.

### Chronic medication
Medicines that are taken for months belong into the list of chronic medication. Then everybody sees them, also the dentist and the surgeon.

::diagram flow | A prescription from the idea to the patient
Decision > Patient bar and allergy: checked
Patient bar and allergy > Product and dose
Product and dose > Quantity fits the schema?
Quantity fits the schema? > Product and dose: no
Quantity fits the schema? > Interaction warning?: yes
Interaction warning? > Product and dose: choose another
Interaction warning? > Saved: none or explained
Saved > Pharmacy and ward see it
* Quantity fits the schema?: Dose × times per day × days.
* Interaction warning?: No message does not mean safe.
::

::steps Write a safe prescription
1. Read the patient bar, and ask about allergies.
2. Look at the active medicines and at the weight of today.
3. Search the product, and check strength and form.
4. Enter dose, times per day, and begin and end.
5. Calculate the quantity by hand, and compare it with the system.
6. Read all messages before you save.
7. Explain to the patient: what, when, how long, and what to do with side effects.
8. Stop old prescriptions that are replaced.
::

::example Ten times too much
A child of 9 kg needs 90 mg of a medicine. The clinician chooses the tablet with 500 mg, because it is the first in the list, and writes "1". The quantity fits the schema, so the system is silent. The pharmacist asks: "One tablet of 500 for a baby?" She calls, and the prescription is corrected. The hospital changes the list: products for children stand at the top, with "syrup" in the name. And the pharmacist gets a thank you in the morning meeting. A system checks numbers. People check sense.
::

::exercise Find the errors
Prescription for Halima Yusuf (allergy: penicillin): "Amoxicillin 500 mg, 1 capsule, 3 times per day, 7 days, quantity 14. Paracetamol 500 mg, 2 tablets, when needed, quantity 100." What is wrong, and what do you write instead?
::answer
Amoxicillin is a penicillin, so it is dangerous for her. Choose an alternative after the guideline. The quantity would also be wrong: 1 × 3 × 7 = 21. For paracetamol, "when needed" has no limit. Write the largest number per day, for example "2 tablets, at most 4 times per day, for 3 days", quantity 24 at most, after the guideline. 100 tablets at home are a danger for the family. Document that you saw the allergy and why you chose the alternative.
::

::check
? 1 tablet, twice per day, for 10 days. Which quantity is correct?
* 20
- 10
- 12
> 1 × 2 × 10 = 20.

? The system shows no interaction warning. What does it mean?
* The system found nothing. You still check yourself
- The combination is certainly safe
- The patient has no allergy
> The warnings depend on the codes and the version of the list.
::

::summary
- A prescription has product, dose, frequency, period, quantity and schema.
- Check patient, allergy, interaction and dose before you save.
- Stop old prescriptions when you write new ones.
- Use care prescriptions for nursing tasks, and the chronic list for long treatments.
::

::read ocga-code, ocga-project, who-dh

@lesson The laboratory workflow | 45 | Laboratory
obj:
- Request tests with the necessary information
- Follow a sample from the collection to the validated result
- React to critical and missing results

### Request
The clinician creates a laboratory request in the current encounter and chooses the analyses or a profile, for example "blood count". A useful request contains the reason: "fever for 3 days, malaria test negative". The laboratory can then judge whether a result makes sense. Mark a request as urgent only if you will act on it within the next hour. If everything is urgent, nothing is.

### The way of a sample

| Step in OpenClinic GA | Who | What can go wrong |
|---|---|---|
| Lab requests without sample | Nurse, laboratory | Request forgotten |
| Collection and label | Nurse | **Wrong name on the tube** |
| Sample reception | Laboratory | Not enough blood, too old |
| Worklist | Technician | Wrong order of samples |
| Results entry, by hand or from the analyser | Technician | Decimal point, unit |
| Technical validation | Technician | Control not looked at |
| Validation by the biologist or the responsible person | Second person | No plausibility check |
| Result in the record | System | Nobody reads it |

The most dangerous step is the label. Write the label **at the bedside, after** the identification, and never prepare tubes for several patients at once.

### Two validations
The first validation says: the measurement was technically correct. The second says: the result makes sense for this patient. A haemoglobin of 4.1 in a woman who walks into the room should make you ask: is this the right tube? In small laboratories one person sometimes does both. Then let some minutes pass between them, and look at the old results.

### Critical results
Each hospital has a list of **alert values**, for example a very low glucose or a very high potassium. Such a result is not only written. It is **called**: "Potassium 6.9, Samuel Banda, born 1980, ward 2." The other person repeats it. Write into the record who was informed and when.

### Close the loop
A result that nobody reads is worse than no test. Use the lists: *orders without results* for the laboratory, *new results* for the ward. The person who orders a test is responsible for reading the result, or for handing this task over.

::diagram flow | One blood sample
Request with a reason > Sample taken: label at the bedside
Sample taken > Reception: enough and fresh?
Reception > Sample taken: rejected, new sample
Reception > Worklist and analysis
Worklist and analysis > Technical validation
Technical validation > Second validation: makes sense?
Second validation > Result in the record
Second validation > Call: critical value
* Sample taken: The label is written after the identification.
* Call: The other person repeats the value.
::

::video v-oc-lab

::steps Enter and validate a result
1. Choose the sample or the worklist, and compare name and number on the tube with the screen.
2. Look at the control measurement of the day.
3. Enter the result with the correct unit, or read it from the analyser.
4. Compare with the normal range for age and sex.
5. Compare with the last result of this patient.
6. Do the technical validation.
7. Let the responsible person do the second validation.
8. Call critical values, and write the name and the time of the call.
::

::lab ocga-laboratory

::example Bed 7 and bed 9
Two women lie in one room, both named Mariam. The nurse takes blood from both and writes the labels afterwards at her desk. The next day Mariam in bed 7 gets two units of blood that she does not need, because the haemoglobin of bed 9 is in her record. She has no reaction, by luck. Since then the nurses take the label printer, or a pen, to the bed. The rule is short: "No label, no needle. No needle without the name."
::

::exercise Does it make sense?
Judge these results before the second validation: (a) haemoglobin 14.2 g/dl, the week before 6.8, no transfusion. (b) glucose 1.9 mmol/l, the sample stood on the desk for five hours. (c) platelets 250 for a woman, unit missing.
::answer
(a) Such an increase in one week without a transfusion is not possible. Probably another person's tube, or the old value was wrong. New sample, and compare both identities. (b) Blood cells use the glucose while the sample stands. The value can be falsely low. But a real low glucose is dangerous: measure at the bedside at once and take a new sample. (c) Probably 250 × 10⁹/l, which is normal. But a number without a unit is not a result. Complete the unit in the setup of the analysis, not only in this case.
::

::check
? When is the label written?
* At the bedside, after the identification
- In the morning for all patients
- In the laboratory
> Prepared or late labels are the main reason for mix-ups.

? What is the purpose of the second validation?
* To check whether the result makes sense for this patient
- To make the result longer
- To print it in colour
> The first one checks the technique.
::

::summary
- A request needs a reason and an honest urgency.
- Label at the bedside, compare at every step, and use the lists for open requests.
- Two validations: technique and sense.
- Critical values are called, repeated and documented.
::

::read ocga-code, loinc, openelis

@lesson The pharmacy workflow | 45 | Pharmacy
obj:
- Receive products with batch and expiry date
- Deliver medicines on prescription from the right batch
- Use minimum, order and maximum levels to prevent stock-outs

### Three objects
OpenClinic GA separates:

- the **product**: paracetamol 500 mg tablet, with unit, price and codes. It exists once.
- the **stock**: a store room, for example the central store, the hospital pharmacy or the cupboard of ward 2.
- the **product in a stock**: how much of this product is in this place, with its levels and its **batches**.

A batch has a number, a quantity and an **expiry date**. If a producer recalls a batch, the hospital can find who received it. This works only if everybody chooses the real batch.

### Receive products
1. Compare the delivery note, the order and the boxes.
2. Choose **Receive products**, the stock and the product.
3. Enter quantity, batch number and expiry date from the **box**, not from the note.
4. Count in the unit of the system. 10 boxes with 100 tablets are 1,000 tablets, not 10.

### Deliver to a patient
Choose **Delivery on prescription**. The system shows the open prescription and the available batches. Take the batch that expires **first** (first expired, first out). Compare name, product, strength, quantity and batch. Explain the use to the patient, and confirm the delivery at this moment, not in the evening.

Other movements have their own reason: delivery to another stock, return, breakage, **elimination of expired drugs**. Never correct a difference by an invented delivery.

### Levels

| Level | Meaning | Example |
|---|---|---|
| Minimum level | Below it, there is a danger of a stock-out | 2 weeks |
| Order level | When it is reached, you order | 6 weeks |
| Maximum level | More would expire | 12 weeks |

Calculate from the real use: average use per week × weeks. A level that was set in 2019 is only a decoration.

### Count
Count some products every week, for example ten expensive or fast ones, and everything once or twice a year. Write each difference with a reason. A difference is information: about theft, about errors of the unit, or about deliveries that were not written at night.

::diagram flow | The life of a box
Delivery arrives > Received: batch and expiry from the box
Received > Central store
Central store > Hospital pharmacy: delivery to other stock
Hospital pharmacy > Patient: on prescription, first expired first out
Hospital pharmacy > Order: order level reached
Central store > Eliminated: expired, with a record
Order > Delivery arrives
* Received: The number on the box, not on the note.
* Patient: The batch is recorded, so a recall is possible.
::

::video v-oc-pharm

::steps Deliver a prescription
1. Identify the patient with two characteristics.
2. Open the active prescription, and read the allergy again.
3. Compare product, strength and form with the box in your hand.
4. Check: dose × times × days = quantity?
5. Choose the batch with the earliest expiry date that is still valid for the whole treatment.
6. Confirm the delivery in the system.
7. Explain: how much, when, how long. Let the patient repeat it.
8. Look at the level. If the order level is reached, write the order.
::

::lab ocga-pharmacy

::example 9,000 tablets on paper
The system shows 9,000 tablets of amoxicillin. In the cupboard are 90. A night of searching brings the answer: the last delivery of 100 boxes was entered as 10,000 tablets, but the boxes contain 10 tablets and not 100. The programme had planned with stock for four months. The real stock is enough for two days. The product now has the correct number of units per package, and the second person counts every reception with more than ten boxes.
::

::exercise Calculate the levels
The hospital uses 420 tablets of a medicine per week. A new delivery needs 4 weeks. The team wants 2 weeks as a safety stock and not more than 12 weeks in the store. Calculate minimum, order and maximum level. Today there are 2,300 tablets. What do you do?
::answer
Minimum: 2 × 420 = 840. Order level: safety plus delivery time, (2 + 4) × 420 = 2,520. Maximum: 12 × 420 = 5,040. Today 2,300 is below the order level, so order now. Quantity: up to the maximum, 5,040 − 2,300 = 2,740 tablets, rounded to full boxes. If you also expect a season with more patients, plan more. Compare the result with the real use of the last three months.
::

::check
? Two batches are in the cupboard: expiry in March and in November. Which one do you deliver?
* The one that expires in March, if it is valid for the whole treatment
- The one from November
- The one in front
> First expired, first out.

? 12 boxes with 100 tablets arrive. The unit in the system is tablet. What do you enter?
* 1,200
- 12
- 100
> Always count in the unit of the system.
::

::summary
- Product, stock and batch are three different things.
- Take batch number and expiry date from the box, and count in the right unit.
- Deliver on prescription, first expired first out, and confirm at once.
- Set the levels from the real use, and count regularly.
::

::read ocga-code, ocga-project, openlmis

@quiz
? Dose 2 tablets, 3 times per day, 5 days. Which quantity is correct?
# 30 | thirty
> 2 × 3 × 5 = 30.

? Which steps protect against a mix-up of samples?
* Identify the patient by asking for the name
* Write the label at the bedside
- Prepare all labels in the morning
- Trust the bed number
> Name first, then the needle, then the label at once.

? Match the pharmacy term with its meaning.
Batch == Products from one production with one expiry date
Order level == The quantity at which you order again
Minimum level == Below it, a stock-out is near
Delivery on prescription == Medicine goes to a patient with a valid order
> These terms appear on the screens of the pharmacy.

? A potassium of 6.9 is validated at 17:30. What happens next?
* The laboratory calls the ward, the value is repeated, and the call is documented
- It is printed the next morning
- It is sent by post
- Nothing, it is in the record
> Critical values cannot wait until somebody opens the record.

? A treatment changes from tablets to an injection. What do you do with the old prescription?
* Stop it
- Leave it active
- Print it
- Copy it
> Two active prescriptions can lead to a double dose.

? The system shows no warning, so the prescription is safe in every case.
= false
> The system finds only what is coded. The clinician and the pharmacist decide.

@module Inpatient care
The patient stays, and the team changes every eight hours.

@lesson Admission, beds and nursing care | 45 | Admissions; Inpatient Workflows; Nursing
obj:
- Admit a patient with a bed and a responsible clinician
- Document transfers at the right time
- Plan and record nursing care

### The admission
The encounter has the type **Admission**. The important fields are outset date and time, origin, service (the ward), **bed**, administrator, situation and category. The system shows which beds are free. If the list says "free" and a patient lies in the bed, somebody forgot a discharge or a transfer. Solve this first, before you put a second person into the same bed on the screen.

Write the time when the patient really arrives in the ward, not the time when you have time for the computer.

### Transfer
A patient moves from the emergency room to surgery, and later to the intensive care unit. Enter each change with the **transfer date**, the new service, the new bed and the new responsible person. The transfer is not a new admission. If you close the encounter and open another one, the hospital has two admissions, and the length of stay is wrong.

### The bed list
The bed list is used by everybody: the kitchen counts meals, the laboratory finds the ward, the relatives find the room, and the manager plans admissions. Make one check per day, best at midnight or at the change of the shift: list and reality must be equal.

### Nursing care
In **Nursing > Care plan** you see the prescriptions of medicines and care for the day. For each task you record what was done, when and by whom. In **Vital signs graph** you see the course.

A care plan answers: What does this patient need today? For Halima after an operation: pain, wound, first steps, drinking, breathing exercises. Write goals that can be checked: "walks to the bathroom with help until the evening".

### The handover
Three times a day a team tells the next team about each patient. Use the screen and not only the memory. A simple structure: situation, background, assessment, recommendation. "Halima, day 1 after appendectomy, temperature rises from 37.4 to 38.3, wound dry. I recommend a look by the surgeon before the night."

::diagram flow | Halima's stay in the hospital
Emergency room > Admission: ward and bed
Admission > Surgery ward, bed 7
Surgery ward, bed 7 > Transfer: intensive care, date and time
Transfer > Transfer back
Transfer back > Surgery ward, bed 7: same encounter
Surgery ward, bed 7 > Discharge: final date
* Transfer: The same encounter with a new service and bed.
* Discharge: Frees the bed for the next patient.
::

::video v-oc-ward

::steps Admit a patient to a ward
1. Check the identity, and look for open encounters.
2. Choose **New encounter** and the type *Admission*.
3. Enter the real time of arrival, the origin and the responsible clinician.
4. Choose the ward and a bed that is free in reality.
5. Record the reason for the encounter and the first diagnosis.
6. Give the patient an armband with name, date of birth and number.
7. Record vital signs, allergies and the risk of falls or pressure sores.
8. Open the care plan, and enter the first tasks.
::

::lab ocga-inpatient

::example The bed with three patients
At the night check, the system shows three patients in bed 12. Two of them went home last week. The third one lies there. The kitchen has prepared three dinners for a week, and the relatives of a fourth patient were told that the ward is full. The head nurse introduces a rule: the discharge is entered **before** the bed is cleaned. The cleaning team asks for it. Since then the list is right.
::

::exercise Which entry?
(a) Samuel comes from home to the emergency room at 22:10, and gets bed 3 in the medical ward at 23:40. (b) On day three he moves to a single room, because he coughs. (c) His wife is admitted too, to care for him. (d) At 05:30 he dies.
::answer
(a) One admission. The outset date after the rule of the hospital: 22:10 with the service emergency, then a transfer at 23:40 to the medical ward, bed 3. (b) Transfer with date, time and new bed. The same encounter. (c) She is not a patient. She is an accompanying person, and gets no admission, only a note. (d) Final date and time 05:30, evolution "died", the diagnosis that led to the death, and the documents that the law demands. Stop prescriptions and appointments, and inform the family in person.
::

::check
? A patient moves from surgery to intensive care. What do you enter?
* A transfer in the same encounter
- A discharge and a new admission
- Nothing
> It is still one stay.

? The list shows a free bed, but a patient lies in it. What do you do first?
* Find out which entry is missing, and correct it
- Put the next patient into the bed on the screen
- Change the number of the bed
> The list must show the reality before you use it.
::

::summary
- An admission needs time, ward, bed and responsible clinician.
- A transfer changes the place and not the encounter.
- Compare bed list and reality once a day.
- Care plans have tasks, times, names and goals that can be checked.
::

::read ocga-code, ocga-project, who-dh

@lesson Discharge and referrals | 40 | Discharge; Referrals
obj:
- Discharge a patient completely
- Write a discharge summary that others can use
- Refer and answer referrals

### A discharge is more than a date
Five things must be finished before a patient leaves:

1. The **clinical part**: final diagnosis, open results, plan.
2. The **medicines**: which continue, which stop, enough until the next contact.
3. The **information**: patient and family know the warning signs and the next date.
4. The **administration**: services complete, invoice, insurance.
5. The **system**: final date and time, evolution, bed free.

### The evolution
OpenClinic GA offers outcomes such as *Better*, *Recovered*, *Deterioration*, *Died*, *Reference* (sent to another institution), *Back-reference* (sent back to the institution that referred the patient), *Escaped* (left without a discharge) and *Other*. Choose honestly. If "escaped" is 12%, the reason is often money, and the management must know it.

### The discharge summary
Write it for a person who has never seen the patient, for example the nurse of the health centre:

- Why did the patient come? One sentence.
- What was found and done? Diagnosis, operation, important results.
- How is the patient today?
- Which medicines, for how long? Which ones were stopped, and why?
- What should happen next, when, and who does it?
- When must the patient come back at once?

One page is enough. A list of 40 normal laboratory values hides the one that matters.

### Referral
A referral letter contains the question: "Please confirm and treat a possible ectopic pregnancy", not only "please see". Add the vital signs, the time, what was given, and a telephone number. Call before you send an emergency. Record the evolution *Reference* and the destination.

### Answer
If a health centre sent you a patient, send an answer: diagnosis, treatment, what the health centre should do now. This is the back-reference. It costs three minutes. Health centres that get answers send better letters and fewer patients too late.

::diagram flow | A complete discharge
Clinician decides > Final diagnosis and open results
Final diagnosis and open results > Discharge summary
Discharge summary > Medicines and advice
Medicines and advice > Invoice complete
Invoice complete > Final date and outcome
Final date and outcome > Bed free
Discharge summary > Answer to the health centre
* Final diagnosis and open results: Who reads the result that comes tomorrow?
* Answer to the health centre: Three minutes that improve the next referral.
::

::steps Discharge a patient
1. Look at all open requests. Name a person who reads results that come later.
2. Enter or correct the final diagnosis.
3. Stop hospital medicines, and write the prescription for home.
4. Write the discharge summary, and give a copy to the patient.
5. Explain warning signs and the next date, and let the patient repeat them.
6. Check with the cashier that all services are recorded.
7. Enter final date, time and evolution at the moment when the patient leaves.
8. Look at the bed list: the bed must be free.
::

::example The result after the discharge
Halima leaves on Friday. On Monday the report of the pathologist arrives: the appendix contains a tumour. Nobody reads it, because the encounter is closed. In March she returns with pain. The hospital now has a rule: at the discharge, the clinician writes the open results into the summary, with a name and a date. Every Tuesday a secretary prints the list "results after discharge" and gives it to the head of the department.
::

::exercise Write the referral
Dr Banda sends a pregnant woman (28 years, week 34) with a blood pressure of 170/115 and a headache to the regional hospital. She got a medicine after the guideline at 10:20. Write the content of the letter in six to eight sentences. What else do you do?
::answer
"To the maternity department, regional hospital. Reason: severe high blood pressure with headache in week 34, suspected severe pre-eclampsia. Please continue stabilisation and decide about the delivery. Blood pressure 170/115 at 10:05 and 165/110 at 10:30, pulse 92, urine: protein positive. Treatment after the national guideline started at 10:20 (medicine, dose, way of giving). No known allergy, asked today. Two earlier births without problems. Baby: heart sounds 144 at 10:25. She travels with nurse Naledi, departure 10:45. Please call Dr Banda, 0555 0100, with the result." In addition: call the hospital before the departure, send a trained person and equipment, record the evolution *Reference* with destination and time, and ask for the answer the next day.
::

::check
? When do you enter the final date of a stay?
* When the patient really leaves
- On the last day of the month
- When the bill is printed next week
> Each later day is counted as a bed day.

? What must a referral letter contain besides the diagnosis?
* A clear question, the treatment that was given with the time, and a telephone number
- Only the signature
- The complete laboratory book
> The next team must be able to continue at once.
::

::summary
- A discharge has a clinical, a medical, an informative, an administrative and a system part.
- The summary is written for somebody who does not know the patient.
- A referral asks a question, and a back-reference gives an answer.
- Somebody with a name reads results that arrive after the discharge.
::

::read ocga-code, ocga-project, who-dh

@quiz
? A patient goes from the emergency room to the medical ward and later to surgery. How many admissions are this?
* One admission with transfers
- Three admissions
- Two admissions
- None
> The stay is one encounter.

? Which entries free a bed in the system?
* The final date with the discharge
* A transfer to another bed
- A new prescription
- A telephone call
> The bed list follows the encounter.

? 12% of the inpatients have the outcome "escaped". What should the management do?
* Find out why, for example costs or waiting for the bill
- Change the outcome to "better"
- Lock the doors
- Delete the encounters
> Honest data shows a problem that can be solved.

? Match the outcome with its meaning.
Reference == Sent to another institution
Back-reference == Sent back to the institution that referred the patient
Escaped == Left without a discharge
Recovered == Healthy again
> The outcome is used in the hospital report.

? A pathology report arrives three days after the discharge. Whose task is it?
* The person who was named in the discharge summary
- Nobody's
- The patient must ask
- The cashier's
> Name a person before the patient leaves.

? The nurse writes "wound care done" at the end of the shift for all patients together.
= false
> Each task is recorded for each patient at the time when it was done.

@module Continuity
Care does not end at the door.

@lesson Appointments, follow-up and clinical reporting | 40 | Appointments; Follow-up; Clinical Reporting
obj:
- Plan appointments that patients can keep
- Find and call patients who did not come
- Use clinical reports to improve the own work

### Planning
In **Applications > Planning** you see the calendar of a person or a service. A new appointment has a patient, a date and time, a duration, a service or clinician, and a reason. The system can refuse two appointments at the same moment. Ask the patient which day is possible. Market days, harvest and school decide more than our calendar.

Write the date on the card, and say it aloud. If your hospital has a connection for messages, a reminder can be sent. A message must not tell the diagnosis: "Your appointment at Sefa hospital is on Tuesday at 9" is enough.

### Follow-up lists
Some patients must not get lost: tuberculosis, HIV, diabetes, high blood pressure, pregnancy, malnourished children, cancer results. For these, the hospital needs a list: who should have come this week, and who did not? Use the list of appointments that were not kept, or a report of your hospital.

Then act: a call, a message to the health worker of the village, a home visit. Write the result into the record: "Called on 12 December, moved to the capital, treatment continues there." Without this sentence the next person calls again.

### Clinical reports for the own department
Data is not only for the ministry. Good questions of a ward:

| Question | Data | Possible action |
|---|---|---|
| How long do patients wait for a result? | Time of the request and of the validation | Second transport of samples |
| Which diagnoses return within 30 days? | Admissions of the same patient | Better discharge information |
| How many children had their weight recorded? | Vital signs in paediatrics | Scale next to the desk |
| Which medicines were not available? | Prescriptions without delivery | Order level |

Choose **one** question per quarter. Measure, change one thing, measure again. Show the result to the people who did the work.

### Be careful with comparisons
The ward with the highest mortality is often the ward with the sickest patients. A number begins a conversation. It is not a judgement.

::diagram cycle | One question per quarter
Ask one question
Measure
Look at the reasons together
Change one thing
Measure again
Tell the team
* Change one thing: With five changes at once, nobody knows what helped.
* Tell the team: The people who enter the data must see the result.
::

::steps Find patients who missed their appointment
1. Open the list of appointments of the last week for your clinic.
2. Mark the patients who did not come.
3. Sort by risk: who is in danger without the visit?
4. Call the first group today, and the others this week.
5. Ask for the reason without blame, and offer a new date.
6. Write the result of the call into the record.
7. Count the reasons at the end of the month, for example money, distance, wrong date.
8. Change one thing in the clinic that removes the most frequent reason.
::

::example The Thursday clinic
The diabetes clinic takes place on Thursday. 38% of the patients do not come. The nurses believe that the patients are careless. They call 40 people. 22 say: "Thursday is market day." The clinic moves to Wednesday. In the next quarter 14% are missing. One question, one change, and nobody had to be careful in a new way.
::

::exercise Plan a measurement
You want to know whether critical laboratory results reach the clinicians fast enough. Write the question, the definition, the data from the system, the target, and one possible change.
::answer
Question: How many minutes pass between the validation of a critical value and the information of the ward? Definition: critical values from the list of the hospital, only inpatients, in January. Data: time of the validation from the laboratory, time of the call from the record. If the call is not documented, count it as "not informed". Target: 90% within 30 minutes. Possible change: the laboratory gets one telephone number for each ward that is always answered, and the call is a field in the form. Measure again in March, and tell both teams the result.
::

::check
? A patient with tuberculosis treatment did not come. What do you do?
* Contact the patient on the same day, and write the result into the record
- Wait for the next month
- Close the record
> Missing doses are dangerous for the patient and for others.

? Which reminder message is correct?
* "Your appointment at Sefa hospital is on Tuesday at 9:00"
- "Your HIV control is on Tuesday"
- "You are late again!"
> Other people can read a telephone.
::

::summary
- Ask which day is possible, write the date and say it.
- Keep lists of patients who must not get lost, and act on them.
- Use one question per quarter to improve the own work.
- Numbers begin a conversation and are not a judgement.
::

::read ocga-code, ocga-project, who-rhis

@quiz
? Which appointment is easiest to keep?
* The one whose day the patient has chosen with you
- The one on the first free line of the calendar
- The one in twelve months without a card
- The one that was never said aloud
> Ask for market days, transport and work.

? A reminder by SMS should contain the diagnosis, so that the patient understands it.
= false
> Family members can read it. Date, time and place are enough.

? The time from the request to the result is 9 hours. Which data do you need to find the reason?
* The times of collection, reception, validation and reading
- Only the name of the technician
- The price of the test
- The number of beds
> The longest step shows where to begin.

? What makes a list of missed appointments useful?
* Somebody acts on it and writes the result into the record
- It is printed in colour
- It is long
- It is sent to the ministry
> A list without an action changes nothing.

? Match the question with the action.
Why do 38% not come? == Call and count the reasons
Do results reach us in time? == Compare the times of each step
Do all children have a weight? == Count vital signs in paediatrics
Which patients return within 30 days? == Look at repeated admissions
> Each question has its own data.

@exam
? Which field of the encounter shows that a health centre sent the patient?
* Origin
- Bed
- Final date
- Gender
> It is needed for the back-reference and for the statistics.

? A patient has a danger sign and the ticket number 58. What do you do?
* The patient is seen at once
- The patient waits for the number
- The patient registers again
- The patient gets number 59
> Triage is more important than the queue.

? Which entries are parts of a good consultation?
* Complaint with duration
* Findings and vital signs
* Assessment and plan
- "As last time"
- Only the prescription
> The next clinician must understand what you thought.

? A child is registered with 34 years because of a typing error. What can happen?
* Doses, normal values and the report are wrong
- Nothing
- The invoice becomes a picture
- The network stops
> Correct the date of birth at once.

? The clinician has no test result and writes "tuberculosis, confirmed". What is right instead?
* The symptom, or a suspected diagnosis marked as not certain
- The most expensive code
- No entry
- "Unknown cause of illness" for everybody
> Record what you can prove, and complete it later.

? Calculate the quantity: 1 tablet, 4 times per day, for 6 days.
# 24 | twenty-four
> 1 × 4 × 6 = 24.

? Which step in the laboratory finds a result that is technically correct but belongs to another person?
* The second validation, with a look at old results and the patient
- The cleaning of the analyser
- The printing
- The invoice
> A value that does not fit the patient needs a question.

? Match the time with the action.
At the bedside after identification == Write the label of the tube
When the patient really leaves == Enter the final date
When the order level is reached == Order the medicine
At the change of the shift == Compare the bed list with reality
> Correct timing makes data true.

? Two batches: A expires in 3 weeks, B in 14 months. The treatment lasts 6 weeks. Which batch do you deliver?
* B, because A would expire during the treatment
- A, always the first one
- Half and half without telling the patient
- None
> First expired, first out, but valid for the whole treatment.

? A transfer to another ward ends the encounter.
= false
> Service, bed and responsible person change. The encounter continues.

? Which information belongs into a discharge summary?
* The medicines for home and the ones that were stopped
* The open results, with the person who reads them
- The password of the clinician
- All normal values of the stay
> Write for a person who has never seen the patient.

? A report shows that ward A has a higher mortality than ward B. What is the right reaction?
* Compare how ill the patients were, and talk with the team
- Close ward A
- Publish the names of the nurses
- Change the numbers
> A number begins a conversation.

@assignment The complete way of one patient | 100 | 8
Document the hospital stay of one invented patient from the registration to the follow-up. Use a training system of your hospital, or work with the simulators and with paper forms. Do not use data of real people.

Your patient comes to the outpatient department, gets a laboratory test and a prescription, is admitted, is transferred once, and is discharged with a follow-up date or a referral. Hand in: (1) the data of the encounter with all fields and times, (2) a structured consultation with vital signs, (3) the reason for the encounter and the diagnoses with codes, certainty and new case, first and final, (4) two prescriptions with the calculation of the quantity and your four safety checks, (5) the laboratory request, the result with unit and normal range, both validations, and one critical value with a documented call, (6) the delivery of the medicine with batch and expiry date, (7) the transfer and one page of a care plan, (8) the discharge summary, and (9) the referral letter or the appointment. Finish with half a page: at which three points could this patient have been harmed by a documentation error, and how does the workflow prevent it?

@rubric
- Encounter and identity | 15 | Times, service, origin, transfer and outcome are complete and consistent
- Consultation and diagnosis | 25 | The note is structured, the codes fit the evidence, and the final diagnosis is updated
- Medication | 20 | Prescriptions and deliveries are complete, calculated and safe
- Laboratory | 20 | The way of the sample, the validations and the critical call are documented
- Discharge and reflection | 20 | The summary is useful for others, and the risks are recognised

@checklist At the end of each working day
- No visit of today is open without a reason
- Every visit has a diagnosis or a coded symptom
- Allergies were asked and written in the agreed place
- Old prescriptions were stopped when new ones were written
- Critical results were called and documented
- The list of requests without a sample is empty or explained
- Deliveries were confirmed at the moment when they happened
- The bed list is the same as the reality
- Discharge summaries of today are written
- Patients who missed an appointment were contacted

@trainer
Plan three to four days. Teach in mixed groups of clinicians, nurses, laboratory and pharmacy staff, because the errors happen between the professions. For the simulators, let each person first work in the own area, and then exchange: the clinician plays the technician, and the pharmacist plays the nurse.

Prepare paper cases: Halima with abdominal pain and Samuel with fever. Give each group the same case, with one hidden trap: two patients named Mariam, an old allergy on page three, a box with 10 tablets instead of 100. Let the groups find the trap in the workflow.

The best teaching moment is the handover. Stop the exercise in the middle, change the teams, and let the second team continue only with what is written. Then ask: "What did you have to guess?" Collect these gaps on the wall. They become the documentation rules of the hospital. Invite the head of the laboratory for the lesson on validation and the head of the pharmacy for the lesson on batches. Clinical questions are answered with the national guideline on the table and not from memory. For the assessment, observe one complete patient journey in the training system, and look at three things: identity, time and the last safety check.

@glossary
- Alert value: A result that needs action at once
- Back-reference: The answer and the return of a patient to the institution that referred
- Batch: Products from one production with one number and one expiry date
- Care plan: The planned and completed nursing tasks of a patient
- Evolution: The word for the outcome of an encounter
- FEFO: First expired, first out
- ICD-10: The classification of diseases of the World Health Organization
- ICPC-2: The classification for primary care
- New case: The first time that a disease is diagnosed in a person
- Schema: The times of day at which a medicine is taken
- Technical validation: The confirmation that a measurement was done correctly
- Triage: The first assessment that decides who is seen first
- Worklist: The list of samples that are analysed together
