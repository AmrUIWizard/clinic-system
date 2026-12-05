# Wireframes

| | |
|---|---|
| **Phase** | 2 · UX |
| **Version** | 0.1 (Draft) |
| **Author** | Business Analyst / Designer |
| **Related issue** | #8 |
| **Based on** | [User Journeys](01-user-journeys.md) v0.1 · [SRS](../analysis/05-software-requirements.md) v1.0 |

[← Back to UX](README.md) · [User journeys](01-user-journeys.md)

---

## 1. Purpose and conventions

**Low-fidelity wireframes:** they fix **what is on each screen and how screens connect**, not colours, fonts or exact sizes. The visual design and the clickable prototype are built from them.

Wireframes are drawn in **English, left-to-right**. The real screens are **Arabic first, mirrored right-to-left** (menu on the right, text right-aligned), with an English switch (P8, NFR-USE-03). Numbers, phone numbers and times stay left-to-right inside Arabic text.

### Legend

| Symbol | Meaning |
|---|---|
| `[ Save ]` | Button |
| `[ Save ]*` | Main button of the screen |
| `[__________]` | Text field |
| `[Orthopedics v]` | Drop-down list |
| `( ) / (o)` | Option, not chosen / chosen |
| `[ ] / [x]` | Tick box, not ticked / ticked |
| `< Tab >` | Tab; the chosen one is `<< Tab >>` |
| `(!)` | Warning or blocked action, with the reason |
| `...` | More rows of the same kind |
| `R2` | Element shown only from Release 2 |

## 2. App frame

Every screen after sign-in sits in the same frame. The menu depends on the role (SRS §2.2).

```
+---------------------------------------------------------------------------+
| Clinic Name - Main branch     [Search patient by phone or name____]  AR|EN|
|                                                     Nour (Receptionist) v |
+---------------+-----------------------------------------------------------+
| Today         |                                                           |
| Book          |                                                           |
| Patients      |                 << screen content >>                      |
| Doctor late / |                                                           |
|   absent  (2) |                                                           |
| End of day    |                                                           |
| ------------- |                                                           |
| Payments   R2 |                                                           |
| Settings  *   |                                                           |
+---------------+-----------------------------------------------------------+
  * Settings only for the Receptionist Admin and the Owner
  (2) = number of unresolved items
```

| Role | Menu |
|---|---|
| Receptionist | Today · Book · Patients · Doctor late / absent · End of day · Payments (R2) |
| Receptionist Admin | Same + Doctors & schedules · Accounts · Price list (R2) · Audit trail |
| Doctor | My day · My earnings (R2) |
| Accountant | Daily cash · Reports · Balances |
| Owner | Reports · Doctors' share % · Insurance companies · Accounts · Audit trail |

## 3. Screen map

```mermaid
flowchart LR
  W01["W-01 Sign in"] --> W02["W-02 Today"]
  W02 --> W03["W-03 Find / create patient"]
  W03 --> W04["W-04 Book"]
  W02 --> W05["W-05 Appointment"]
  W05 --> W04
  W05 --> W06["W-06 Check-in"]
  W06 --> W13["W-13 Visit fee (R2)"]
  W13 --> W14["W-14 Extras / split (R2)"]
  W14 --> W04
  W02 --> W07["W-07 Doctor late / absent"]
  W02 --> W08["W-08 End of day"]
  W09["W-09 Doctor schedule"] --> W07
  W01 --> W11["W-11 Doctor: My day"]
  W11 --> W12["W-12 My earnings (R2)"]
  W01 --> W16["W-16 Daily cash (R2)"]
  W01 --> W17["W-17 Reports (R2)"]
  W17 --> W18["W-18 Owner settings (R2)"]
```

## 4. Screen list

