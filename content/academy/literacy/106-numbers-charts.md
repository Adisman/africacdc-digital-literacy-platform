@course dl-106
academy: literacy
code: DL 106
level: 2
levelname: Level 2 · Health data skills
title: Numbers, Tables and Charts for Health Work
difficulty: Beginner
version: Any spreadsheet, for example LibreOffice Calc, Microsoft Excel or Google Sheets, checked in December 2026
reviewed: December 2026
tags: numeracy, percentages, coverage, drop-out, spreadsheet, formulas, charts
professions: nurse, midwife, clinical_officer, pharmacist, lab_tech, data_officer, public_health, chw, physician, other
summary: Calculate percentages, coverage and drop-out, let a spreadsheet do the work, and turn numbers into a chart that your team understands.
description: Numbers decide about vaccines, staff and money, and many health workers were never shown how to use them. This course begins with counts and averages, explains percentages, coverage and drop-out with small examples, and shows how to build a clean table and simple formulas in a spreadsheet. Then you learn to read a chart without being misled, and to make one that carries a single clear message. You practise in a training spreadsheet that checks your formulas.
audience: Nurses in charge, midwives, community health workers, laboratory and pharmacy staff and clerks who prepare or discuss numbers.
prereq: You can add, subtract, multiply and divide with a calculator; You can use a computer or tablet, for example after DL 102
icon: 📊

@intro
In the monthly meeting the district officer says: "Your coverage is 79%, and your drop-out is 11%." Everybody nods. Afterwards the midwife asks the pharmacist quietly: "Is this good?" He does not know either.

This happens in many places, and it is not a question of intelligence. Nobody has ever explained these numbers with ten children, three villages and a sheet of paper. This course does exactly that. You need no mathematics beyond the four basic calculations, and the spreadsheet will do even those for you. At the end you will not only nod in the meeting. You will say: "Eleven per cent means that 31 children started and did not finish. Eleven of them live in Mandi, and I have an idea why."

@outcomes
- Calculate totals, averages and the middle value, and choose the right one
- Calculate and explain percentages, coverage and drop-out
- Compare places of different size in a fair way
- Build a clean table that a computer can use
- Write formulas for sums, averages, percentages and copy them down
- Sort, filter and check a table for errors
- Read a chart critically, and make a chart with one clear message

@competencies
- Calculates the key percentages of the own service without help
- Finds errors in a small table before it is sent
- Explains a number to colleagues in one simple sentence
- Presents a result with a suitable chart and a next step

@module Numbers that tell something
With ten children and a pencil you understand coverage and drop-out better than with a long definition.

@lesson Totals and averages | 30 | Counts; Mean; Median; Rounding
obj:
- Calculate the total, the average and the middle value
- Say when the average misleads
- Round numbers for planning

### The total
The total answers "How many altogether?". It helps with orders and workload. But a total alone says little: 411 visits in June, is this a lot? You need a comparison: with May, with June of last year, or with the number of staff.

### The average
The **average** (or mean) answers "How many in a normal month?". Add all the values, and divide by how many values there are.

Visits from January to June: 330, 332, 374, 285, 373, 411. The total is 2,105. Divided by 6 months, this is about **351 visits per month**.

With the average you plan: if one midwife can receive 25 women per day, and on average 40 women come, you need two midwives.

### When the average misleads
Five patients waited 10, 12, 11, 9 and 88 minutes. The total is 130, so the average is 26 minutes. But nobody waited 26 minutes! Four people waited about ten minutes, and one waited nearly an hour and a half.

Here the **middle value** (median) is better. Put the values in order, 9, 10, **11**, 12, 88, and take the one in the middle: 11 minutes. If there is an even number of values, take the average of the two in the middle.

::diagram bar | Waiting time of five patients (minutes): the average of 26 fits nobody
x: Patient 1 | Patient 2 | Patient 3 | Patient 4 | Patient 5
Waiting time: 10 | 12 | 11 | 9 | 88
line Average: 26
unit: minutes
highlight: Patient 5
::

**Rule:** if one or two values are very different from all the others, use the middle value, and talk about the unusual ones on their own. Why did patient 5 wait for 88 minutes?

### The smallest and the largest
Always look at the **lowest** and the **highest** value as well. An average temperature of 5 °C in the vaccine fridge sounds perfect. If the values were between 1 °C and 14 °C, the vaccines are in danger.

### Rounding
35.5 children per month do not exist. For planning you round **up**: 36 doses, so that nobody goes home without one. In a report one decimal is enough: 9.7%, and not 9.7347%. Round only at the end of a calculation.

::steps Describe a series of numbers in one minute
1. Write the numbers in a row, and count how many there are.
2. Calculate the total.
3. Divide by the number of values. This is the average.
4. Put the values in order and find the middle one.
5. Compare the average with the middle value. Are they close? Then use the average.
6. Name the lowest and the highest value.
7. Say one sentence: "In a normal month we have about 350 visits, between 285 and 411."
::

::example Three nurses or four?
On average 80 patients come to Kora per day. The nurse in charge plans three nurses for every day. On Mondays there are 130 patients, because the health centre is closed on Sunday, and on Fridays there are 45. The average was right, and the plan was wrong. Now four nurses work on Monday, and two on Friday.
::

