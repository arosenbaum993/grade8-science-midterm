# Grade 8 Science: January Midterm Benchmark

A fixed-form benchmark (35 items, 43 points) over every Grade 8 standard taught before Unit 6. Motion and Force (S8P3) is left out on purpose.

- **Teacher page:** `teacher.html`
- **Students:** open the link the teacher page makes
- **Answer key:** `answer-key.md`, or print it from the teacher page (Bank map and printing)

## What is on the form

| Section | Standards | Items | Points |
| --- | --- | --- | --- |
| 1. Energy | S8P2.a to d | 7 | 9 |
| 2. Electricity and Magnetism | S8P5.a to c | 6 | 7 |
| 3. Waves | S8P4.a to g | 10 | 12 |
| 4. Matter | S8P1.a to f | 12 | 15 |

Weighting follows the state percentages on the Grade 8 curriculum map, with Motion removed: Matter is the biggest share, then Waves, Energy, and Electricity and Magnetism. Every element has at least one item. DOK mix by points: about 12% DOK 1, 60% DOK 2, 28% DOK 3.

Matter Part 2 runs until February 4, so some S8P1 items (mixtures, properties, changes, conservation) may cover content students have not finished yet. Read the Matter scores with that in mind.

## How it is different from the quiz banks

- **Fixed form.** Every student gets the same 35 questions in the same order, so results compare across class periods. The teacher sets only the title, what students see afterward, and an optional time limit.
- **Results by domain.** The results page adds a "By domain" bar for Energy, Electricity and Magnetism, Waves, and Matter. The student table shows one column per domain.
- Answer choices are not shuffled, so the printed key matches every student's screen.

## Setup (one time)

Same steps as the Matter and Motion and Force banks, with its **own** Google Sheet:

1. Make a Google Sheet named "Grade 8 Science Midterm Results".
2. Extensions > Apps Script. Paste all of `Code.gs`. Save.
3. Project Settings > Script Properties > add `TEACHER_PASSCODE` with a passcode only you know.
4. Deploy > New deployment > Web app. Execute as **Me**, access **Anyone**. Copy the `/exec` URL.
5. Paste the URL into `config.js` after `SCRIPT_URL:` and commit.
6. Reload `teacher.html`. The badge must say **Results save to your Google Sheet**.

## Giving the benchmark

1. Open `teacher.html`. Choose what students see after submitting (for a benchmark, "Score and topics only" or "Nothing" keeps the items private for the March review).
2. Click **Create student link**, then **Try it as a student** once, then **Copy link**. Post it in Google Classroom as a **Material**.
3. Afterward: **2. Student results** > passcode > **Load my assessments**.

Copy/paste blocking and page-leave logging are on, the same as in the other banks. They are speed bumps, not a lock.