| ID | Screen | Users | Release | Use cases | Journeys |
|---|---|---|---|---|---|
| [W-01](#w-01-sign-in) | Sign in | All | R1 | UC-01 | — |
| [W-02](#w-02-today-reception-home) | Today (reception home) | Receptionists | R1 | UC-05, 08 | J-01, 03 |
| [W-03](#w-03-find-or-create-patient) | Find or create patient | Receptionists | R1 | UC-05 | J-01 |
| [W-04](#w-04-book-an-appointment) | Book an appointment | Receptionists | R1 | UC-05, 06 | J-01, 03 |
| [W-05](#w-05-appointment-details) | Appointment details | Receptionists | R1 | UC-06, 07 | — |
| [W-06](#w-06-check-in) | Check-in | Receptionists | R1 | UC-08 | J-03 |
| [W-07](#w-07-doctor-late-or-absent) | Doctor late or absent + call list | Receptionists | R1 | UC-04 | J-02, 08 |
| [W-08](#w-08-end-of-day-review) | End-of-day review | Receptionists, Receptionist Admin | R1 | UC-10 | J-04 |
| [W-09](#w-09-doctor-schedule) | Doctor schedule | Receptionist Admin | R1 | UC-03 | J-08 |
| [W-10](#w-10-accounts) | Accounts | Receptionist Admin, Owner | R1 | UC-02 | — |
| [W-11](#w-11-doctor-my-day) | Doctor: My day (computer and phone) | Doctor | R1 | UC-09 | J-05 |
| [W-12](#w-12-doctor-my-earnings) | Doctor: My earnings | Doctor | R2 | UC-20 | J-05 |
| [W-13](#w-13-visit-fee-at-check-in) | Visit fee at check-in | Receptionists | R2 | UC-14 | J-03 |
| [W-14](#w-14-extra-charges-and-split-payment) | Extra charges and split payment | Receptionists | R2 | UC-15, 16 | J-03 |
| [W-15](#w-15-refund-or-correct-a-payment) | Refund or correct a payment | Receptionist Admin | R2 | UC-17 | — |
| [W-16](#w-16-daily-cash) | Daily cash | Receptionists, Accountant | R2 | UC-18 | J-06 |
| [W-17](#w-17-reports) | Reports | Accountant, Owner | R2 | UC-19 | J-06, 07 |
| [W-18](#w-18-owner-settings-doctors-share-and-insurance-companies) | Owner settings: share % and insurers | Owner | R2 | UC-21 | J-07 |
| [W-19](#w-19-price-list) | Price list | Receptionist Admin | R2 | UC-13 | — |
| [W-20](#w-20-printouts) | Printouts: receipt, consent form, paper fallback list | — | R1 / R2 | — | J-03 |

---

## 5. Release 1 screens

### W-01 Sign in

```
+-----------------------------------------------+
|                 Clinic Name                   |
|                                    AR | EN    |
|  Email     [_______________________________]  |
|  Password  [_______________________________]  |
|                                               |
|                [ Sign in ]*                   |
|                                               |
|            Forgot password?                   |
+-----------------------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Error | "Email or password is wrong" — never says which | UC-01 E1 |
| Lock | After 5 failures: "Try again in 15 minutes" | NFR-SEC-03 |
| AR / EN | Remembered for the user | FR-USR-04 |

### W-02 Today (reception home)

The receptionists' main screen: all doctors of today side by side, live.

```
+---------------------------------------------------------------------------+
| Today, Sat 12 Dec            [ + Book ]*  [ + Walk-in ]                   |
| (!) 2 appointments affected by Dr. Mona's lateness - [ Open call list ]   |
+-------------------------+------------------------+------------------------+
| Dr. Hassan              | Dr. Mona               | Dr. Karim              |
| Internal Medicine       | Orthopedics            | Dentistry              |
| Status: WITH PATIENT    | Status: LATE until 11  | Status: FREE           |
+-------------------------+------------------------+------------------------+
| 16:00 Mariam Adel    FU | 10:00 Omar Saleh   (!) | 16:00 Laila Fathy    N |
|       COMPLETED         |       BOOKED - call    |       ARRIVED          |
| 16:15 Youssef Ali    FU | 10:15 Hana Mostafa (!) | 16:30 -- free --       |
|       ARRIVED           |       ALREADY HERE     |                        |
| 16:30 -- break --       | 11:00 Ali Nabil     N  | 17:00 Samir Zaki     P |
| 17:00 Rania Samy      N |       BOOKED           |       BOOKED  (60 min) |
|       BOOKED            | ...                    | ...                    |
+-------------------------+------------------------+------------------------+
  N = New  FU = Follow-up  P = Procedure
```

| Element | Behaviour | Ref |
|---|---|---|
| Doctor status | FREE / WITH PATIENT / LATE / ABSENT / ON BREAK; updates within 5 s when the doctor completes a visit | FR-ATT-04, FR-BKG-05 |
| Click an appointment | Opens W-05 | — |
| Click a free row | Opens W-04 with doctor and time filled in | FR-BKG-03 |
| Warning bar | Shown while affected appointments are unresolved | P4 |
| R2 | Balance badge on patients who owe money | FR-PAY-07 |

### W-03 Find or create patient

```
+---------------------------------------------------------------------------+
| Find patient   [ 0100 123 4567_______________ ]  (phone or name)          |
|                                                                           |
| 2 patients use this number                                                |
| +-----------------------------------------------------------------------+ |
| | (o) Mariam Adel     0100 123 4567  Insured: Yes   Last visit 02 Dec   | |
| | ( ) Adel Mahmoud    0100 123 4567  Insured: No    Last visit 15 Nov   | |
| |                                      R2: Owes 300 EGP, due 14 Dec      ||
| +-----------------------------------------------------------------------+ |
|                                  [ + New patient ]   [ Continue ]*        |
+---------------------------------------------------------------------------+

New patient
+---------------------------------------------------------------------------+
| Name        [______________________________]                              |
| Phone       [ 0100 123 4567 _______________]                              |
| Insured     (o) No   ( ) Yes                                              |
|                                                                           |
| [x] Patient was told their data is stored and agreed                      |
|     Channel  [WhatsApp v]                                                 |
|                                                                           |
|                                       [ Cancel ]   [ Save and book ]*     |
+---------------------------------------------------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Search | Starts after 3 characters; ≤ 1 s | FR-BKG-02, NFR-PRF-01 |
| Same phone | All patients on the number are listed | BR-BKG-08 |
| Consent | Required to save a new patient | FR-DPR-01 |

### W-04 Book an appointment

```
+---------------------------------------------------------------------------+
| Book for: Mariam Adel  0100 123 4567                                      |
|                                                                           |
| Book by   (o) Field [Orthopedics v]     ( ) Doctor [Any v]                |
| Visit     (o) New 30 min  ( ) Follow-up 15 min  ( ) Procedure 30 min      |
|           Procedure longer on doctor's request: [ 30 v ] min              |
| Date      [< Sat 12 Dec >]  [ Today ] [ Tomorrow ] [ Pick date ]          |
|                                                                           |
| Free slots - Orthopedics                                                  |
| +-----------------------------------------------------------------------+ |
| | Dr. Mona   [11:00] [11:30] [12:30] [18:00] [18:30]                     ||
| | Dr. Tamer  [16:00] [16:30] [19:00]                                     ||
| +-----------------------------------------------------------------------+ |
|                                                                           |
| Chosen:  Dr. Mona - Sat 12 Dec - 18:00 - New (30 min)                     |
|                                   [ Copy for WhatsApp ]   [ Book ]*       |
+---------------------------------------------------------------------------+

If the slot was taken meanwhile:
+---------------------------------------------------------------------------+
| (!) 18:00 was just booked by another user. Free slots are updated.        |
|     Please choose another time.                                           |
+---------------------------------------------------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Free slots | Only slots that fit the duration, inside schedules, outside breaks and unavailability | FR-BKG-03 |
| Walk-in | Opened from "+ Walk-in": date fixed to today first | FR-BKG-07 |
| Copy for WhatsApp | Copies "Dr. Mona, Sat 12 Dec, 18:00" to paste in the chat | J-01 step 4 |
| Conflict | Refused at save, no override | FR-BKG-04 |
| Reschedule | Same screen, titled "Reschedule", old time shown | UC-06 |

### W-05 Appointment details

```
+---------------------------------------------------------------------------+
| Mariam Adel - 0100 123 4567                         Status: BOOKED        |
| Dr. Mona - Orthopedics - Sat 12 Dec 18:00 - New (30 min)                  |
| R2: Balance due at this appointment: 300 EGP                              |
|                                                                           |
| [ Check in ]*   [ Reschedule ]   [ Move to other doctor ]   [ Cancel ]    |
|                                                                           |
| (!) Cancel is not possible: a balance is due at this appointment.         |
|     Reschedule instead - the balance moves with it.          (R2)         |
|                                                                           |
| History                                                                   |
|  05 Dec 11:02  Booked by Nour (WhatsApp)                                  |
|  06 Dec 09:40  Rescheduled 17:00 -> 18:00 by Ahmed                        |
+---------------------------------------------------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Buttons | Only the actions allowed for the status and role | P3 |
| Cancel | Asks for a reason; refused when a balance is due here | FR-BKG-08, 10 |
| History | From the audit trail | FR-AUD-01 |

### W-06 Check-in

```
+---------------------------------------------------------------------------+
| Check in: Laila Fathy - 0122 555 0101                                     |
| Dr. Karim - Dentistry - 16:00 - New                                       |
|                                                                           |
| (!) First visit: consent form not signed yet                              |
|     [ Print consent form ]   [x] Signed by patient                        |
|                                                                           |
| Arrived very late?  [ Reschedule instead ]                                |
|                                                                           |
|                                 [ Cancel ]   [ Check in ]*                |
+---------------------------------------------------------------------------+
  R2: after check-in, W-13 opens for the visit fee
```

| Element | Behaviour | Ref |
|---|---|---|
| Consent | Shown until the form is marked signed | FR-DPR-01 |
| Very late | Receptionist decides; opens W-04 as reschedule | BR-ATT-03 |

### W-07 Doctor late or absent

```
+---------------------------------------------------------------------------+
| Record for   [Dr. Mona v]                                                 |
| Type         (o) Late until [11:00]   ( ) Absent today                    |
|              ( ) Leaving early from [__:__]   ( ) Leave [from] - [to]     |
| Reason       [Traffic______________________]        [ Save ]*             |
+---------------------------------------------------------------------------+

Call list - 4 affected appointments                      2 of 4 resolved
+---------------------------------------------------------------------------+
| ALREADY HERE                                                              |
| 10:15 Hana Mostafa  0111 222 3333                                         |
|   Free in Orthopedics now: Dr. Tamer 10:15                                |
|   [ Move to Dr. Tamer ] (patient agreed)  [ Reschedule ]  [ Not reached ] |
|---------------------------------------------------------------------------|
| 10:00 Omar Saleh  0100 777 8888                    [ Call ]               |
|   Earliest slots: Dr. Mona 11:00, 11:30 - Dr. Tamer 16:00                 |
|   [ Move ]   [ Reschedule ]   [ Not reached ]                             |
|---------------------------------------------------------------------------|
| 10:30 Ali Nabil  ->  Rescheduled to Sun 13 Dec 18:00          RESOLVED    |
| ...                                                                       |
+---------------------------------------------------------------------------+
  R2: moved appointments are flagged for an apology discount at payment
```

| Element | Behaviour | Ref |
|---|---|---|
| Already here | Sorted first | J-02 |
| Move | Only free doctors in the same field; patient approval ticked | FR-BKG-09 |
| Not reached | Stays open; shown again at end of day | UC-04 A2 |
| Also used by | Schedule changes and leave (W-09) | FR-SCH-05 |

### W-08 End-of-day review

```
+---------------------------------------------------------------------------+
| End of day - Sat 12 Dec                                                   |
| << 1. Not completed (2) >>  < 2. Not checked in (3) >  < 3. Open (1) >    |
+---------------------------------------------------------------------------+
| Dr. Hassan                                                                |
|   18:15 Rania Samy   ARRIVED  [ Completed - confirmed by doctor ]         |
|                               [ Left without being seen ]                 |
| Dr. Karim                                                                 |
|   19:00 Samir Zaki   ARRIVED  [ Completed - confirmed by doctor ]         |
|                               [ Left without being seen ]                 |
+---------------------------------------------------------------------------+

Tab 2 - Not checked in
|   [x] 17:30 Nadia Fouad  Dr. Hassan                                       |
|   [x] 18:00 Karim Lotfy  Dr. Mona                                         |
|   [ ] 20:00 Sara Gamal   Dr. Karim   (arrived late? [ Check in ])         |
|                                         [ Mark selected as No-show ]*     |

Bottom of the screen (Receptionist Admin only)
+---------------------------------------------------------------------------+
| Second check by Receptionist Admin                                        |
| (!) Cannot close: 1 appointment still ARRIVED, 1 open call-list item      |
|                                                    [ Close the day ]      |
+---------------------------------------------------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Completed - confirmed by doctor | Recorded as "completed by receptionist on doctor's confirmation" | BR-ATT-06 |
| Left without being seen | Cancel with reason; R2: refund | BR-PAY-14 |
| Close the day | Receptionist Admin only; disabled with the reason until all tabs are empty | FR-ATT-06 |

### W-09 Doctor schedule

```
+---------------------------------------------------------------------------+
| Doctors & schedules > Dr. Karim - Dentistry                               |
| Weekly schedule, valid from [01 Jan 2027]          Total: 12 h / week  OK |
+------+---------------------+--------------------+-------------------------+
| Day  | Shift               | Break (30 min)     |                         |
+------+---------------------+--------------------+-------------------------+
| Sat  | [16:00] - [22:00]   | [19:00]            | [ Remove ]              |
| Sun  | [16:00] - [22:00]   | [19:00]            | [ Remove ]              |
| Mon  | -- off --           |                    | [ + Add shift ]         |
| ...  |                     |                    |                         |
+------+---------------------+--------------------+-------------------------+
| (!) 6 booked appointments are on Mondays after 01 Jan.                    |
|     After saving they go to the call list.                                |
|                                              [ Cancel ]   [ Save ]*       |
+---------------------------------------------------------------------------+

< Leave and exceptions >
| [ + Leave ]  [ + Reduced week ]                                           |
| Reduced week 15-21 Feb: 6 h. Reason: [family matter________] (required)   |
```

| Element | Behaviour | Ref |
|---|---|---|
| Total hours | Always visible; under 8 h the standing schedule cannot be saved | FR-SCH-03 |
| Reduced week | One week only; reason required | BR-OVR-03 |
| Affected appointments | Listed before saving; then in W-07 | FR-SCH-05 |

### W-10 Accounts

```
+---------------------------------------------------------------------------+
| Accounts                                              [ + New account ]*  |
+--------------------+---------------------+--------------+-------+-------- +
| Name               | Email               | Role         | Field | Active  |
+--------------------+---------------------+--------------+-------+-------- +
| Salma              | salma@...           | Recep. Admin |       | Yes     |
| Nour               | nour@...            | Receptionist |       | Yes     |
| Dr. Hassan         | hassan@...          | Doctor       | IM    | Yes     |
| Mr. Tarek          | tarek@...           | Accountant   |       | Yes     |
+--------------------+---------------------+--------------+-------+-------- +
  [ Deactivate ] - accounts are never deleted
```

| Element | Behaviour | Ref |
|---|---|---|
| Who creates what | Owner: Receptionist Admin, Accountant. Receptionist Admin: receptionists, doctors | FR-USR-03 |
| New account | Email with a link to set the password | BR-ACC-07 |

### W-11 Doctor: My day

**Room computer**

```
+---------------------------------------------------------------------------+
| My day - Sat 12 Dec - Dr. Hassan                        [ My earnings ] R2|
+---------------------------------------------------------------------------+
| NOW    16:15  Youssef Ali   Follow-up   ARRIVED   [ Visit completed ]*    |
| NEXT   17:00  Rania Samy    New         BOOKED                            |
|        17:15  Nadia Fouad   Follow-up   BOOKED                            |
| DONE   16:00  Mariam Adel   Follow-up   COMPLETED                         |
+---------------------------------------------------------------------------+
```

**Phone (360 px)**

```
+-------------------------------+
| My day - Sat 12 Dec       ... |
+-------------------------------+
| NOW 16:15                     |
| Youssef Ali - Follow-up       |
| ARRIVED                       |
| [     Visit completed     ]*  |
+-------------------------------+
| NEXT 17:00                    |
| Rania Samy - New - BOOKED     |
+-------------------------------+
| 17:15 Nadia Fouad - BOOKED    |
+-------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Visit completed | Asks "Mark Youssef Ali as completed?"; then reception sees the doctor is free | FR-ATT-04 |
| Undo | Not possible for the doctor; only the Receptionist Admin | UC-09 E1 |
| Nurse | Uses the same screen on the doctor's account; cannot open My earnings without the PIN | BR-ACC-10 |

## 6. Release 2 screens

### W-12 Doctor: My earnings

```
+-------------------------------+     +-------------------------------+
| My earnings                   |     | My earnings      [ Day ]      |
|                               |     |                  [ Week ]     |
| Enter your earnings PIN       |     |                  [ Month ]*   |
|      [ * ][ * ][ * ][ _ ]     |     | December 2026                 |
|                               |     |  Visits           46          |
|        [ Open ]*              |     |  My share     6,440.00 EGP    |
|  Forgot PIN?                  |     |                               |
+-------------------------------+     | Per day                       |
                                      |  12 Dec   5 visits    720.00  |
                                      |  11 Dec   6 visits    810.00  |
                                      |  ...                          |
                                      +-------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| PIN | Asked again after 5 min idle; locked after 5 wrong tries; reset by the doctor only (password + email code) | NFR-SEC-05, UC-20 |
| Content | Visits and own share only — not the clinic's revenue | FR-RPT-06 |

### W-13 Visit fee at check-in

```
+---------------------------------------------------------------------------+
| Visit fee - Mariam Adel - Dr. Mona - New                                  |
|                                                                           |
| Insured   (o) Yes  Company [Misr Insurance v]  Coverage 80% (set by owner)|
|                                                                           |
| Price on booking date (05 Dec)                       1,000.00             |
| Insurance discount 30%                               - 300.00             |
| Price after insurance discount                         700.00             |
| Paid by insurer (80%)                                - 560.00             |
| Patient share                                          140.00             |
| [ + Discount ]  Apology 50% - Reason: [Doctor was late____]  - 70.00      |
| --------------------------------------------------------------------      |
| TO PAY NOW (in full)                                    70.00 EGP         |
|                                                                           |
| Method  (o) Cash  ( ) Card  ( ) Bank transfer                             |
| (!) Earlier balance: 300.00 EGP due today  [ Collect balance ]            |
|                                         [ Pay and print receipt ]*        |
+---------------------------------------------------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Breakdown | Every step shown, same as the receipt | P6, §4 of SRS |
| + Discount | Type (new patient, apology), % up to 50, reason required; several allowed, applied in order | FR-PAY-03 |
| Pay | Visit fee cannot be split | FR-PAY-05 |

### W-14 Extra charges and split payment

```
+---------------------------------------------------------------------------+
| Extra charges - Mariam Adel - from Dr. Mona's list                        |
| [ + Service ]  [X-ray knee v]       400.00                                |
|                [Joint injection v]  600.00                                |
| Insurance and discounts as for the visit            ...                   |
| TOTAL EXTRAS FOR PATIENT                             600.00 EGP           |
|                                                                           |
| (o) Pay in full    ( ) Split                                              |
|   Pay now  [ 300.00 ]  (at least 300.00 = 50%)                            |
|   Next appointment: none booked   [ Book next appointment ]               |
|   (!) Split needs a booked next appointment                               |
|                                                                           |
|                                         [ Pay and print receipt ]*        |
+---------------------------------------------------------------------------+
```

| Element | Behaviour | Ref |
|---|---|---|
| Split | Only extras; ≥ 50 % now; next appointment booked; rest due there, at most 1 year | FR-PAY-06 |
| Book next appointment | Opens W-04 and comes back | J-03 |

### W-15 Refund or correct a payment

```
+---------------------------------------------------------------------------+
| Payment #R-2026-01842 - 70.00 EGP cash - 12 Dec 16:05 - by Nour           |
| (o) Refund   ( ) Correct amount or method                                 |
| Reason  [Patient left without being seen_______]  (required)              |
|                                    [ Cancel ]  [ Refund and print ]*      |
+---------------------------------------------------------------------------+
  Receptionist Admin only. The original payment stays; the refund is a new line.
```

### W-16 Daily cash

```
+---------------------------------------------------------------------------+
| Daily cash - Sat 12 Dec - Main branch                                     |
| Cash 4,250.00   Card 2,100.00   Bank transfer 600.00   Refunds - 70.00    |
| Discounts 520.00 (8)   Insurers owe 3,360.00   New balances 900.00        |
|                                                                           |
| Expected cash in drawer                    4,180.00                       |
| Counted by receptionist   [ 4,150.00 ]                                    |
| Difference                                   - 30.00  (!)                 |
| Reason  [change given wrongly____________]                                |
|                                       [ Save count ]*                     |
| ------------------------------------------------------------------------- |
| Accountant:  [ Confirm 4,150.00 received ]          [ Export PDF / Excel ]|
+---------------------------------------------------------------------------+
```

### W-17 Reports

```
+---------------------------------------------------------------------------+
| Reports    Period [This month v]  Branch [All v]  Doctor [All v]          |
| < Visits >  << Revenue per doctor >>  < Balances (3!) >  < Insurers >     |
+---------------------------------------------------------------------------+
| Visits 412     Revenue 186,400.00     Outstanding 7,300.00                |
|                                                                           |
| Doctor       Visits   Received     Share %   Share                        |
| Dr. Hassan     150    64,000.00     20 %    12,800.00                     |
| Dr. Mona       132    70,400.00     20 %    14,080.00                     |
| Dr. Karim      130    52,000.00     20 %    10,400.00                     |
|                                                    [ Export PDF / Excel ] |
+---------------------------------------------------------------------------+

Balances tab - "3!" = unpaid for 1 year, waiting for the accountant
|  Adel Mahmoud   300.00   since 10 Dec 2025   [ Confirm bad debt ]         |
```

| Element | Behaviour | Ref |
|---|---|---|
| Tabs | Visits, revenue per doctor, balances, insured visits per insurer | FR-RPT-02 … 05 |
| Bad debt | Notified; becomes bad debt only when the accountant confirms | FR-PAY-08 |
| Owner on phone | Big numbers on top; table scrolls | J-07 |

### W-18 Owner settings: doctors' share and insurance companies

```
+---------------------------------------------------------------------------+
| Doctors' share %                                                          |
| Dr. Hassan   20 %  since 01 Jan 2027                    [ Change ]        |
| Dr. Karim    20 %  -> 25 % from [01 Feb 2027]           [ Save ]*         |
|              History: 20 % since 01 Jan 2027                              |
+---------------------------------------------------------------------------+
| Insurance companies                               [ + Add company ]       |
| Misr Insurance     coverage 80 %   since 01 Jan 2027   Active  [ Change ] |
| Allianz            coverage 100 %  since 01 Jan 2027   Active  [ Change ] |
| New: [AXA________]  coverage [ 90 ] %  from [01 Feb 2027]   [ Save ]      |
+---------------------------------------------------------------------------+
  Owner only. Past visits keep the old values.
```

### W-19 Price list

```
+---------------------------------------------------------------------------+
| Price list - effective from [01 Jan 2027]                 [ + New prices ]|
+----------------------+-----------+-------------+-------------+----------- +
| Field                | New       | Follow-up   | Procedure   |            |
+----------------------+-----------+-------------+-------------+----------- +
| Internal Medicine    | [ 500 ]   | [ 300 ]     | [ 500 ]     |            |
| Orthopedics          | [1000 ]   | [ 600 ]     | [1000 ]     |            |
| Dentistry            | [ 600 ]   | [ 400 ]     | [ 600 ]     |            |
+----------------------+-----------+-------------+-------------+----------- +
| Procedures   [ + Procedure ]                                              |
| X-ray knee  400   Joint injection  600   Filling  450   ...               |
+---------------------------------------------------------------------------+
  Receptionist Admin. Old prices kept; bookings keep their booking-date price.
```

### W-20 Printouts

**Receipt — 80 mm printer** (Arabic or English)

```
+--------------------------------+
|          Clinic Name           |
|       Main branch - phone      |
| Receipt  R-2026-01842          |
| 12 Dec 2026 16:05   Nour       |
|--------------------------------|
| Mariam Adel  0100 123 4567     |
| Dr. Mona - Orthopedics - New   |
|--------------------------------|
| Price                 1,000.00 |
| Insurance disc. 30%   - 300.00 |
| Insurer 80%           - 560.00 |
| Apology disc. 50%      - 70.00 |
|--------------------------------|
| PAID (cash)              70.00 |
| Balance due 14 Dec      300.00 |
|--------------------------------|
|     Thank you - get well       |
+--------------------------------+
  Reprints are marked "COPY".
```

**Consent form — A4**: clinic name, patient name and phone, short text on what data is stored and why, rights under the PDPL (see, correct, delete), date, patient signature. Wording to be checked by the clinic's legal adviser.

**Paper fallback — daily list per doctor (A4)**, printed each morning for internet outages: doctor, date, time, patient name, phone, visit type, and empty columns "arrived", "completed", "notes" (NFR-AVL-02).

## 7. Open points for the prototype

| # | Point | Decide with |
|---|---|---|
| 1 | Clinic name, logo and colours for the visual design | Owner |
| 2 | Exact consent form text | Owner, legal adviser |
| 3 | Does reception want sound or a pop-up when a doctor becomes free, or is the status colour enough? | Receptionists (usability check) |
| 4 | Is "Copy for WhatsApp" useful, or do they type the time themselves? | Receptionists (usability check) |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-05 | Initial wireframes W-01 … W-20, app frame, screen map | #8 | — |
