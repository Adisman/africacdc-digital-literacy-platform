@course adv-interop
academy: advanced
code: ADH 610
level: 6
levelname: Advanced · Interoperability
title: Interoperability and Health Information Exchange
difficulty: Expert
version: HL7 FHIR R4 (4.0.1), OpenHIE Architecture Specification, OpenHIM 8. Check newer versions of profiles and guides before you build
reviewed: December 2026
tags: FHIR, HL7, OpenHIE, IHE, OpenHIM, terminology, API, OAuth, integration, health information exchange
professions: developer, itsupport, hmis, admin
summary: Connect health information systems with HL7 FHIR R4, terminology, secure APIs and the OpenHIE architecture, and run the exchange safely.
description: This course teaches you to connect health information systems so that a person can use the data on the other side. You model patients, encounters, observations, conditions, medicines and questionnaires in FHIR R4, use the FHIR API, work with code systems and value sets, protect an API with OAuth 2, read the OpenHIE architecture with its IHE profiles, configure an integration engine, and plan the operation of an exchange. Four laboratories work with a simulated FHIR server, a gateway and an integration engine.
audience: Developers, system architects, interoperability specialists, HMIS and EMR administrators, and technical staff of ministries.
prereq: Basic JSON and HTTP; Experience with one health information system, for example one academy of this platform
icon: 🌐

@intro
A woman walks 20 kilometres from the health post of Mandi to the hospital in Kora. In her hand is a small paper: blood pressure 158/96, pregnant, 32 weeks. In the health post, a tablet knows all of this. In the hospital, a computer could show it. Between them there are 20 kilometres and no connection. The paper gets wet in the rain.

Interoperability means that the paper is no longer needed. It is not a cable and not a file format. Two systems are interoperable if the person at the other end can **use** the information, without asking what it means. For this you need the same patient, the same words, a safe way, and somebody who looks when the way is blocked. This course gives you the tools for all four. You learn the technical part with real examples, and after each lesson you should also be able to say: who needs this data, and what happens for the patient if it does not arrive?

@outcomes
- Explain the levels of interoperability and choose a standard
- Model clinical data with FHIR R4 resources
- Build and read Questionnaire and QuestionnaireResponse
- Use the FHIR API to read, search, create and send transactions
- Apply code systems, value sets and concept maps
- Protect an API with authentication and authorization
- Explain the OpenHIE architecture and important IHE profiles
- Configure an integration engine, and design, test and operate an exchange

@competencies
- Begins with the need of a person and not with a technology
- Chooses profiles and codes that others can use
- Builds connections that survive errors and network failures
- Documents and tests interfaces so that partners can work alone

@module The language of health data
Before systems can talk, they need words and grammar.

@lesson Interoperability from the need to the standard | 40 | System-to-System Interoperability
obj:
- Name four levels of interoperability
- Describe a use case so that it can be built
- Choose between documents, messages and APIs

### Four levels
| Level | Question | Example of a failure |
|---|---|---|
| Technical | Can the data travel? | The firewall blocks the port |
| Syntactic | Can the receiver read the structure? | One side sends XML, the other expects JSON |
| Semantic | Does the receiver understand the meaning? | `HB 11`: g/dl, or a percentage? |
| Organisational | Is the exchange allowed, paid and used? | Nobody opens the list with the received data |

Most projects invest 80% of the money in the first two levels, and fail at the last two.

### A use case in one page
Before you write code, write one page:

1. **Who** needs the information, and in which situation?
2. **What** exactly? The smallest set of data.
3. **From where to where**, how often, how fast?
4. **What happens** with it on the other side?
5. **What if** it does not arrive, arrives twice, or is wrong?
6. **Is it allowed?** Law, agreement, consent.
7. **How do we measure** that it helps?

"Exchange all data between the systems" is not a use case. "The midwife in the hospital sees the last three blood pressures of a referred woman before she examines her" is one.

### Three styles
- **Message**: something happened, and the receiver must know it. A laboratory result, an admission. Typical: HL7 version 2, or a FHIR message.
- **Document**: a snapshot that a person has checked. A discharge summary, a vaccination certificate. Typical: a FHIR document, or CDA.
- **API**: the receiver asks when it needs something. "Give me the last blood pressures of this patient." Typical: FHIR REST.

Many exchanges combine them: a message tells the hospital that a referral exists, and with the API the hospital fetches the details.

### Why standards?
With a private format, each new partner costs a new development. With a standard, the second partner costs less than the first one. A standard is not finished, however. FHIR leaves many decisions open, on purpose. A national **implementation guide** closes them: which identifiers, which codes, which fields are required?

::diagram layers | Four levels of interoperability
Organisational: Law | Agreement | Money | Workflow
Semantic: Codes | Units | Definitions
Syntactic: FHIR JSON | HL7 v2 | CSV
Technical: Network | HTTPS | Address
* Organisational: Without it, a perfect interface is not used.
* Semantic: The same word means the same thing on both sides.
::

::video y-exchange

::steps Write a use case for an exchange
1. Spend one hour with the person who needs the information.
2. Ask for the last three cases in which it was missing. What happened?
3. Write the smallest set of data that would have helped.
4. Draw the way: systems, people, places without network.
5. Write what happens at an error, and who sees it.
6. Check the legal basis with the responsible person.
7. Define one number for the success, and measure it today.
8. Show the page to both sides, and let them sign it.
::

::example 3,000 discharge letters
A hospital sends 3,000 discharge letters per month to the electronic record of 40 health centres. Technically, it is a success. After half a year a nurse is asked: "Where do you find the letters?" She does not know. They are stored in a menu called "External documents", and nobody told the health centres about it. The team moves the letter to the start page of the patient, with a mark "new". In the first month 1,100 letters are opened. The change took two days. The interface had taken five months.
::

::exercise Sharpen the use case
The ministry writes: "All systems must exchange data in real time." Write a better use case for women with high blood pressure in pregnancy who are referred from a health centre to a hospital. Fill in the seven points.
::answer
(1) The midwife in the admission room, when a referred woman arrives. (2) Identity, week of pregnancy, last three blood pressures with date, protein in the urine, medicines given with time, allergies, name and telephone number of the sender. (3) From the health centre to the hospital, at the moment of the referral, within five minutes. (4) It appears in the list "expected referrals", and an alarm sounds if the value is severe. (5) If it does not arrive: the health centre sees "not delivered" and calls. A second message updates the first one. (6) Treatment relationship, covered by the health law; a data agreement between the two institutions. (7) Percentage of referred women whose data was visible before their arrival. Today 0%, target 80% after six months. "Real time" is not a goal. For the monthly report, once per month is enough.
::

::check
? Two systems exchange the value "11", and nobody knows the unit. Which level fails?
* Semantic
- Technical
- Organisational
> The structure arrived, the meaning did not.

? Which sentence is a use case?
* The midwife sees the last three blood pressures of a referred woman before the examination
- All systems are connected
- We use FHIR
> A person, a situation and the smallest set of data.
::

::summary
- Interoperability has technical, syntactic, semantic and organisational levels.
- A use case names the person, the data, the way, the errors and the law.
- Messages, documents and APIs solve different problems.
- Standards need national implementation guides.
::

::read fhir-r4, ohie, who-diig, digital-principles

@lesson FHIR R4 and the Patient resource | 50 | HL7 FHIR R4; FHIR Resources; Patient
obj:
- Explain resources, elements, references and extensions
- Read and write a Patient resource
- Use profiles and implementation guides