::exercise Calculate
Deliveries per week: 6, 4, 7, 5, 21, 5. (a) Total? (b) Average? (c) Middle value? (d) Which one describes a normal week? (e) What do you ask about the week with 21?
::answer
(a) 48. (b) 48 ÷ 6 = 8. (c) In order: 4, 5, 5, 6, 7, 21; the middle is between 5 and 6, so 5.5. (d) The middle value: about 5 to 6 per week. (e) Was it a typing mistake (12 or 2.1), or was another maternity ward closed in this week?
::

::check
? The fridge shows an average of 5 °C this month. What else must you know?
* The lowest and the highest temperature
- The price of the fridge
- The average of last year
> A short time at 14 °C can damage vaccines, and the average hides it.

? Ages of five patients: 2, 3, 3, 4, 78. Which value describes a typical patient better?
* The middle value, 3
- The average, 18
- The total, 90
> One very old patient pulls the average far up.
::

::summary
- A total needs a comparison.
- Average: total divided by the number of values.
- With extreme values, use the middle value and look at the extreme ones separately.
- Always name the lowest and the highest value.
::

::read who-general, path-dl

@lesson Percentages and coverage | 35 | Percentages; Coverage; Denominator
obj:
- Calculate a percentage in two steps
- Name the part and the whole
- Explain coverage to a colleague

### The part and the whole
A percentage answers "How many out of a hundred?". You need two numbers: **the part** and **the whole**.

**Percentage = part ÷ whole × 100**

In Mandi there are 45 children under one year. 29 of them have received Penta 3. 29 ÷ 45 = 0.644, and × 100 = **64%**. In words: out of 100 children, 64 are protected and 36 are not.

The most frequent mistake is the wrong whole. So always say the sentence with "of": 64% **of all children under one year in Mandi**. Without "of what", a percentage is only a noise.

### Coverage
**Coverage** is a percentage with a special whole: **all people who need the service**. For vaccines these are all the children of the area, also those who have never come to you.

| Number | The whole | Question |
|---|---|---|
| Coverage Penta 3 | All children under one in the area | Whom have we not reached? |
| Share of positive tests | All people tested | How much malaria is among them? |
| Deliveries with a partograph | All deliveries in the facility | How good is our work? |

In a spreadsheet you often see 0.64 instead of 64%. Both are the same number.

### Where does the whole come from?
The number of children in the area is usually an **estimate**, calculated from a census. If a coverage of 110% comes out, not more children were vaccinated than exist. The estimate was too low, or children came from other areas. A list of all children, made by the community health workers, is often better.

### Quick checks in your head
- 10% is a tenth: 10% of 450 is 45.
- 50% is half, and 25% is a quarter.
- 1% of 300 is 3.
- If your calculator says 640% or 0.64%, you have a mistake with the factor 100 or with the order of the numbers.

### Percent and percentage points
Coverage rises from 60% to 75%. The difference is 15 **percentage points**. Compared with 60, this is an increase of 25%. Newspapers often confuse the two. Say "from 60 to 75", and nobody misunderstands you.

::video y-coverage

::steps Calculate a coverage and say it in words
1. Write down who needs the service: this is the whole.
2. Write down who received it: this is the part.
3. Check that the part belongs to the whole: the same area, the same time, the same age.
4. Part ÷ whole × 100.
5. Check in your head: is the result possible?
6. Say it with "of": "64% of all children under one year in Mandi have received Penta 3."
7. Turn it round: "16 children are still missing." This is the number for tomorrow.
::

::example 100% of whom?
A health post says proudly: "We have vaccinated 100%." The supervisor asks: "Of whom?" The answer: "Of all the children who came." Of the 38 children of the village, 30 had come. The coverage was 30 ÷ 38 = 79%. Eight children had never been seen. They live on the other side of the river, and nobody had asked about them.
::

::exercise Name the part and the whole
(a) 41 of 52 pregnant women came to the first visit before the 12th week. (b) A laboratory did 240 malaria tests, and 96 were positive. (c) In a village live 60 children under one year; 57 received Penta 1. Calculate the percentages.
::answer
(a) Part 41, whole 52: 79% of the pregnant women. (b) Part 96, whole 240: 40% of the tests were positive. (c) Part 57, whole 60: 95% coverage with Penta 1; three children have not had any vaccine yet.
::

::check
? 18 of 24 women were tested for HIV. How many per cent is this?
* 75%
- 18%
- 133%
> 18 ÷ 24 = 0.75.

? A coverage of 112% comes out. What is the most likely reason?
* The estimated number of children is too low, or children from other areas came
- More than all children were vaccinated twice
- The vaccine was especially good
> Check the whole, that is, the denominator.
::

::summary
- Percentage = part ÷ whole × 100.
- Say every percentage with "of": of whom, of what?
- Coverage: the whole is everybody who needs the service, also those who do not come.
- Turn the number round: how many people are missing?
::

::read who-general, who-red, path-dl

@lesson Drop-out, rates and a fair comparison | 35 | Drop-out; Rates; Comparison; Small numbers
obj:
- Calculate a drop-out rate
- Compare two places of different size
- Be careful with small numbers

### Who began and did not finish?
Some services need several visits: three doses of Penta, eight antenatal contacts, six months of TB treatment. The **drop-out rate** shows how many people are lost on the way.

**Drop-out = (began − finished) ÷ began × 100**

In Mandi 40 children received Penta 1, and 29 received Penta 3. 40 − 29 = 11. 11 ÷ 40 = 0.275, that is **28%**. More than one child in four was lost on the way.

