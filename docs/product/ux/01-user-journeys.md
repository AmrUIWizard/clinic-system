# User Journeys

| | |
|---|---|
| **Phase** | 2 · UX |
| **Version** | 1.1 (Baselined) |
| **Author** | Business Analyst / Designer |
| **Related issue** | #8 |
| **Based on** | [SRS](../analysis/05-software-requirements.md) v1.0 · [TO-BE Process Models](../analysis/02-to-be-processes.md) v1.0 · [Interview notes](../discovery/notes/README.md) |

[← Back to UX](README.md) · [Wireframes](02-wireframes.md) · [▶ Clickable wireframes](https://amruiwizard.github.io/clinic-system/docs/product/ux/prototype/)

---

## 1. Purpose

A **user journey** follows one person through a real situation, step by step, and shows **how they feel** at each step. The process models show *what* happens; journeys show *what it is like* for the person, so the screens can be designed around their hardest moments.

Each journey shows **today (AS-IS, on paper)** and **with the system (TO-BE)**, then lists the screens (`W-xx`, see [Wireframes](02-wireframes.md)) and the design ideas that come from it.

### How to read the journey diagrams

```mermaid
journey
  title Example
  section A phase of the journey
    A step that feels bad: 1: Receptionist
    A neutral step: 3: Receptionist
    A step that feels good: 5: Receptionist
```

| Score | Feeling |
|---|---|
| 5 | Happy, easy |
| 4 | Fine |
| 3 | Neutral |
| 2 | Annoyed, unsure |
| 1 | Stressed, blamed |

## 2. Personas

Fictional people built from the interviews. They represent each user group.

| Persona | Role | Context | Goals | Frustrations today |
|---|---|---|---|---|
| **Nour** | Receptionist | 2 receptionists at one desk; WhatsApp on the phone, landline, walk-ins at the counter, all at once | Book quickly without mistakes; not be blamed | Too much writing; forgets details when interrupted; checks schedules from memory |
| **Salma** | Receptionist Admin | A receptionist who also keeps schedules, leave and settings | Schedules always right; close the day cleanly | Doctors' changes arrive by phone and live in her head |
| **Dr. Hassan** | Doctor (Internal Medicine) | Computer in the room; often uses his phone; a nurse helps him | See who is next; know his earnings during the month | Learns his numbers only at month end; nurse walks to reception to say he is free |
| **Mr. Tarek** | Accountant | Collects cash and the paper list at end of day | Exact totals; know who still owes money | Paper list is often incomplete; partial payments hard to follow |
| **Dr. Amal** | Clinic Owner | Not at the desk all day; wants the big picture | Daily visits and revenue at any time; no bad reviews | Depends on reception to prepare figures, which are often wrong |

## 3. Journeys

| ID | Journey | Persona | Release | Use cases |
|---|---|---|---|---|
| [J-01](#j-01-booking-a-patient-from-whatsapp-while-a-walk-in-waits) | Booking a patient from WhatsApp while a walk-in waits | Nour | R1 | UC-05 |
| [J-02](#j-02-a-doctor-calls-in-late) | A doctor calls in late | Nour | R1 | UC-04, UC-06 |
| [J-03](#j-03-a-patients-visit-from-arrival-to-payment) | A patient's visit, from arrival to payment | Nour, Dr. Hassan | R1 / R2 | UC-08, 09, 14, 15 |
| [J-04](#j-04-closing-the-day) | Closing the day | Nour, Salma, Dr. Hassan | R1 | UC-10 |
| [J-05](#j-05-a-doctors-day) | A doctor's day | Dr. Hassan | R1 / R2 | UC-09, UC-20 |
| [J-06](#j-06-end-of-day-cash-and-month-end) | End-of-day cash and month end | Mr. Tarek | R2 | UC-18, 19, 16 |
| [J-07](#j-07-the-owner-checks-the-business) | The owner checks the business | Dr. Amal | R2 | UC-19, UC-21 |
| [J-08](#j-08-a-doctor-changes-their-schedule) | A doctor changes their schedule | Salma | R1 | UC-03 |

---

### J-01 Booking a patient from WhatsApp while a walk-in waits

**Situation:** 11:00. A patient writes on WhatsApp asking for an orthopedics appointment "tomorrow evening". At the same moment a walk-in arrives at the counter. The other receptionist is on the phone.

**Today (AS-IS)**

```mermaid
journey
  title J-01 Today — paper sheet
  section WhatsApp request
    Reads the message: 3: Nour
    Opens the paper sheet, finds tomorrow: 2: Nour
    Remembers Dr. Mona's hours and break: 2: Nour
    Replies with a time: 3: Nour
  section Interrupted
    Walk-in arrives at the counter: 2: Nour
    Serves the walk-in first: 2: Nour
    Comes back, forgets to write the booking: 1: Nour
  section Later
    Colleague books the same slot: 1: Nour
    Two patients arrive for one slot: 1: Nour, Patient
```

**With the system (TO-BE)**

```mermaid
journey
  title J-01 With the system
  section WhatsApp request
    Reads the message: 3: Nour
    Types the phone number, patient found: 5: Nour
    Picks Orthopedics, Follow-up, tomorrow: 4: Nour
    Sees only free slots: 5: Nour
    Saves, booking visible to everyone: 5: Nour
  section Interrupted
    Walk-in arrives, same screen, today first: 4: Nour
    Colleague cannot take the same slot: 5: Nour
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Search the patient by the WhatsApp phone number | W-03 | One search box; phone or name; show **all** patients on that number (family) |
| 2 | Create the patient if new; tick verbal consent | W-03 | Only 3 required fields; consent tick and channel in the same form |
| 3 | Choose field or doctor, visit type | W-04 | Field first (most requests); visit type sets the duration automatically |
| 4 | See free slots and reply to the patient | W-04 | Show free slots only, grouped by doctor; easy to read out or copy into WhatsApp |
| 5 | Save | W-04 | One click; if the slot was just taken, say so clearly and refresh |
| 6 | Interrupted by a walk-in | W-02, W-04 | Nothing is lost: an unsaved booking stays on screen; walk-in booking shows **today** first |

**Moment that matters:** the interruption. Today the risk is *forgetting to write it down*. With the system, the booking is saved in seconds, and an unfinished booking stays on screen.

---

### J-02 A doctor calls in late

**Situation:** 9:30. Dr. Mona calls: she will be **1 hour late** today. She has 4 patients between 10:00 and 11:00. One of them is already sitting in the waiting area.

**Today (AS-IS)**

```mermaid
journey
  title J-02 Today
  section The call
    Dr. Mona calls, 1 hour late: 2: Nour
    Searches the sheet for her patients: 1: Nour
  section Fixing it
    Finds phone numbers one by one: 1: Nour
    Calls each patient: 2: Nour
    Checks other doctors' sheets for a free slot: 1: Nour
    Explains to the patient already waiting: 1: Nour, Patient
```

**With the system (TO-BE)**

```mermaid
journey
  title J-02 With the system
  section The call
    Records Dr. Mona late until 11 am: 4: Nour
    System lists the 4 affected patients with phones: 5: Nour
  section Fixing it
    Calls each patient from the list: 3: Nour
    System suggests a free orthopedist or earliest slots: 5: Nour
    Patient approves, moved in one click: 4: Nour, Patient
    List is empty, nothing forgotten: 5: Nour
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Record the lateness | W-07 | Doctor, type (late / absent / leaving early), until when — 3 fields |
| 2 | See affected appointments | W-07 | A call list: name, phone, time, "already here" badge, status per row |
| 3 | Resolve each one | W-07 | Per row: **Move to another doctor** (same field, patient approved) or **Reschedule** (earliest slots) or **Not reached** |
| 4 | Done | W-02 | A warning on the home screen while any row is unresolved |

**Moment that matters:** the patient already waiting. The list shows "already here" first, so reception talks to that person immediately.

---

### J-03 A patient's visit, from arrival to payment

**Situation:** A returning, insured patient arrives for a follow-up with Dr. Hassan. After the visit she needs an extra procedure and pays part of it now.

```mermaid
journey
  title J-03 With the system
  section Arrival
    Nour finds today's appointment: 5: Nour
    Checks her in, consent form already signed: 5: Nour
  section Visit fee (R2)
    Insurance company selected, amounts calculated: 5: Nour
    Patient pays, receipt printed: 4: Nour, Patient
  section Visit
    Dr. Hassan sees her in his list: 5: Dr. Hassan
    Marks the visit completed: 4: Dr. Hassan
    Reception sees he is free: 5: Nour
  section Extras (R2)
    Nour enters services from the doctor's list: 3: Nour
    Patient pays 50% and books the next visit: 4: Nour, Patient
    Remaining balance shown, due at next visit: 5: Nour
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Find and check in | W-02, W-06 | Today's list is the home screen; check-in from the row |
| 2 | First visit only: consent form | W-06 | Clear reminder; print and mark signed |
| 3 | Visit fee | W-13 | Show the calculation line by line (price, insurance, coverage, discounts) so reception can explain it |
| 4 | Doctor completes the visit | W-11 | One large button per patient; works on the phone |
| 5 | Extras and split | W-14 | Services from the price list; split only when allowed, with the reason shown when not |
| 6 | Book next visit | W-04 | Opened directly from the payment screen |

**Moment that matters:** explaining the amount to an insured patient. The breakdown (1,000 → 700 → 140) is shown on screen and on the receipt.

---

### J-04 Closing the day

**Situation:** 21:00. The last patient has left. Nour reviews the day with each doctor; Salma does the second check and closes the day.

**Today (AS-IS)**

```mermaid
journey
  title J-04 Today
  section Review
    Goes through the whole paper sheet: 2: Nour
    Marks absent patients: 3: Nour
    Unsure which visits really happened: 1: Nour
```

**With the system (TO-BE)**

```mermaid
journey
  title J-04 With the system
  section Review with doctors
    System lists visits not marked completed: 5: Nour
    Confirms with Dr. Hassan, completes 1 forgotten visit: 4: Nour, Dr. Hassan
  section No-shows
    System lists patients not checked in: 5: Nour
    Marks them No-show: 4: Nour
  section Close
    Salma checks the day again: 4: Salma
    Closes the day: 5: Salma
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Visits not completed | W-08 tab 1 | Grouped by doctor; "Completed — confirmed by doctor" per row |
| 2 | Not checked in | W-08 tab 2 | Select all → No-show; can still check in a late patient first |
| 3 | Unresolved items | W-08 tab 3 | "Not reached" patients from J-02 |
| 4 | Close | W-08 | Only for the Receptionist Admin; disabled with a reason until all tabs are empty |

---

### J-05 A doctor's day

**Situation:** Dr. Hassan starts at 16:00. He wants to know who is next, mark visits done without leaving the room, and check his month so far.

```mermaid
journey
  title J-05 With the system
  section Start
    Opens his daily list on the room computer: 5: Dr. Hassan
  section Each patient
    Sees who has arrived: 5: Dr. Hassan
    Marks the visit completed: 4: Dr. Hassan
    Nurse does it on his account when he is busy: 4: Dr. Hassan
  section End of day
    Confirms a forgotten visit with reception: 3: Dr. Hassan
  section My earnings (R2)
    Opens My earnings on his phone, enters PIN: 4: Dr. Hassan
    Sees visits and share this month: 5: Dr. Hassan
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Daily list | W-11 | Today only; status of each patient (booked, arrived, completed); next patient on top |
| 2 | Complete | W-11 | One button; no undo for the doctor (only the Receptionist Admin) — ask "Are you sure?" |
| 3 | Earnings | W-12 | PIN first; visits and share only (not clinic revenue); day / week / month |
| — | Phone | W-11, W-12 | Same screens fit a phone (360 px) |

---

### J-06 End-of-day cash and month end

**Situation:** Mr. Tarek receives the cash at 21:30 and, at the end of the month, prepares each doctor's share.

**Today (AS-IS)**

```mermaid
journey
  title J-06 Today
  section End of day
    Receives a handwritten list: 2: Mr. Tarek
    Adds it up, total does not match the cash: 1: Mr. Tarek
    Tracks who owes what on paper: 1: Mr. Tarek
  section Month end
    Adds up each doctor's visits by hand: 1: Mr. Tarek
```

**With the system (TO-BE)**

```mermaid
journey
  title J-06 With the system
  section End of day
    Nour enters the counted cash, difference shown: 4: Nour
    Tarek confirms the amount received: 5: Mr. Tarek
  section Ongoing
    Notified of a balance unpaid for 1 year: 3: Mr. Tarek
    Confirms it as bad debt: 4: Mr. Tarek
  section Month end
    Opens revenue per doctor, exports to Excel: 5: Mr. Tarek
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Daily report and cash | W-16 | Expected cash vs. counted cash, difference in red with a reason |
| 2 | Confirm received | W-16 | Only the accountant; one button |
| 3 | Bad debt | W-17 | Notification badge; list with "Confirm bad debt" |
| 4 | Month end | W-17 | Revenue per doctor with share % and share amount; export |

---

### J-07 The owner checks the business

**Situation:** Dr. Amal is not at the clinic. In the evening she wants to know today's visits and revenue, and once she agrees a new share % with a doctor.

```mermaid
journey
  title J-07 With the system
  section Daily check
    Opens the dashboard on her computer: 4: Dr. Amal
    Sees today's visits per branch and doctor: 5: Dr. Amal
  section Settings
    Changes Dr. Karim's share to 25% from next month: 4: Dr. Amal
    Adds a new insurance company with 90% coverage: 4: Dr. Amal
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Owner dashboard | W-25 | On a computer (not needed on a phone). Today first; big numbers (visits, completed, no-shows, utilisation; revenue and outstanding added in R2); then per branch and per doctor |
| 2 | Share % | W-18 | Per doctor, with effective date; history visible |
| 3 | Insurers | W-18 | Name, coverage %, effective date, active |

---

### J-08 A doctor changes their schedule

**Situation:** Dr. Karim will work Sundays instead of Mondays from next month, and takes 3 days of leave next week.

```mermaid
journey
  title J-08 With the system
  section Weekly schedule
    Salma opens Dr. Karim's week: 5: Salma
    Moves Monday's shift to Sunday from 1st of next month: 4: Salma
    System shows total hours, at least 8: 5: Salma
    System lists 6 appointments on the old Mondays: 4: Salma
  section Leave
    Adds 3 days of leave: 5: Salma
    Affected appointments go to the call list: 4: Salma
```

| # | Step | Screen | What the design must do |
|---|---|---|---|
| 1 | Edit week | W-09 | Week grid; shift and break per day; total hours always visible |
| 2 | Under 8 hours | W-09 | Blocked for the standing schedule; one-week exception needs a reason |
| 3 | Affected appointments | W-07 | Same call list as J-02 |

## 4. Design principles from the journeys

| # | Principle | Comes from | Applied in |
|---|---|---|---|
| P1 | **Today is the home screen** for reception: doctors, their status, and the day's appointments | J-01, J-03 | W-02 |
| P2 | **Search by phone first**, show all patients on that number | J-01 | W-03 |
| P3 | **Show only what is possible:** free slots only, buttons only for allowed actions, with the reason when something is blocked | J-01, J-03, J-04 | W-04, W-05, W-14 |
| P4 | **Nothing gets lost when interrupted:** unfinished work stays on screen; open problems stay visible until solved | J-01, J-02 | W-02, W-07 |
| P5 | **Lists of things to do**, not reports to read: affected appointments, end-of-day items | J-02, J-04 | W-07, W-08 |
| P6 | **Explain money line by line** on screen and on the receipt | J-03 | W-13, W-14, W-20 |
| P7 | **Few fields, big buttons** — non-technical users, busy desk | All | All |
| P8 | **Arabic first, right-to-left**, with an English switch | SRS BRQ-26 | All |
| P9 | **Doctor screens work on a phone** | J-05 | W-11, W-12 |

## 5. Usability check plan

Run with both receptionists on the [clickable wireframes](02-wireframes.md). Results go in [Usability Check](03-usability-check.md). Exit criterion of M2: receptionists complete the key tasks **without help**.

| Task | Journey | Success when |
|---|---|---|
| T1 Book a returning patient for orthopedics tomorrow evening | J-01 | Done in ≤ 60 s without help (NFR-USE-02) |
| T2 Book a new walk-in patient for today | J-01 | Done without help; consent ticked |
| T3 Dr. Mona is 1 hour late — handle her 4 patients | J-02 | All 4 resolved; patient already waiting handled first |
| T4 Check in an insured patient and take the visit fee | J-03 | Correct amount; receipt printed |
| T5 Close the day with 1 forgotten visit and 2 no-shows | J-04 | Day closed by the Receptionist Admin |

For each task record: completed (yes / with help / no), time, errors, and what the user said. Findings go into a new version of the wireframes.

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-05 | Initial personas, journeys J-01 … J-08, design principles, usability check plan | #8 | — |
| 1.0 | 2026-12-06 | Baselined: journeys confirmed by the usability check (all tasks T1 … T5 done without help) | #8 | Clinic owner |
| 1.1 | 2026-12-07 | J-07: the owner uses the dashboard (W-25, R1) on her computer; not needed on a phone. Journey diagrams fixed so they display (semicolons in step text broke them) | #49 | Clinic owner |