### What is FHIR?
**FHIR** (Fast Healthcare Interoperability Resources, spoken "fire") is a standard of HL7. It combines small building blocks, the **resources**, with a web interface. **R4** is the version 4.0.1. It is used in most projects today, and important parts of it are stable. Newer versions exist. Agree on **one** version in your country.

### A resource
Every resource has the same basic structure:

- `resourceType`: the kind, for example `Patient`
- `id`: the address on this server
- `meta`: version, time of the last change, profile
- `text`: a version that people can read
- the elements of the resource
- `extension`: additional elements that the standard does not have

Data types return everywhere: `Identifier`, `HumanName`, `CodeableConcept`, `Quantity`, `Period`, `Reference`. If you know ten data types, you can read most resources.

### Patient
```json
{
  "resourceType": "Patient",
  "identifier": [
    { "use": "official", "system": "https://health.example/national-id", "value": "N-940521-88" },
    { "use": "secondary", "system": "https://health.example/kora-hospital", "value": "1000012" }
  ],
  "active": true,
  "name": [ { "use": "official", "family": "Diallo", "given": ["Mariam"] } ],
  "telecom": [ { "system": "phone", "value": "+000 555 0142", "use": "mobile" } ],
  "gender": "female",
  "birthDate": "1994-05-21",
  "address": [ { "district": "Kora", "city": "Mandi" } ]
}
```

Important points:

1. **`identifier` is a list.** One person has several numbers. Each one needs a `system`, the "country" of the number. `1000012` alone means nothing.
2. **`id` is not an identifier.** It is only the address on one server, and is different on another server.
3. **`gender`** has four codes: `male`, `female`, `other`, `unknown`.
4. **`birthDate`** may be incomplete: `1994` or `1994-05`. This is honest, if only the year is known.
5. In R4 no element of Patient is required. A national profile decides what must be there.

### Profiles
A **profile** is a rule on top of a resource: this element is required, this code list must be used, this extension exists. An **implementation guide** collects profiles, examples and explanations for one country or one topic. Before you create your own, look at the international patient summary and at the guide of your ministry.

::diagram tree | The structure of a Patient resource
Patient
  Identifier: system, value, use
    National number
    Number of the hospital
  Name: family, given
  Telecom: telephone, e-mail
  Gender: male, female, other, unknown
  BirthDate: full or incomplete
  Address: district, city
  Extension: only if the standard has no element
* Identifier: The system makes the number unique.
* Extension: Look at the standard and at existing guides first.
::

::steps Model a patient for your country
1. List the numbers that a person can have. Who gives each number, and is it unique?
2. Define a `system` for each number: a stable web address that belongs to the ministry.
3. Decide how names are written: order, accents, several family names.
4. Decide how an estimated date of birth is marked.
5. Compare your fields with the elements of Patient.
6. Use an extension only for what is really missing, for example the name of the grandfather if the identification needs it.
7. Write three examples: an adult, a newborn without a name, a person without documents.
8. Validate the examples, and publish them with the rules.
::

::example Two times 1000012
The district index receives a patient with the number 1000012 from the hospital in Kora, and a patient with the number 1000012 from the hospital in Tamba. The program compares only the value, and connects a man of 71 with a girl of 6. The girl gets his diabetes. The repair is one word: both numbers get their `system`. The search is changed from `identifier=1000012` to `identifier=https://health.example/kora-hospital|1000012`.
::

::exercise Correct the resource
Find the errors: `{"resourceType":"Patient","identifier":"1000012","name":{"family":"Diallo","given":"Mariam"},"gender":"F","birthDate":"21/05/1994","phone":"0555 0142"}`
::answer
(1) `identifier` must be a list of objects with `system` and `value`. (2) `name` must be a list, and `given` is a list too: `"name":[{"family":"Diallo","given":["Mariam"]}]`. (3) `gender` is `female`, not `F`. (4) `birthDate` is `1994-05-21`. (5) `phone` does not exist. Use `telecom` with `system` = `phone` and `value`. A validator finds all of these in one second, so validate each example before you send it to a partner.
::

::check
? Why does an identifier need a system?
* The same number can exist in several hospitals
- To make it longer
- It is not needed
> System and value together are unique.

? Only the year of birth is known. What do you write?
* "birthDate": "1994"
- "birthDate": "1994-01-01" without a remark
- "birthDate": "unknown"
> FHIR allows incomplete dates. An invented day looks like knowledge.
::

::summary
- FHIR has resources, common data types, references and extensions.
- Identifier has a system and a value, and the id is only an address.
- R4 leaves decisions open, and profiles close them.
- Validate examples before you share them.
::

::read fhir-r4, fhir, hapi-fhir

@lesson Encounter, Observation, Condition and medication | 55 | Encounter; Observation; Condition; Medication
obj:
- Choose the correct resource for clinical data
- Write observations with codes and units
- Connect resources with references

### Which resource?
| Question | Resource |
|---|---|
| A contact between patient and health system | `Encounter` |
| Something measured, observed or asked: temperature, result, smoking | `Observation` |
| A problem or a diagnosis | `Condition` |
| An allergy | `AllergyIntolerance` |
| A medicine is ordered | `MedicationRequest` |
| A medicine was given | `MedicationAdministration` |
| A medicine was handed out | `MedicationDispense` |
| A test or a referral is requested | `ServiceRequest` |
| A vaccination was given | `Immunization` |
| A set of results with a conclusion | `DiagnosticReport` |

### Encounter
Required: `status` (for example `in-progress`, `finished`) and `class` (`AMB` outpatient, `IMP` inpatient, `EMER` emergency, `HH` home). Useful: `subject`, `period`, `serviceProvider`, `reasonCode`.

### Observation
Required: `status` and `code`. A value without a code is a number without meaning.

```json
{
  "resourceType": "Observation",
  "status": "final",
  "code": { "coding": [ { "system": "http://loinc.org", "code": "8310-5", "display": "Body temperature" } ] },
  "subject": { "reference": "Patient/7c1f0a52" },
  "encounter": { "reference": "Encounter/enc-31" },
  "effectiveDateTime": "2026-12-15T08:40:00+01:00",
  "valueQuantity": { "value": 38.6, "unit": "°C", "system": "http://unitsofmeasure.org", "code": "Cel" }
}
```

- `unit` is for people, `code` with the system **UCUM** is for machines: `Cel`, `kg`, `mm[Hg]`, `g/dL`.
- Blood pressure is **one** Observation with two `component` entries.
- If a value is missing, use `dataAbsentReason` and not 0.
- `status`: `preliminary` before the validation, `final` after it, `amended` after a correction, `entered-in-error` for a mistake.

### Condition
`code` (for example ICD-10 or SNOMED CT), `subject`, `clinicalStatus` (`active`, `resolved`) and `verificationStatus` (`provisional`, `confirmed`, `refuted`). A suspicion is `provisional`. If you leave this out, the receiver reads a suspicion as a disease.

### Medication
`MedicationRequest` needs `status`, `intent` (usually `order`), the medicine and `subject`. The dose stands in `dosageInstruction`, as text for people and as `timing` and `doseAndRate` for machines. For a simple exchange begin with the text: "1 tablet twice daily for 5 days". Wrong structure is more dangerous than a clear sentence.

### References and bundles
Resources point to each other: `"reference": "Patient/7c1f0a52"`. If you send several new resources together, put them into a **Bundle** with the type `transaction`. Either everything is stored, or nothing.