Coverage and drop-out answer different questions, and they need different actions:

| | Drop-out is low | Drop-out is high |
|---|---|---|
| **Many begin** | Good: go on | People come and do not return: ask about waiting times, reminders, how they are treated, stock-outs |
| **Few begin** | People who come stay; the others do not reach you: outreach, distance, information | Both problems at the same time |

In many countries a drop-out above 10% is a sign to act. Look into your national guideline.

A **negative** drop-out (more children with Penta 3 than with Penta 1) is not a success. In a whole year it usually means that data is missing or was counted twice.

### Large and small places
Kora had 96 cases of malaria in October, and Mandi had 41. Is Kora worse? In the area of Kora live 12,400 people, and in the area of Mandi 3,100. Calculate the cases **per 1,000 people**:

- Kora: 96 ÷ 12,400 × 1,000 = **7.7 per 1,000**
- Mandi: 41 ÷ 3,100 × 1,000 = **13.2 per 1,000**

Mandi is hit harder, although the number is smaller. A **rate** makes places of different size comparable. For orders you still need the number: Kora needs more tests than Mandi.

### Compare like with like
A comparison is fair only if four things are the same: the **time** (a month with a month, and not with a quarter), the **group** (children under one with children under one), the **definition** (confirmed cases with confirmed cases) and the **completeness** (are all the reports there?). For illnesses with a season, compare October with October of last year, and not with April.

### Small numbers jump
In Bira there were 2 deliveries in August and 4 in September: "100% more!" It is chance. With numbers below about 20, percentages jump up and down without a reason. Then speak about the people and not about the per cent, or take a longer time.

::steps Compare two health posts fairly
1. Write the question: more people ill, or a higher risk?
2. Take the same month, the same group and the same definition.
3. Check whether both have sent complete reports.
4. Look up the population of both areas.
5. Number ÷ population × 1,000.
6. Are the numbers small? Then take six or twelve months together.
7. Write one sentence with both facts: the number and the rate.
::

::example Two villages, two answers
Mandi and Sefa both have a low coverage with Penta 3: 64% and 74%. The team plans the same outreach for both. The midwife calculates the drop-out: 28% in Mandi, 7% in Sefa. In Mandi the children come once and then stay away, because the session always falls on the market day. In Sefa eight children never came, because the river divides the village. Mandi gets another day, and Sefa gets a boat. Same number, different help.
::

::exercise Calculate and decide
Village A: 80 children, 76 with Penta 1, 55 with Penta 3. Village B: 80 children, 50 with Penta 1, 48 with Penta 3. (a) Coverage with Penta 1 and Penta 3? (b) Drop-out? (c) What does each village need?
::answer
(a) A: 95% and 69%. B: 63% and 60%. (b) A: (76 − 55) ÷ 76 = 28%. B: (50 − 48) ÷ 50 = 4%. (c) A: children begin and do not return, so reminders, other times, and a talk with the mothers. B: 30 children never begin, so outreach and visits to the houses.
::

::check
? 50 women began antenatal care, 35 came to the fourth visit. What is the drop-out?
* 30%
- 70%
- 15%
> 50 − 35 = 15, and 15 ÷ 50 = 30%.

? Lako has 60 cases among 6,000 people, Sefa has 30 cases among 1,500 people. Where is the rate higher?
* In Sefa: 20 per 1,000 compared with 10 per 1,000
- In Lako, because 60 is more than 30
- It is the same in both
> 30 ÷ 1,500 × 1,000 = 20. The smaller number has the higher risk.
::

::summary
- Drop-out = (began − finished) ÷ began.
- Coverage shows whom you do not reach, drop-out shows whom you lose.
- Rates per 1,000 people make places comparable.
- Same time, same group, same definition; be careful with small numbers.
::

::read who-red, who-general, who-rhis

@quiz
? Waiting times in minutes: 5, 7, 6, 8, 64. What is the middle value?
# 7 | 7 minutes | seven
> In order: 5, 6, 7, 8, 64. The value in the middle is 7; the average would be 18.

? 270 children live in the area. 243 have received the measles vaccine. What is the coverage?
* 90%
- 27%
- 81%
- 111%
> 243 ÷ 270 = 0.9.

? In which case is it an outreach problem and not a problem of return visits?
* Few children begin, and nearly all who begin also finish
- Many children begin, and a third does not finish
- All children begin and finish
- Penta 3 is higher than Penta 1
> Low coverage with a low drop-out: the others never reach you.

? Match the number with its whole.
Coverage with Penta 3 == All children under one year in the area
Drop-out from Penta 1 to Penta 3 == Children who received Penta 1
Share of positive malaria tests == All people who were tested
Cases per 1,000 == All people in the area
> The sentence with "of" shows whether you have the right whole.

? Coverage rose from 40% to 60%. Which two sentences are right?
* It rose by 20 percentage points
* It is one and a half times as high as before
- It rose by 20%
- It doubled
> 60 ÷ 40 = 1.5. "From 40 to 60" is the clearest way to say it.

? In a small health post, maternal deaths rose from 1 to 2 in one year. The best headline is "Maternal mortality doubled".
= false
> With such small numbers, chance is large. Each case deserves a careful review.

@module Tables that calculate
A spreadsheet is a patient helper: it adds, compares and finds mistakes, if the table is built well.