::diagram tree | The resources of one visit
Patient: Mariam Diallo
  Encounter: outpatient, 15 December
    Observation: temperature 38.6 °C
    Observation: malaria test positive
    Condition: malaria, confirmed
    MedicationRequest: 4 tablets twice daily for 3 days
    ServiceRequest: control after 3 days
* Encounter: Connects what happened in one contact.
* Condition: Confirmed, because the test was positive.
::

::steps Map a paper form to resources
1. Take a filled example of the form, with invented data.
2. Mark each field: who is it about, is it measured, is it an opinion, is it an order?
3. Choose a resource for each field with the table.
4. Find the code: LOINC for measurements, ICD-10 or SNOMED CT for diagnoses, ATC for medicines.
5. Write the unit with its UCUM code.
6. Connect the resources with `subject` and `encounter`.
7. Validate, and let a clinician read it back to you in normal words.
8. Write down what you could not map, and why.
::

::lab adv-fhir-resources

::example The temperature of 101
A tablet from a donor measures in Fahrenheit. The app sends `"value": 101, "unit": "degrees"`. The hospital reads 101 °C, and its system refuses the message. For three weeks nobody looks into the list of errors, and 412 measurements are missing. The correct message would have been `"value": 101, "unit": "°F", "code": "[degF]"`, and the receiver would have converted it to 38.3 °C. The team adds a rule: no quantity without a UCUM code, and a daily look at the list of errors.
::

::exercise Which resource?
Choose the resource and the most important code or status: (a) "She smokes ten cigarettes per day." (b) "Perhaps tuberculosis, waiting for the sputum." (c) "The nurse gave the injection at 10:20." (d) "Please examine the eye, urgent." (e) "Penicillin gives her a rash."
::answer
(a) `Observation` with a LOINC code for smoking, value ten per day. (b) `Condition` with `verificationStatus` `provisional`, or `Observation` for the cough until the result arrives. (c) `MedicationAdministration`, status `completed`, with the time. (d) `ServiceRequest`, `intent` `order`, `priority` `urgent`, with the reason. (e) `AllergyIntolerance` with the substance penicillin and the reaction rash. If you write it as a comment in an Observation, no prescription program will ever find it.
::

::check
? How do you represent a blood pressure of 158/96?
* One Observation with two components
- Two patients
- One text in the encounter
> Both values belong to one measurement.

? A diagnosis is only a suspicion. Which element says this?
* verificationStatus with provisional
- gender
- meta
> Otherwise the receiver reads it as a fact.
::

::summary
- Each kind of information has its own resource.
- Observations need status, code, value and UCUM unit.
- Conditions need a clinical status and a verification status.
- References connect resources, and a transaction bundle stores them together.
::

::read fhir-r4, loinc, snomed, icd11

@lesson Questionnaire and QuestionnaireResponse | 45 | Questionnaire; QuestionnaireResponse
obj:
- Build a form as a Questionnaire
- Store the answers as a QuestionnaireResponse
- Turn answers into observations

### A form that travels
A **Questionnaire** describes a form: questions, types, answer options, rules for display. Any program that understands FHIR can show it: a web page, or an Android app with the FHIR SDK. A change of the form does not need a new version of the app.

```json
{
  "resourceType": "Questionnaire",
  "id": "anc-danger-signs",
  "status": "active",
  "item": [
    { "linkId": "bleeding", "text": "Bleeding today?", "type": "boolean", "required": true },
    { "linkId": "bleeding-amount", "text": "How much?", "type": "choice",
      "enableWhen": [ { "question": "bleeding", "operator": "=", "answerBoolean": true } ],
      "answerOption": [
        { "valueCoding": { "code": "light", "display": "Light" } },
        { "valueCoding": { "code": "heavy", "display": "Heavy" } }
      ] }
  ]
}
```

- `linkId` is the name of the question. It never changes, even if the text is translated or improved.
- `type`: `boolean`, `integer`, `decimal`, `date`, `string`, `choice`, `quantity`, `group`, `display` and more.
- `enableWhen` shows a question only if a condition is true.
- `answerValueSet` connects a longer list from a terminology server.

### The answers
A **QuestionnaireResponse** contains the filled form:

```json
{
  "resourceType": "QuestionnaireResponse",
  "questionnaire": "https://health.example/Questionnaire/anc-danger-signs",
  "status": "completed",
  "subject": { "reference": "Patient/7c1f0a52" },
  "authored": "2026-12-15T09:10:00+01:00",
  "item": [
    { "linkId": "bleeding", "answer": [ { "valueBoolean": true } ] },
    { "linkId": "bleeding-amount", "answer": [ { "valueCoding": { "code": "light" } } ] }
  ]
}
```

A question that was not shown is **missing** in the response. Do not write `false`. "Not asked" and "no" are different.

### From answers to clinical data
Another system does not know your form. It understands `Observation` and `Condition`. Therefore important answers are **extracted**: the weight in the form becomes an Observation with the LOINC code. The *Structured Data Capture* guide of HL7 describes several ways, for example with a mapping language. Extract only what others need. The rest stays in the response.

### Translation
Texts can be translated with an extension for each language, while `linkId` and codes stay the same. The report does not care whether the form was filled in English, French or Arabic.

::diagram flow | The way of a form
Questionnaire on the server > App shows the form: in the language of the user
App shows the form > QuestionnaireResponse
QuestionnaireResponse > Extraction: important answers
Extraction > Observation
Extraction > Condition
Observation > Other systems understand it
Condition > Other systems understand it
QuestionnaireResponse > Archive: complete form
* Questionnaire on the server: A change needs no new version of the app.
* Extraction: Only what others need.
::

::steps Turn a paper form into a Questionnaire
1. Remove questions that nobody uses. Ask for each one: which decision depends on it?
2. Give each question a short and stable `linkId`.
3. Choose the type. Prefer choice and number to free text.
4. Write the options with codes, and add "unknown" only if it is a real answer.
5. Add the rules for display, and try each branch on paper.
6. Mark required questions, and only those that are really needed.
7. Decide which answers become Observations, with code and unit.
8. Test with three nurses and ten invented patients, in the language of the users.
::

::example The question that changed its meaning
In version 1, the question `q17` was "Do you have a mosquito net?" In version 2, somebody needed a new question and used the free number again: `q17` "Did you sleep under the net last night?" The report for the year shows that the use of nets fell from 84% to 51%. A crisis meeting is held. In reality, two different questions were counted together. Since then the rule is: a `linkId` is never used again, and a new meaning gets a new name.
::

::exercise Build the rule
A form asks for the temperature. If it is 38.0 or more, the question "Malaria test result" (positive, negative, invalid) appears. If the result is positive, a text says "Treat according to the guideline". Describe the items with `linkId`, `type` and `enableWhen`.
::answer
`temperature`: type `quantity` or `decimal`, required, unit Cel. `mrdt`: type `choice`, options positive, negative, invalid, `enableWhen`: question `temperature`, operator `>=`, `answerQuantity` or `answerDecimal` 38.0. `treat`: type `display`, text "Treat according to the guideline", `enableWhen`: question `mrdt`, operator `=`, `answerCoding` positive. Test the limit with 37.9, 38.0 and 38.1. A frequent error is `>` instead of `>=`.
::

::check
? A question was not shown. How does it appear in the response?
* It is missing
- As false
- As 0
> Not asked is different from no.