@lesson A clean table | 30 | Spreadsheet basics; Tidy data; Data types
obj:
- Name cell, row, column and range
- Build a table that a computer can use
- Recognise habits that make tables useless

### Rows, columns, cells
A **spreadsheet** is a sheet with boxes. The columns have letters, and the rows have numbers. A box is called a **cell** and has a name, as in a game of battleships: **B3** is column B, row 3. **B2:B7** means all the cells from B2 to B7. This is a **range**.

A cell holds a text, a number, a date or a formula. The spreadsheet puts numbers on the right side and text on the left side by itself. If a number stands on the left, the program takes it for a text and cannot add it.

### Five rules for a clean table
1. **One line per thing.** One village, one month or one person per line.
2. **One column per property.** "Under 5" and "5 and older" are two columns, not one cell with "120/210".
3. **One heading in the first line**, short and clear, with the unit: "Weight (kg)".
4. **One value per cell.** Only the number, without "kg", "about" or "?". Remarks get an own column.
5. **No gaps and no decoration.** No empty lines in between, no merged cells, no totals in the middle of the data.

| Village | Month | Penta 1 | Penta 3 | Remark |
|---|---|---|---|---|
| Kora | 2026-10 | 112 | 104 | |
| Mandi | 2026-10 | 40 | 29 | Session cancelled on 12 October |
| Duma | 2026-10 | 57 | 55 | |

This table looks simple, and this is its strength. The computer can sort it, filter it, add it up and draw it.

### Habits that cost time
- **Colours as information:** "Red means late." The computer cannot count red. Write "late" in a column.
- **One sheet per month:** twelve sheets cannot be compared easily. Write the month into a column, and keep one long table.
- **Different spelling:** "Mandi", "mandi HP" and "Mandy" are three places for the computer.
- **Typed totals:** when a value changes, the total stays wrong. Use a formula.
- **Names of patients** in a table for the district: totals are enough.

### Keep the original
Never work in the only copy. Save the original with the word `original` in the name, and calculate in a second file.

::steps Build a table for your service
1. Write on paper: what is one line? One month, one village or one day?
2. Write the headings: at most eight columns, each with a unit.
3. Open a new spreadsheet and save it with a good name.
4. Type the headings in line 1.
5. Enter the data, line by line. Use Tab for the next cell and Enter for the next line.
6. Look at the sides: do all numbers stand on the right?
7. Fix the first line, so that it stays visible: View › Freeze.
::

::example The beautiful table that could not calculate
A supervisor receives a table with coloured fields, two lines of headings, merged cells for the districts, and numbers such as "approx. 40" and "12 (late)". It looks good on paper. The sum of the column is 0, because the program finds only texts. A clerk needs a morning to make a clean table out of it. The next month he sends every facility an empty table with four columns.
::

::exercise Repair the table
A line says: "Kora/Mandi | Oct + Nov | 112/40 (Mandi without 12.10.) | about 104". What is wrong, and what does it look like in a clean table?
::answer
Two places, two months and several values stand in one cell, and "about" is not a number. Clean: one line for each place and month, columns for village, month, Penta 1, Penta 3 and remark. The two months must be counted separately in the register.
::

::check
? Which cell belongs to column C and row 5?
* C5
- 5C
- CC5
> First the letter of the column, then the number of the row.

? A number stands on the left side of the cell, and the sum ignores it. Why?
* The program has read it as a text, for example because of "kg" or a space
- The number is too small
- The column is too wide
> Write only the number, and the unit in the heading.
::

::summary
- Cell, row, column and range have simple names: B3, B2:B7.
- One line per thing, one column per property, one value per cell.
- No colours as information, no merged cells, no typed totals.
- Keep an original and calculate in a copy.
::

::read libreoffice, who-general, path-dl

@lesson Let the computer calculate | 40 | Formulas; Functions; Copy down
obj:
- Write a formula with cell names
- Use the functions for sum, average, lowest and highest value
- Copy a formula down, and understand error messages

### Every formula begins with =
The sign **=** tells the spreadsheet: calculate this. Then you use the **names of the cells**, and not the numbers themselves:

`=B2+C2` adds the values in B2 and C2.

Why not simply `=120+210`? Because then the result stays the same when somebody corrects the 120. With names the result changes by itself. This is the whole magic of a spreadsheet.

| Sign | Means | Example |
|---|---|---|
| + and - | plus and minus | `=C2-D2` |
| * | times | `=B2*12` |
| / | divided by | `=D2/B2` |
| ( ) | calculate this first | `=(C2-D2)/C2` |

### Four functions for every day
| Function | Example | French name |
|---|---|---|
| Sum | `=SUM(B2:B7)` | SOMME |
| Average | `=AVERAGE(B2:B7)` | MOYENNE |
| Lowest value | `=MIN(B2:B7)` | MIN |
| Highest value | `=MAX(B2:B7)` | MAX |

The colon means "from … to". In many countries the parts of a function are separated by a semicolon and not by a comma. The program shows you the right sign while you type.

### Copy down
You write a formula once. Then you pull the small square at the bottom right corner of the cell downwards. In the next line `=B2+C2` becomes `=B3+C3`. The names move along.

Sometimes a name must **not** move, for example the target in cell H1. Then write dollar signs: `=D2/$H$1`. The dollar sign means "stay here".

### When something strange appears
| Sign | Meaning | What to do |
|---|---|---|
| `#DIV/0!` | Division by zero or by an empty cell | Is the whole missing? |
| `#NAME?` | The name of the function is unknown | Check the spelling and the language |
| `#VALUE!` | A text stands where a number should be | Look for "kg" or a space |
| `#####` | The column is too narrow | Make it wider |

An error message is a help. A formula with a wrong result and without a message is more dangerous. So check one line by hand.

::steps Calculate totals and copy them down
1. Click in cell D2.
2. Type `=`, click on B2, type `+`, click on C2, and press Enter.
3. Click on D2 again. In the line above the table you see the formula, in the cell the result.
4. Pull the small square down to the last line.
5. Click on D5. Does the formula say B5 + C5?
6. Write `=SUM(D2:D7)` under the column.
7. Check: calculate one line with the calculator.
::

::lab dl-sheet-first

::example The total that did not move
Every month a clerk typed the total by hand: 2,105. In August somebody corrected April from 98 to 189, because a page had been forgotten. The total stayed at 2,105, and nobody noticed. The order for medicine was too small. Now `=SUM(...)` stands in this cell. Since then the total has always been right, also when April changes.
::

::check
? What must stand at the beginning of every formula?
* The sign =
- The word SUM
- A letter
> Without = the program sees only a text.

? In D2 stands =B2+C2. You copy it to D9. What stands there?
* =B9+C9
- =B2+C2
- =D2+D9
> The names of the cells move along with the formula.
::

::summary
- A formula begins with = and uses the names of cells.
- SUM, AVERAGE, MIN and MAX are enough for most reports.
- Copy down moves the names; a dollar sign holds them.
- Read error messages, and check one line by hand.
::

::read libreoffice, path-dl

@lesson Percentages, sorting and finding errors | 40 | Percentages; Sort and filter; Error checking
obj:
- Calculate coverage and drop-out with formulas
- Sort and filter a table
- Find typical errors in a table

### Percentages in a spreadsheet
Coverage is the part divided by the whole: `=D2/B2`. The cell shows 0.8667. Now click on the button **%**, and it shows 87%. The button changes only the look. **Do not multiply by 100 as well**, or you get 8667%.

Drop-out needs brackets: `=(C2-D2)/C2`. Without brackets the program divides first and calculates something else.

### The average of percentages is a trap
Kora has 87% of 120 children, and Sefa has 74% of 38 children. What is the coverage of both together? It is not (87 + 74) ÷ 2 = 80.5%. Add the children and the doses first: (104 + 28) ÷ (120 + 38) = 132 ÷ 158 = **84%**. Large places count more, and rightly so.

### Sort and filter
**Sort** brings order: mark the whole table, then choose Data › Sort, for example by drop-out, the largest first. The village with the greatest problem stands at the top. Always sort the **whole** table. If you sort only one column, the values belong to other villages afterwards, and nobody can repair it.

**Filter** shows only some lines: Data › Filter, then for example only "Mandi" or only values under 80%. The other lines are hidden and not deleted.

### Find errors before others do
| Check | How | What it finds |
|---|---|---|
| Lowest and highest value | `=MIN(...)`, `=MAX(...)` | 1,120 instead of 112; minus values |
| Count | `=COUNT(...)` | Missing months, numbers that are texts |
| Order | Penta 3 larger than Penta 1? | Exchanged columns |
| Sum in two ways | Rows and columns | A forgotten line |
| Two sources | Table and register | Copying mistakes |

Colours can help you here: with "conditional formatting" the program colours all values below 80% by itself. This colour comes from a rule, and so it is always right.

::steps From raw numbers to a priority list
1. Save a copy of the original.
2. Add the columns "Coverage" and "Drop-out".
3. Write the formula in the first line, choose %, and copy it down.
4. Check: is a value above 100% or below 0%?
5. Add up the numbers, and calculate the total coverage from the totals.
6. Sort the whole table by the number of missing children, the largest first.
7. Write one sentence for each of the first three lines: what is probably the reason?
::

::lab dl-sheet-coverage

::example Sorted too quickly
Paul marks only the column "Drop-out" and sorts it. It looks good: 28%, 7%, 7%, 4%. But the names of the villages have stayed where they were, and now Kora has the 28% of Mandi. The team visits the wrong village. Since then Paul has always marked the whole table before sorting, and he compares one line with the original afterwards.
::

::exercise Find the errors
Five lines, Penta 1 and Penta 3: Kora 112 / 104; Mandi 40 / 29; Duma 57 / 550; Sefa 30 / 28; Bira 25 / 31. Which two lines are suspicious, and what could be behind them?
::answer
Duma: 550 cannot be right with 57 first doses, probably 55 with one zero too many. Bira: more third than first doses. In one single month this is possible with small numbers, for example after a stock-out; over a whole year it is a sign of missing or exchanged data. Look into the register for both.
::

::check
? The cell shows 0.72, and you want to see 72%. What do you do?
* Click on the button %
- Multiply by 100 and then click on the button %
- Type "72%" as a text
> The button changes the look, and the value stays right.

? Two villages have coverages of 90% (200 children) and 50% (20 children). What is the coverage of both together?
* About 86%
- 70%
- 140%
> 180 + 10 = 190 children, and 190 ÷ 220 = 86%.
::