? What stays the same when a form is translated?
* linkId and codes
- The text
- Nothing
> Reports depend on the codes and not on the language.
::

::summary
- A Questionnaire describes a form, and the QuestionnaireResponse contains the answers.
- linkId is stable, and enableWhen controls what is shown.
- Important answers are extracted into Observations and Conditions.
- Missing means not asked.
::

::read fhir-r4, android-fhir, ohs, smart-guidelines

@quiz
? Match the resource with the statement.
Encounter == A contact with the hospital
Observation == A temperature of 38.6 °C
Condition == Malaria, confirmed
MedicationRequest == A medicine is ordered
> Each kind of information has its own place.

? Which element makes the number 1000012 unique?
* system
- use
- active
- text
> The system says who gave the number.

? A result was measured but not yet validated. Which status fits?
* preliminary
- final
- entered-in-error
- cancelled
> After the validation it becomes final.

? A weight has "value": "61.5". What is wrong?
* The value must be a number without quotes
- The value is too small
- Nothing
- The patient is missing
> A text cannot be compared or calculated.

? Which level of interoperability is missing if nobody opens the received letters?
* Organisational
- Technical
- Syntactic
- Semantic
> The workflow on the other side was forgotten.

? A free linkId may be used again for a new question.
= false
> Old and new answers would be counted together.

@module APIs, meaning and protection
How systems ask, understand and trust each other.

@lesson The FHIR API | 50 | FHIR APIs; API Integration
obj:
- Read, search and create resources
- Send a transaction and avoid duplicates
- Interpret status codes and errors

### Addresses and verbs
| Action | Request | Answer |
|---|---|---|
| Read | `GET /Patient/7c1f0a52` | 200 and the resource, or 404 |
| Search | `GET /Patient?family=diallo` | 200 and a Bundle, also if nothing was found |
| Create | `POST /Patient` | 201 and the new address |
| Update | `PUT /Patient/7c1f0a52` | 200 or 201 |
| Delete | `DELETE /Observation/o-1` | 200 or 204. Often not allowed |
| Many at once | `POST /` with a Bundle | 200 and one answer per entry |
| What can you do? | `GET /metadata` | CapabilityStatement |

### Search
Parameters are combined with `&`, which means *and*:

```
GET /Observation?patient=7c1f0a52&code=http://loinc.org|8480-6&date=ge2026-10-01&_sort=-date&_count=3
```

This means: systolic blood pressure of this patient since 1 October, the newest first, at most three. Useful parameters: `_include` (bring the connected patient too), `_count`, `_sort`, `_lastUpdated`. A result has pages. Follow the link `next` until there is none. Programs that read only the first page lose data silently.

### Create without duplicates
A network can break after the server has stored the data, but before you get the answer. If you send again, you have two records. Two protections:

- **Conditional create**: the header `If-None-Exist: identifier=https://health.example/kora-hospital|1000012`. The server creates the patient only if this identifier does not exist.
- **PUT with your own ID**: sending twice has the same result as sending once.

### Transaction
A Bundle of the type `transaction` contains several resources with their own small request. References inside the bundle use temporary addresses such as `urn:uuid:…`, and the server replaces them. Either all entries are stored or none.

### Errors
| Code | Meaning | What to do |
|---|---|---|
| 400 | The request is not understandable | Correct the program |
| 401 | Not signed in | Get a new token |
| 403 | Signed in, but not allowed | Do not repeat. Ask for the right |
| 404 | Not found | Check the address |
| 409, 412 | Conflict | Read the resource again |
| 422 | Understandable, but against the rules | Correct the data |
| 429 | Too many requests | Wait, then continue slowly |
| 500, 502, 503 | Problem of the server | Repeat later, with growing pauses |

The body of an error is an `OperationOutcome` with an explanation. Store it. The number alone does not help the person who repairs it.

::diagram flow | A careful sender
New data > Validate
Validate > Correct the data: rule broken
Validate > Send with If-None-Exist
Send with If-None-Exist > Stored: 200 or 201
Send with If-None-Exist > Wait, then send again: 5xx
Send with If-None-Exist > List of errors for a person: 4xx
* Wait, then send again: Also if there was no answer. After 1, 2, 4, 8 minutes, and not 100 times per second.
* List of errors for a person: Repeating a wrong message does not make it right.
::

::steps Explore a new FHIR server
1. Read `/metadata`: version, resources, search parameters, security.
2. Get a test account and test patients. Never explore with real patients.
3. Read one patient, and compare it with your profile.
4. Search with one parameter, then with two, and look at the number of results.
5. Create a patient with a conditional create, and send it a second time.
6. Send a wrong resource on purpose, and read the OperationOutcome.
7. Look at the pages of a large result.
8. Write a short report with the requests as examples for your team.
::

::lab adv-fhir-api

::example The first page
A dashboard shows 1,000 vaccinations per month, exactly 1,000, for five months. The team is proud of the stable result. A new colleague asks: "Why always the same number?" The server returns at most 1,000 entries per page, and the program had never followed the link to the next page. In reality there were between 3,100 and 3,900 vaccinations. A number that is too round deserves a question.
::

::exercise Write the requests
Write the request for: (a) all malaria test results of patient `7c1f0a52` since 1 November, (b) the patients born on 21 May 1994 with a family name beginning with "dia", (c) the creation of a patient that must not become a duplicate.
::answer
(a) `GET /Observation?patient=7c1f0a52&code=http://loinc.org|70569-9&date=ge2026-11-01` with the LOINC code that your country has chosen for the test. (b) `GET /Patient?birthdate=1994-05-21&family=dia`. The search for names begins at the start of the word and ignores large and small letters. (c) `POST /Patient` with the header `If-None-Exist: identifier=https://health.example/kora-hospital|1000012` and the resource in the body. The answer 200 means "it already exists", and 201 means "created".
::

::check
? The server answers 503. What do you do?
* Wait, and repeat with growing pauses
- Send 100 times per second
- Delete the message
> The problem is on the other side and probably temporary.

? Why do you follow the link "next"?
* The result has several pages
- To get another patient
- It is only decoration
> Otherwise you lose data without an error.
::

::summary
- Read, search, create and update use normal web requests.
- Search results are bundles with pages.
- Conditional create and PUT with an own ID prevent duplicates.
- 4xx needs a correction, 5xx needs patience.
::

::read fhir-r4, hapi-fhir, openmrs-fhir2

@lesson Terminology: the same word on both sides | 45 | FHIR Terminology
obj:
- Distinguish CodeSystem, ValueSet and ConceptMap
- Choose an international code system
- Map local codes in a safe way

### Three resources
- **CodeSystem**: a dictionary. LOINC, ICD-10, SNOMED CT or your own list of facilities.
- **ValueSet**: a selection for one purpose. "Allowed results of the malaria test: positive, negative, invalid."
- **ConceptMap**: a translation. "Our code `HB` corresponds to LOINC `718-7`."

### Which code system?
| Topic | System | Remark |
|---|---|---|
| Laboratory tests, measurements | LOINC | Free, with a licence text |
| Units | UCUM | `mg/dL`, `mm[Hg]`, `Cel` |
| Causes of death, statistics | ICD-10, ICD-11 | From the World Health Organization |
| Clinical findings in detail | SNOMED CT | Licence depends on the country |
| Medicines | ATC, national list | ATC describes the substance, not the package |
| Vaccines | National list, mapped to CVX or ATC | Include the dose number |
| Facilities, districts | National facility registry | One source for the whole country |