::summary
- Divide, then use the button %, and do not multiply by 100.
- Calculate the total coverage from the totals, not from the percentages.
- Always sort the whole table.
- Check lowest, highest, count and order before you send.
::

::read libreoffice, who-general, who-red

@quiz
? Which table can a computer use best?
* One heading, one line per village and month, one value per cell
- Coloured fields and merged cells
- One sheet for each day
- Numbers with units such as "12 kg" in the cell
> Simple tables can be sorted, filtered and added.

? You want the sum of the cells from C2 to C13. Which formula is right?
* =SUM(C2:C13)
- =C2+C13
- SUM(C2:C13)
- =SUM(C2,C13)
> The colon means "from … to". C2,C13 would add only two cells.

? The formula =(C5-D5)/C5 is in cell F5. What does it calculate, if C is Penta 1 and D is Penta 3?
* The drop-out rate
- The coverage
- The average
- The number of children in the area
> Those who began minus those who finished, divided by those who began.

? Match the error message with its reason.
#DIV/0! == Division by zero or by an empty cell
#NAME? == Unknown name of a function
#VALUE! == A text stands where a number is needed
##### == The column is too narrow
> An error message tells you where to look.

? What happens if you sort only one column of a table?
* The values no longer belong to the right lines
- The table becomes larger
- Nothing, this is the normal way
- The formulas are deleted
> Always mark the whole table.

? Why do you write =D2/$H$1 with dollar signs?
* H1 must stay the same when the formula is copied down
- H1 contains money
- The result is then a percentage
- The cell is protected with a password
> The dollar sign holds the name of the cell.

@module Charts and messages
A chart is a sentence without words. First you learn to read this sentence, and then to write it.

@lesson Read a chart without being misled | 35 | Data visualisation; Critical reading
obj:
- Read a chart in five steps
- Recognise a cut axis and other traps
- Say what a chart does not show

### Five steps
1. **Title:** what is it about, where, when?
2. **Axes:** what stands at the bottom, what at the side? Which unit? Where does the scale begin?
3. **Legend:** what does each colour mean?
4. **Shape:** does it rise, fall, stay the same? What is highest, what is lowest?
5. **Question:** what is strange, and what is missing?

Practise it with this chart. Read it aloud to a colleague before you go on.

::diagram line | Malaria tests and confirmed cases, Kora Health Centre, 2026 (invented data)
x: May | Jun | Jul | Aug | Sep | Oct
Tests done: 88 | 102 | 141 | 167 | 121 | 240
Confirmed cases: 21 | 27 | 45 | 61 | 48 | 96
unit: persons per month
::

Both lines rise until August, fall in September, and are highest in October. It is important that the tests rise as well. If you test more, you find more. So look at the share: 61 of 167 in August is 37%, and 96 of 240 in October is 40%. The share has hardly changed. It is the number of sick people that has doubled since September.

### Traps
**The cut axis.** Both of these charts show the same three numbers. In the second one the axis begins at 85 and not at 0. A small difference looks like a mountain.

::diagram bar | The same numbers on a full axis: nearly the same
x: Kora | Lako | Tamba
Coverage: 92 | 88 | 90
percent: yes
max: 100
::

::diagram bar | The same numbers on an axis that begins at 85: a wrong impression
x: Kora | Lako | Tamba
Coverage: 92 | 88 | 90
percent: yes
max: 94
min: 85
::

**The last month.** A line that falls at the end often shows only that reports are still missing.
**Numbers without population.** The largest hospital always has the most cases.
**Pie charts with many pieces.** Nobody can compare eight slices. A bar chart is better.
**Two things that rise together.** Ice cream and drowning both rise in summer. One is not the reason for the other.

### What does a chart not show?
It does not show people who never came. It does not show the reason. And it does not show whether the data is right. So every chart leads to a conversation, and not directly to a decision.

::steps Read a chart in the staff meeting
1. Read the title aloud.
2. Say what stands on both axes, with the unit.
3. Look where the scale begins.
4. Describe the shape in one sentence, with two numbers.
5. Ask: are all reports complete, also for the last month?
6. Ask: what could be the reason, and who knows more about it?
7. Decide what you will check until the next meeting.
::

::example "It has got worse, hasn't it?"
In the meeting a chart shows a sharp fall in deliveries in the last month. The manager wants to talk to the midwives. A clerk asks about the reports: two of five facilities have not sent theirs yet. A week later both arrive, and the line is where it always was. The meeting now has a rule: the last month is drawn only when at least 90% of the reports are there.
::

::exercise What is wrong?
Name the trap: (a) A chart shows "Cases: hospital 900, health post 30" with the title "The hospital is the most dangerous place." (b) The axis begins at 60, and the bar for 64 is twice as long as the one for 62. (c) A pie with eleven pieces. (d) "Since we painted the wall, there are fewer cases of diarrhoea."
::answer
(a) Numbers without the population and without the kind of patients: everybody goes to the hospital with a severe illness. (b) A cut axis. (c) Too many pieces; use bars in order of size. (d) Two things at the same time are not cause and effect.
::

::check
? What do you look at first in a chart?
* The title and the axes with their units
- The colours
- The highest point
> Without a title and a unit, you do not know what rises.

? A line falls sharply in the last month. What do you check first?
* Whether all reports for this month have arrived
- Who is to blame
- Whether the chart can be made more beautiful
> Missing reports look like a fall.
::