### Mapping
Two concepts are not always equal. FHIR uses relations such as *equivalent*, *wider*, *narrower*, *inexact*. Example: the local code "Malaria" can be wider than "Malaria due to P. falciparum, confirmed by a test". If you map it as equal, your data suddenly looks more exact than it is.

Rules for a good mapping:

1. Compare the **definition**, and not only the name.
2. Compare the **unit** and the **specimen**: glucose in blood is not glucose in urine.
3. A second expert checks 100% of the frequent codes and a sample of the rest.
4. Write the version of both lists and the date.
5. Codes without a partner stay without a partner. Do not force them.

### Terminology service
A central service offers operations: `$expand` (list all codes of a value set), `$validate-code` (is this code allowed?), `$translate` (what is it in the other system?), `$lookup` (what does it mean?). Tools such as **OpenConceptLab** help teams to create and share dictionaries. Offline apps get a copy.

::diagram flow | From the local code to a common meaning
Local code HB > ConceptMap
ConceptMap > LOINC 718-7: equivalent
LOINC 718-7 > ValueSet: allowed for the report?
ValueSet > Sent to the partner: yes
ValueSet > List for the terminology team: no
* ConceptMap: With version, date and the name of the checker.
* List for the terminology team: Codes without a partner also come here. A missing partner is a question and not an error.
::

::steps Map the 50 most frequent laboratory tests
1. Export the local list with name, unit, specimen and method, sorted by use.
2. Take the first 50. They usually cover more than 90% of all results.
3. Search each one in LOINC with component, specimen and unit.
4. Write the candidate, the relation and a remark.
5. Let the head of the laboratory check each line.
6. Test with real results of one day: does each value arrive with the correct unit?
7. Publish the map with version and date.
8. Plan a review for new tests every three months.
::

::example Two kinds of haemoglobin
A programme compares anaemia in two regions. In the north 12% of women are anaemic, in the south 41%. The difference is a scandal, until somebody looks at the codes. The north sends haemoglobin in blood. In the south, two hospitals had mapped `HB A1C`, a test for diabetes, to the code of haemoglobin, because the local name began with "HB". Values around 6 looked like severe anaemia. Names are not definitions.
::

::exercise Judge the mapping
Decide the relation: (a) local "Fever" and ICD-10 "R50.9 Fever, unspecified". (b) local "Diabetes" and ICD-10 "E11 Type 2 diabetes". (c) local "Glucose, urine strip, plus to plus-plus-plus" and LOINC "Glucose in blood, mg/dL". (d) local "TB" and "Tuberculosis, bacteriologically confirmed".
::answer
(a) Equivalent, if your local definition has no other limits. (b) The local code is wider: it includes type 1 and unknown types. Either map to a wider code, or ask for the type in the form. (c) No mapping. Another specimen, another scale, another meaning. Search for glucose in urine by test strip. (d) The local code is wider, because it can include suspected cases. For the report of confirmed cases you need the laboratory result, not a better mapping.
::

::check
? What is a ValueSet?
* A selection of codes for one purpose
- A list of patients
- A translation between two systems
> The translation is the ConceptMap.

? A local code has no exact partner. What do you do?
* Leave it unmapped, or mark the relation honestly
- Choose the most beautiful one
- Delete the results
> A wrong partner is worse than none.
::

::summary
- CodeSystem is the dictionary, ValueSet the selection, ConceptMap the translation.
- Use LOINC, UCUM, ICD, SNOMED CT and ATC for their own purpose.
- Compare definition, unit and specimen, and not names.
- Every mapping has a version, a date and a checker.
::

::read loinc, snomed, ocl, icd11

@lesson Authentication and authorization | 45 | Authentication
obj:
- Distinguish authentication, authorization and audit
- Explain OAuth 2 tokens in simple words
- Protect connections between systems

### Three questions
1. **Authentication**: Who are you?
2. **Authorization**: What may you do?
3. **Audit**: What did you do?

An interface that answers only the first question is dangerous. A signed-in health worker must not see all patients of the country.

### Tokens
With **OAuth 2** and **OpenID Connect**, a program does not send a password with every request. It works like the wristband of a festival:

1. You show your ticket once at the entrance, the **identity provider**, for example Keycloak.
2. You get a wristband, the **access token**. It is valid for a short time, for example five minutes.
3. At each door you show only the wristband: `Authorization: Bearer <token>`.
4. When it expires, you get a new one with the **refresh token**, without the password.

The token contains statements (**claims**): who, for which application, which roles, until when. The FHIR server checks the signature. It does not need to ask the identity provider each time.

### Systems and people
- **A person uses an app**: sign-in in the browser with *authorization code* and *PKCE*. The app never sees the password.
- **A system talks to a system at night**: *client credentials*. The system has its own identity and secret, or better a certificate.
- **SMART App Launch** describes how an app starts inside an electronic record, and which rights it gets, for example `patient/Observation.read`.

### Rules for access
Roles alone are often not enough. "Nurse" says nothing about *which* patients. A gateway in front of the FHIR server can check rules such as: only patients of the own facility, or only of the own list.

### Protect the way
- TLS everywhere, also inside the data centre. Mutual TLS between systems: both sides show a certificate.
- Secrets do not belong into the program code, into a chat or into a screenshot. Use a store for secrets, and change them regularly.
- Every access to patient data is written into an audit log: who, which patient, when, why.
- Error messages do not contain patient data.

::diagram sequence | A request with a token
actors: App | Identity provider | Gateway | FHIR server
App > Identity provider: sign-in
Identity provider > App: access token, 5 minutes
App > Gateway: request with token
Gateway > Gateway: signature, time, role, patient list
Gateway > FHIR server: allowed request
FHIR server > Gateway: data
Gateway > App: data, and an entry in the audit log
* Identity provider: Knows the passwords. The other systems never see them.
* Gateway: Decides which patients this person may see.
::

::steps Protect a new interface
1. List the callers: people, apps, systems. Give each one an own identity.
2. Write for each one the smallest set of rights.
3. Choose the flow: with a person in the browser, or client credentials for systems.
4. Set short lifetimes for tokens, and test what happens after they expire.
5. Test five refusals: no token, old token, wrong role, patient of another facility, wrong method.
6. Write the audit log, and look at it with the data protection officer.
7. Plan the change of secrets, and practise it once.
8. Decide who blocks a caller at night, and how fast.
::

::lab adv-gateway-auth

::example The key on the internet
A developer needs help and copies his program into a public forum. In line 14 stands the secret of the national exchange. After four hours, a computer from another continent begins to ask for patients, 200 per minute. The alarm works, because the operators had set a limit. The secret is changed within 20 minutes, and 1,900 patients must be informed. Today, a program checks every change of the code for secrets, before it leaves the computer of the developer.
::

::exercise Decide
(a) A mobile app stores the password of the user "to make it easier". (b) The HMIS team wants one account for all 14 partner systems. (c) A token is valid for 30 days, because the network is bad. What do you propose?
::answer
(a) The app stores only the refresh token in the protected storage of the telephone, and opens with a PIN or fingerprint. The password is never stored. (b) One identity for each system. Otherwise you cannot block one partner, and the log says only "partner". (c) A long token is a key that you cannot take back. Use a short access token, for example 15 minutes, and a refresh token that you can cancel. Offline, the app works with local data that is encrypted, and synchronises when the network is back.
::

::check
? A nurse is signed in and asks for a patient of another district. What must the interface check?
* The authorization: may this person see this patient?
- Nothing, she is signed in
- The colour of the app
> Authentication is only the first question.

? Where does a secret not belong?
* Into the program code
- Into a store for secrets
- Into the safe of the responsible person
> Code is copied, shared and printed.
::

::summary
- Authentication, authorization and audit are three different questions.
- Tokens have a short life and contain statements that the server can check.
- Each system has its own identity with the smallest set of rights.
- Refusals are tested as carefully as successful requests.
::

::read smart-app, keycloak, fhir-gateway, owasp

@quiz
? Match the answer of the server with your reaction.
201 == Store the new address
401 == Get a new token
422 == Correct the data
503 == Wait and repeat later
> Four numbers cover most of your work.

? Which request finds the newest weight of a patient?
* GET /Observation?patient=…&code=…&_sort=-date&_count=1
- GET /Patient?weight=new
- POST /Observation
- GET /metadata
> The minus sign sorts from new to old.

? A partner calls glucose in urine "GLU", and your list has "GLU" for blood. What do you do?
* Map by specimen and unit, not by name
- Treat both as equal
- Delete one of them
- Ask the patient
> The same name can have another meaning.

? What is the task of an identity provider?
* It checks who you are and gives tokens
- It stores laboratory results
- It translates codes
- It sends reports to DHIS2
> Other systems never see the password.

? Which protections help against duplicates after a network failure?
* Conditional create with If-None-Exist
* PUT with an own ID
- Sending three times to be safe
- A longer password
> Sending twice must have the same result as sending once.

? A shared account for all partner systems is simple and therefore safe.
= false
> You cannot block or audit a single partner.

@module Architecture and operation
From one connection to an exchange for a country.

@lesson OpenHIE and IHE profiles | 50 | OpenHIE; IHE Profiles; Health Information Exchange
obj:
- Name the components of the OpenHIE architecture
- Explain what an IHE profile adds to FHIR
- Follow one workflow through the architecture

### The idea
**OpenHIE** is a community that describes how the parts of a national health information exchange fit together. It is a plan, not a product. The central question is: which system is the **source** for which truth?

| Component | Question | Examples of software |
|---|---|---|
| Client registry | Who is the patient? | OpenCR, SanteMPI |
| Facility registry | Where? | GOFR, national systems |
| Health worker registry | By whom? | iHRIS |
| Terminology service | What does the code mean? | OpenConceptLab |
| Shared health record | What was done for this person? | HAPI FHIR, SanteDB |
| Health management information system | How many? | DHIS2 |
| Logistics management information system | Which products are where? | OpenLMIS |
| Finance and insurance service | Who pays? | openIMIS |
| **Interoperability layer** | How do messages find their way? | OpenHIM |
| Point-of-service systems | Where is care given? | OpenMRS, Bahmni, OpenClinic GA, OpenSRP, CommCare |

No country builds everything at once. A good beginning is often: facility registry, one use case, and the interoperability layer.

### IHE profiles
FHIR says how a Patient looks. **IHE** (Integrating the Healthcare Enterprise) says how two systems behave together for a purpose: who asks, with which parameters, what is the answer, what is logged. Some important profiles:

| Profile | Purpose |
|---|---|
| **PDQm** | Find a patient by name, date of birth and other data |
| **PIXm** | Which other identifiers has this patient? |
| **mCSD** | Find facilities, organisations and health workers |
| **MHD** | Share documents with web technology |
| **SVCM** | Share value sets, codes and maps |
| **mADX** | Send aggregate data |
| **ATNA** | Audit log and safe connections |

A profile protects you from inventing the wheel again, and a new partner knows what to expect.

### One workflow
A health centre registers a pregnant woman:

1. The app sends her data to the interoperability layer.
2. The layer checks the sign-in and writes the log.
3. It asks the client registry (PDQm): do you know her? The registry answers with an identifier, or creates one.
4. It asks the facility registry (mCSD): is this health centre valid and open?
5. It checks the codes with the terminology service (SVCM).
6. It stores the visit in the shared health record.
7. In the evening, numbers without names go to the management system (mADX).

The app sent one message. It does not need to know the six other systems.

::diagram layers | The OpenHIE architecture
Point of service: Community app | Health centre EMR | Hospital system | Laboratory
Interoperability layer: Sign-in | Routing | Translation | Log
Registries: Clients | Facilities | Health workers | Terminology | Products
Business services: Shared health record | HMIS | Logistics | Finance
* Interoperability layer: The only door between the outside and the inside.
* Registries: One source for each truth.
::

::steps Plan the first step of a national exchange
1. Choose one use case with a clear benefit and an owner.
2. Mark in the architecture which components it really needs.
3. Look for what already exists: a list of facilities is often in DHIS2.
4. Name the source for each truth, with an institution.
5. Choose the profiles, and read them. They are free.
6. Build a small version with two real partners.
7. Test the errors, and write the operation manual.
8. Only then add the next use case. Do not build empty registries.
::

::example Seven lists of facilities
A ministry counts its health facilities. The HMIS has 2,914, the logistics system 3,302, the insurance 2,650, and four programmes have their own lists. "Kora HC", "Kora Health Center" and "CS Kora" are the same building. Every comparison takes weeks. The ministry names one owner, the planning department, and one list, and gives all others a time of six months to use its codes. No new software was bought in the first phase. The most important component of an architecture is a decision.
::

::exercise Which component?
A district wants to know: (a) Is this the same woman as in the health centre of Lako? (b) Which facilities offer caesarean sections? (c) How many doses of a vaccine were given in November? (d) What does the code `HB` of the laboratory mean? Which component answers, and which profile could be used?
::answer
(a) Client registry, with PDQm for the search and PIXm for the identifiers. (b) Facility registry, with mCSD, if the services of each facility are maintained. (c) The HMIS, with aggregate numbers sent by mADX or by its own API. The number comes from the visits in the shared health record or from the facilities. (d) Terminology service, with SVCM or the FHIR operation `$translate`.
::

::check
? Is OpenHIE a software that you install?
* No, it is an architecture with components
- Yes, one program
- It is a hospital
> Different products can fill each component.

? What does an IHE profile describe?
* How systems use a standard together for a purpose
- The colour of the screen
- The salary of the developers
> It adds behaviour to the structure.
::

::summary
- OpenHIE separates registries, business services, interoperability layer and point-of-service systems.
- For each truth there is one source with an owner.
- IHE profiles describe behaviour: PDQm, PIXm, mCSD, MHD, SVCM, mADX, ATNA.
- Begin with one use case and the components that it needs.
::

::read ohie-arch, ohie, ihe, global-goods

@lesson Integration engines and patterns | 50 | Integration Engines; API Integration
obj:
- Explain what an integration engine does
- Configure a channel in OpenHIM
- Use patterns for errors, order and repetition

### Why an engine?
Six systems with direct connections have up to 15 connections. Each one has its own sign-in, its own log and its own errors. An **integration engine** in the middle receives, checks, translates, passes on, repeats and writes the log. **OpenHIM** is an open-source engine that is used in many OpenHIE projects. Others exist, for example Mirth Connect, Apache Camel or commercial products. The licence of a product can change, so check it before you decide.

### OpenHIM in five words
- **Client**: a system that may send messages, with its own ID and secret or certificate.
- **Role**: a group of clients with the same rights.
- **Channel**: a rule. Which address, which clients, which methods, and where to?
- **Route**: the target of a channel. One route is the **primary** one. Its answer goes back to the sender.
- **Transaction**: the stored protocol of one message with request, answer and time.