::summary
- Title, axes, legend, shape, question: five steps.
- Look where the axis begins.
- The last month is often incomplete.
- A chart shows what, and not why.
::

::read who-general, dhis2-viz

@lesson Make a chart and tell the story | 35 | Charts; Presentation; Data storytelling
obj:
- Choose the right kind of chart for a question
- Make a simple chart in a spreadsheet
- Present a result in three sentences

### One question, one chart
Write the question first. It decides about the chart.

| Question | Chart | Example |
|---|---|---|
| How does it develop over time? | **Line** | Penta 3 per month |
| Which is larger? | **Bars**, in order of size | Coverage of six villages |
| How far are we from the target? | Line or bars **with a target line** | Doses since January |
| Exactly which value? | **Table**, no chart | Stock per medicine |
| What is most important today? | **One large number** | "16 children are missing" |

Do not use a pie if there are more than three pieces, and never use three-dimensional charts. They look modern, and nobody can read them.

### The title is the message
"Penta 3 by month" is a label. "**Since July, fewer children receive Penta 3**" is a message. The reader then knows what to look at. Write the label below in small letters: "Penta 3 doses per month, Mandi, January to October 2026".

### Make it calm
One colour is enough for one series. Use a second, strong colour only for the thing that matters, for example the village that needs help. Write numbers directly on the bars if there are few. Leave out frames, shadows and pictures.

::diagram bar | Mandi and Sefa need help first: children without Penta 3, October 2026 (invented data)
x: Mandi | Kora | Sefa | Duma
Children without Penta 3: 16 | 16 | 10 | 5
horizontal: yes
highlight: Mandi
::

Look closely: Kora also has 16 children without Penta 3, but out of 120, and Mandi out of 45. The chart is right, and the title says more than the chart shows. If the **share** matters, draw the coverage. If the **number of house visits** matters, draw the children. Ask yourself for each chart: does the picture really prove my title?

### Three sentences for the team
1. **What:** "In Mandi 16 of 45 children have not received Penta 3."
2. **Why it matters or what is behind it:** "Eleven of them began and did not come back. The session is always on market day."
3. **What we do:** "From November the session is on Thursday. Halima visits the 11 families by the 15th."

A result without the third sentence is only news. With it, it becomes work.

### Hang it on the wall
A chart that everybody passes works better than a file. Many health centres draw the doses by hand every month on a large sheet. This is not old-fashioned. It is the best dashboard for a team without a computer.

::steps Make a chart in a spreadsheet
1. Write your question on a piece of paper.
2. Mark the heading and the data, without the totals.
3. Choose Insert › Chart, and then line or bars.
4. Delete what nobody needs: shadow, frame, 3D.
5. Write the message as the title, and the label below it.
6. Check that the axis of bars begins at 0, and that the unit is there.
7. Show it to a colleague for five seconds. What has he or she understood?
8. Change it until the answer is your message.
::

::example Five seconds are enough
Amina shows her chart to the guard of the health centre for five seconds. He says: "Many colours." She deletes nine of ten colours, and changes the title from "Data EPI Q3" to "Every fourth child does not come back". She shows it again. He says: "Why don't they come back?" Now the chart is good: it leads to the right question.
::

::exercise Choose the chart
Which chart, or none? (a) Antenatal visits of the last twelve months. (b) The stock of 25 medicines for the order. (c) The coverage of eight villages. (d) For the wall: the doses since January compared with the target.
::answer
(a) Line. (b) Table. (c) Bars in order of size, with a line for the target. (d) A line that rises month by month, with the target as a second line.
::

::check
? Which title helps the reader most?
* Since July, fewer children come back for Penta 3
- Chart 4
- Data EPI 2026
> The message as a title shows what to look at.

? What belongs in the third sentence for the team?
* Who does what, by when
- A thank you to the donor
- Another number
> A result becomes useful through an action.
::

::summary
- First the question, then the kind of chart.
- The title says the message; the label says what, where and when.
- Calm colours, one highlight, the axis of bars begins at 0.
- Three sentences: what, why, what we do.
::

::read dhis2-viz, who-general, path-dl

@quiz
? Which chart shows best whether the antenatal visits rose during the year?
* A line with the months at the bottom
- A pie with twelve pieces
- A list of all women
- A three-dimensional column chart
> Time runs from left to right, and the eye follows the line.

? Two bars look very different, and the values are 95% and 97%. What is probably the reason?
* The axis does not begin at 0
- The data was deleted
- The colours are wrong
- The chart is too large
> Look at the lowest number on the scale.

? Match the question with the chart.
Development over a year == Line
Order of ten villages == Bars, sorted by size
Exact stock of 30 medicines == Table
One message for the entrance == One large number with a short sentence
> The question decides, and not the taste.

? A chart has the title "Malaria". Which three pieces of information are missing?
* The place
* The time
* What exactly is counted, for example confirmed cases per month
- The name of the person who drew it
- The kind of computer
> Without what, where and when nobody can use the chart.

? More tests were done, and more cases were found. What do you look at to judge whether malaria has really increased?
* The share of positive tests, and the number of sick people
- Only the number of tests
- The size of the laboratory
- The colour of the line
> If the share stays the same and far more people come with fever, there is more malaria. If only more tests are done, the share usually falls.

? A good chart also proves the reason for a change.
= false
> It shows what happened. You find the reason with the people on the spot.