A channel for patients:

```json
{
  "name": "Patients to the client registry",
  "urlPattern": "^/fhir/Patient.*$",
  "methods": ["GET", "POST", "PUT"],
  "type": "http",
  "authType": "private",
  "allow": ["emr"],
  "routes": [
    { "name": "Client registry", "type": "http", "host": "client-registry", "port": 8080, "path": "/fhir", "primary": true }
  ],
  "autoRetryEnabled": true,
  "autoRetryPeriodMinutes": 5,
  "autoRetryMaxAttempts": 12,
  "status": "enabled"
}
```

### Mediators
If a message must be changed, or several systems must be asked, a small program does the work: the **mediator**. Keep mediators small, with one task, and without own data. If the logic of the health programme hides in ten mediators, nobody can explain the result any more.

### Patterns that you will need
| Pattern | Problem that it solves |
|---|---|
| **Queue** (store and forward) | The receiver is not reachable |
| **Retry with growing pauses** | A short failure |
| **Idempotent receiver** | The same message arrives twice |
| **Dead letter list** | A message cannot be processed. A person must look |
| **Correlation ID** | Find one message in the logs of five systems |
| **Order per patient** | An old value must not overwrite a new one |
| **Circuit breaker** | A broken system is not asked again and again |

### Privacy in the log
A transaction log contains complete messages with patient data. Decide how long the content is stored, who may read it, and delete it automatically.

::diagram flow | A message through the engine
Sender > Channel: address and sign-in
Channel > Refused, 401 or 403: not allowed
Channel > Mediator: translate codes
Mediator > Primary route: client registry
Primary route > Answer to the sender
Primary route > Queue and retry: not reachable
Queue and retry > Primary route
Queue and retry > List for a person: 12 attempts failed
Channel > Log with correlation ID
* Mediator: Small, one task, no own data.
* List for a person: Somebody looks at it every morning.
::

::steps Add a new partner to the engine
1. Write the use case, the data and the contact persons of both sides.
2. Create the client with an own ID and a certificate or secret.
3. Give it a role with the smallest set of rights.
4. Create or extend the channel, first in the test environment.
5. Exchange ten test messages: five good, five bad.
6. Switch off the receiver for ten minutes, and count: is anything lost or double?
7. Set the alarm for errors, and name the person.
8. Move the configuration to production as a file, not by hand, and write the date.
::

::lab adv-openhim-channel

::example Yesterday's weight
A child is weighed at 09:00 with 6.4 kg, and at 09:20 again, because the first scale was wrong: 7.1 kg. The network fails. At 11:00 both messages are sent, the second one first. The record of the hospital shows 6.4 kg as the last value, and the dose is calculated with it. The receiver had used the time of the arrival. Now it uses the time of the **measurement**, and refuses to replace a newer value with an older one. Order is not guaranteed in networks. You must build it.
::

::exercise Choose the pattern
(a) The laboratory system is switched off every night for a backup, 20 minutes. (b) A partner sends each result three times. (c) In the log you find 40 errors "unknown facility", since two weeks. (d) A complaint: "The result of Mrs Diallo from Monday did not arrive." Four systems were involved.
::answer
(a) Queue with retry. Nothing is lost, and the alarm starts only after 30 minutes. (b) Idempotent receiver: recognise the message by its identifier and process it once. In addition, ask the partner whether he receives your confirmation. (c) Dead letter list with an owner. Somebody must look every morning. The reason is probably a new facility that is not in the registry. (d) Correlation ID: one number that every system writes into its log. Then you find the last system that saw the message in two minutes.
::

::check
? What is the primary route of a channel?
* The target whose answer goes back to the sender
- The first cable
- The log
> Other routes can get a copy.

? A message fails 12 times. What should happen?
* It goes to a list, and a person looks at it
- It is deleted
- It is sent for ever
> A wrong message does not become right by repetition.
::

::summary
- An engine receives, checks, translates, repeats and logs.
- OpenHIM uses clients, roles, channels, routes, mediators and transactions.
- Queue, retry, idempotence, dead letter list and correlation ID prevent lost data.
- Logs contain patient data and need a time limit.
::

::read openhim, ohie-arch, fhir-r4

@lesson Design, test and operate an exchange | 50 | Health Information Exchange
obj:
- Design an exchange with owners and agreements
- Test function, errors, load and safety
- Operate it with monitoring and a clear responsibility

### Six documents
A small exchange needs six documents, and none of them is long:

1. **Use case**: one page, signed by both sides.
2. **Data agreement**: purpose, legal basis, data, storage time, responsibilities, what happens at the end.
3. **Interface guide**: profiles, codes, examples that are valid, errors.
4. **Test plan** with results.
5. **Operation manual**: contacts, alarms, steps for typical failures, planned downtime.
6. **Change plan**: how do we announce a new version, and how long does the old one live?

### Test
| Kind | Question | Example |
|---|---|---|
| Conformance | Is the message valid? | Validator with the national profile |
| Function | Does the use case work from beginning to end? | The midwife sees the blood pressure |
| Negative | Are wrong things refused? | Unknown code, old token, other district |
| Failure | What if something is switched off? | Network cut for one hour |
| Load | Does it survive the busiest hour? | Three times the expected number |
| People | Do the users understand it? | Two nurses without help |

Real patient data never goes into a test system. Use synthetic data that contains difficult cases: twins, a newborn without a name, a person with two family names, 29 February.

### Versions
Interfaces live long. Add new elements in a way that old partners can ignore. If you must break something, run both versions for at least six months, and count who still uses the old one.

### Operate
Four numbers on one page, every morning:

- messages yesterday, compared with the same day of the last week
- errors, and the oldest unsolved one
- waiting messages in queues
- time from the event to the arrival

**Zero messages** is the most dangerous number. A silent connection looks healthy.

### Who gets the call?
Write one name for each system and each time. In many projects the interface belongs to "both sides", so it belongs to nobody. Give the exchange an operation team, even if this is one person with half of the working time and a deputy.

::diagram cycle | The life of an interface
Use case and agreement
Interface guide with examples
Build and test
Pilot with two partners
Operate and measure
Improve or stop
* Pilot with two partners: Real users, a small number, daily contact.
* Improve or stop: An interface that nobody uses is switched off.
::

::steps Bring an exchange into operation
1. Finish the six documents in a short version.
2. Test with synthetic data in all six ways of the table.
3. Choose two motivated partners for the pilot, and visit them.
4. Watch the four numbers daily for four weeks.
5. Ask the users: did you use the data, and did it change a decision?
6. Repair, and write the changes into the guide.
7. Add partners in groups of five, each with a short test.
8. After six months, measure the number of the use case, and publish it.
::

::lab adv-hie-design

::example The silent Sunday
On Sunday at 03:00 a certificate expires. From this moment, the results of the laboratory do not reach the 34 health centres. There is no error, because the sender stops before it sends. On Tuesday a nurse asks: "Is the laboratory on strike?" 280 results are waiting. The operation team adds two alarms: "no messages for two hours between 08:00 and 18:00", and "certificate ends in 30 days". Both together are 14 lines of configuration.
::

::exercise Plan the pilot
You connect the maternity of a hospital with six health centres for referrals. Write the pilot plan: duration, partners, numbers, conditions for the extension, and the reason that would make you stop.
::answer
Duration: eight weeks. Partners: two health centres with different conditions, one with a good and one with a bad network, and the maternity. Numbers: referrals sent and arrived, time until they are visible, percentage opened before the arrival of the woman, errors, and calls to the support. Conditions for the extension: 95% arrive within five minutes or are marked as "not delivered", 80% are opened, no wrong patient, the midwives want to keep it. Reason to stop: a referral that was shown for the wrong woman, until the cause is repaired; or less than 30% opened after six weeks although it works technically. Then the workflow is wrong, and not the interface.
::

::check
? Why is "zero messages" an alarm?
* A broken connection often produces no error
- It is a good result
- The system is tired
> Silence must be noticed.

? What belongs into a test of errors?
* Cutting the network, and counting lost and double messages
- Only good messages
- A new logo
> Networks fail every week.
::

::summary
- Six short documents carry an exchange.
- Test conformance, function, refusals, failure, load and people with synthetic data.
- Watch volume, errors, queues and delay every day.
- One named team is responsible, also on Sunday.
::

::read ohie-arch, digital-principles, who-diig, prometheus

@quiz
? Match the question with the component.
Who is the patient? == Client registry
Where is the facility? == Facility registry
What does the code mean? == Terminology service
How many cases in November? == Health management information system
> Each truth has one source.

? Eight systems are connected directly, each with each other. How many connections?
# 28 | twenty-eight
> 8 × 7 / 2 = 28.

? Which profile finds facilities and health workers?
* mCSD
- PDQm
- MHD
- ATNA
> Mobile Care Services Discovery.

? The same result arrives three times. Which pattern protects the record?
* Idempotent receiver
- Circuit breaker
- Load test
- Value set
> The message is recognised by its identifier.

? Which data belongs into a test system?
* Synthetic data with difficult cases
- A copy of all real patients
- No data
- Only the names of the staff
> Real data must stay in protected systems.

? An exchange without errors in the log is certainly healthy.
= false
> Perhaps no message arrives at all.

@exam
? Which element separates two patients with the same number from two hospitals?
* identifier.system
- name
- meta.versionId
- active
> The system says who gave the number.

? Which statements about Observation are correct?
* It needs a status and a code
* The unit should have a UCUM code
* Blood pressure uses components
- The value must always be text
- It is only for laboratory results
> Observations contain everything that is measured, observed or asked.

? A health worker without a network registers a patient, and sends the data twice later. What prevents a duplicate?
* A conditional create, or an own ID with PUT
- A longer name
- A second password
- Nothing can prevent it
> Design each message so that sending twice is harmless.

? A question of a Questionnaire was hidden by enableWhen. What is stored?
* Nothing for this question
- "no"
- 0
- "hidden"
> Missing means not asked.

? Match the terminology resource with its purpose.
CodeSystem == Dictionary
ValueSet == Selection for one purpose
ConceptMap == Translation between two lists
$expand == Operation that lists the codes of a selection
> The three resources work together.

? What does an access token replace?
* Sending the password with every request
- The patient
- The database
- The network
> It is valid for a short time and can contain roles.

? The server answers 403. What does it mean?
* You are signed in, but you may not do this
- The server is broken
- The address is wrong
- The data was saved
> Repeating does not help. Ask for the right.

? In OpenHIE, which component is the only door for the point-of-service systems?
* The interoperability layer
- The HMIS
- The shared health record
- The product catalogue
> It checks, routes, translates and logs.

? "Diabetes" in the local list includes type 1 and type 2. Its relation to "Type 2 diabetes" is …
* wider
- equivalent
- narrower
- unknown word
> If you map it as equal, the data looks more exact than it is.

? An interface is ready when the technical connection works.
= false
> It is ready when a person uses the data for a decision.

? How long should an old version of an interface live after a breaking change?
* Several months, until the partners have changed, with a published date
- One hour
- For ever without a plan
- It is switched off before the new one starts
> Count who still uses the old version.

? The time of arrival is used to decide which weight is the newest. What is wrong?
* Messages can overtake each other. Use the time of the measurement
- Nothing
- The weight must be a text
- The patient must be weighed again every day
> Order is not guaranteed in networks.

@assignment Interoperability specification for one use case | 100 | 10
Write the complete specification for one exchange between two systems in an invented district. Choose a use case that helps a patient, for example a referral, a laboratory result, or the list of admitted patients for a programme.

Hand in: (1) the use case on one page with the seven points, (2) the architecture with the OpenHIE components that you use, and the reasons for those that you do not use, (3) three to five FHIR resources as valid JSON with invented data, connected by references, and one transaction bundle, (4) the terminology: a table with at least fifteen codes, units and relations, (5) the interface guide with five example requests and answers, two of them errors, (6) the protection: identities, rights, tokens, audit log and storage time, (7) the configuration of a channel with retry, and the plan for messages that cannot be processed, (8) the test plan with synthetic data for the six kinds of tests, and (9) the operation page with four daily numbers, alarms and responsible roles. Close with half a page: what would make you stop this exchange?

@rubric
- Use case and architecture | 20 | A person benefits, and only necessary components are used
- FHIR resources and terminology | 30 | Resources are valid and connected, and codes and units are justified
- Interface and protection | 20 | Examples are complete, and refusals are defined
- Engine and failures | 15 | No message is lost or doubled, and errors reach a person
- Test, operation and reflection | 15 | The plan is realistic, and the reasons to stop are honest

@checklist Before an interface goes live
- The use case is signed by both sides
- A data agreement with a storage time exists
- All examples pass the validator with the profile
- Codes and units were checked by an expert of the topic
- Every system has an own identity and the smallest set of rights
- Five kinds of refusals were tested
- The receiver was switched off, and nothing was lost or doubled
- Alarms exist for errors, for silence and for certificates
- A named person looks at the error list every morning
- Users know where they find the data
- The number of the use case was measured before the start

@trainer
Plan five days for a group of up to 16 people, in pairs of one technical and one clinical person. The mixture is important: the clinician asks "What does this mean for the patient?", and the developer asks "What exactly is the value?"

Begin without a computer. Give each group a paper form and coloured cards: green for patients, blue for observations, red for conditions, yellow for orders. Let them build the visit of a patient on the wall with strings between the cards. Then show the same visit in JSON. After this, FHIR is not frightening any more. On day two, use the simulated server for requests, and give each pair a "mystery patient" that they must find with three searches. Day three is for codes, tokens and refusals. On day four, the groups build an engine with people: one person is the channel, one the queue, one the broken receiver. Send paper messages, and "break" the network. Day five is for the specification and its defence before a jury.

Do not hide the open questions. Many discussions about codes have no perfect answer, and the group must learn to write down a decision with its reason. For the assessment, validate the JSON during the presentation, and ask for the reason of three randomly chosen codes.

@glossary
- API: A defined way in which programs ask each other
- Bundle: A container with several FHIR resources
- CapabilityStatement: The self-description of a FHIR server
- Claim: A statement in a token, for example the role
- ConceptMap: A translation between two code lists
- Correlation ID: A number that follows one message through all systems
- Idempotent: Doing it twice has the same result as doing it once
- IHE: An organisation that describes how systems use standards together
- Implementation guide: Rules, profiles and examples for one country or topic
- LOINC: International codes for measurements and laboratory tests
- Mediator: A small program that changes or combines messages in an engine
- OpenHIE: A community and an architecture for health information exchange
- Profile: Additional rules for a FHIR resource
- UCUM: A code system for units