@exam
? 60 pregnant women live in the area, 48 came to a first visit, and 30 of them came to the fourth visit. Which two numbers are right?
* 80% of all pregnant women came to a first visit
* The drop-out from the first to the fourth visit is 37.5%
- 62.5% of all pregnant women came to the fourth visit
- The drop-out is 18%
> 48 ÷ 60 = 80%. (48 − 30) ÷ 48 = 37.5%. For the fourth visit it is 30 ÷ 60 = 50%.

? A health post orders 36 doses, because the average is 35.5 per month. Which question should be asked first?
* What was the highest month, and is there a reserve?
- What is the total of the last ten years?
- Is 35.5 a nice number?
- Can the average be rounded down?
> The average is reached only in a normal month.

? The total coverage of the district is calculated from four facilities. How is it done right?
* Add all doses, add all children, then divide
- Take the average of the four percentages
- Take the highest percentage
- Add the four percentages
> Otherwise a small health post would count as much as a hospital.

? You see 0.095 in a cell, and the heading says "Drop-out". How many per cent is this?
# 9.5 | 9.5% | 9.5 % | 9,5 | 9,5%
> 0.095 × 100 = 9.5.

? A table contains the values "12", "15 kg", "about 14" and "13". What does =SUM() show?
* 25, because the program ignores the two texts
- 54
- 0
- The average
> Only 12 and 13 are numbers. A clean table contains only one number per cell.

? A chart compares cases of cholera in a town with 200,000 people and in a village with 2,000 people. What makes the comparison fair?
* Cases per 1,000 or per 100,000 people
- Two different colours
- A longer axis for the village
- Leaving out the town
> The number shows the work, and the rate shows the risk.

? Your drop-out for the whole year is −6%. What do you do?
* Look for missing or double data on both doses
- Celebrate, because it is below 0
- Delete the minus sign
- Order fewer vaccines
> More third than first doses in a year point to a problem with the data, or to children who received the first dose elsewhere.

? Which sentence is a complete message for the team meeting?
* In Mandi 11 children did not come back for Penta 3; from November the session is on Thursday, and Halima visits the families by the 15th
- The drop-out is 28%
- We must do more
- The chart is attached
> What, why, and what we do.

@assignment A page of numbers for my team | 100 | 3
Make one page that your team can use in the next meeting. Use totals of your own service with the agreement of your supervisor, or the invented data set below. No names of patients.

**Invented data for five villages, children under one / Penta 1 / Penta 3:** Kora 120 / 112 / 104; Mandi 45 / 40 / 29; Duma 60 / 57 / 55; Sefa 38 / 30 / 28; Bira 52 / 41 / 33.

1. **Table.** Build a clean table with coverage for Penta 1 and Penta 3, drop-out and the number of children without Penta 3. All the results must come from formulas. Submit the file, or a list of the formulas that you used.
2. **Check.** Write down three checks that you have done, and what they showed.
3. **Chart.** Make one chart with a message as its title, a label, and a correct axis.
4. **Message.** Write three sentences for the team: what, why, what we do, with a person and a date.

Test your chart: show it to a colleague for five seconds, and write down what the colleague understood.

@rubric
- Table and formulas | 35 | Clean structure, right formulas, total coverage from totals
- Checks | 15 | Three sensible checks with a result
- Chart | 25 | Right kind for the question, message as title, axis from 0, unit
- Message | 25 | What, probable reason, action with a person and a date; result of the five-second test

@checklist Before I show a number to others
- I can say each percentage with "of whom" or "of what"
- The total percentage was calculated from the totals
- I have looked at the lowest and the highest value
- Penta 3 is not higher than Penta 1 for the whole year
- The last month is complete, or I say that it is not
- The chart has a message, a label, a unit and an axis from 0
- I know what I propose, who does it, and by when

@trainer
Plan two days. Many participants say: "I am not good at mathematics." Do not begin with formulas. Begin with ten participants in the front of the room: "Seven of you had breakfast. How many out of a hundred would that be?" Percentages with real people are understood in five minutes.

Bring 45 stones or beans for each group, and let them lay out the village of Mandi: 45 children, 40 with Penta 1, 29 with Penta 3. Coverage and drop-out become visible, and nobody confuses the whole any more. Only then go to the calculator, and then to the spreadsheet.

Module 2 needs a computer for two people. If there are not enough, the training spreadsheet in the lab also works on a tablet. Check before the course whether the function names are English or French, and whether the program wants a comma or a semicolon. Typical mistakes: a missing equals sign, multiplying by 100 and the % button, sorting only one column.

Module 3: collect charts from newspapers, reports and the wall of the health centre, and look for traps together. End with the five-second test: each group shows its chart to another group. Praise charts that lead to a good question. Give the results back to the health centres: a page on the wall is worth more than a certificate in the drawer.

@glossary
- Average: the total divided by the number of values; also called mean
- Cell: one box of a spreadsheet, for example B3
- Coverage: the share of the people who received a service among all who need it
- Denominator: the number below the line, the whole
- Drop-out: the share of people who began and did not finish
- Formula: a calculation in a spreadsheet that begins with =
- Median: the value in the middle when all values stand in order
- Numerator: the number above the line, the part
- Percentage point: the difference between two percentages, for example from 60% to 75% is 15 points
- Range: several cells, for example B2:B7
- Rate: a number per 1,000 or per 100,000 people
- Spreadsheet: a program for tables that can calculate
