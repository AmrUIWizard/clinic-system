# AS-IS Process Models

| | |
|---|---|
| **Phase** | 1 · Analysis |
| **Version** | 1.0 (Baselined) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |
| **Status** | Approved — changes now require a Change request issue |
| **Related issue** | #4 |
| **Validation** | Confirmed with receptionists and accountant (2026-12-05) — not validated by observation (Risk R-02) |

[← Back to Analysis](README.md) · [How to read these models](README.md#3-how-to-read-the-process-models)

---

## Overview

How the clinic works **today**, on paper. Each process shows the steps, who does them, and where problems happen (🟥 red steps).

| ID | Process | Release | Main pain |
|---|---|---|---|
| [P-01](#p-01-booking-an-appointment) | Booking an appointment | R1 | Sheet only correct if written immediately → double booking |
| [P-02](#p-02-managing-doctor-schedules) | Managing doctor schedules | R1 | Changes kept in memory |
| [P-03](#p-03-doctor-late-or-absent) | Doctor late or absent | R1 | Every patient called by hand |
| [P-04](#p-04-patient-cancels-or-reschedules) | Patient cancels or reschedules | R1 | Sheet edits are error-prone |
| [P-05](#p-05-check-in-visit-and-no-show) | Check-in, visit and no-show | R1 | "Doctor ready" passed on verbally; no-shows found only at end of day |
| [P-06](#p-06-payment) | Payment | R2 | Payments and balances only on paper |
| [P-07](#p-07-end-of-day-reconciliation) | End-of-day reconciliation | R2 | Reports rebuilt by hand from paper |

---

## P-01 Booking an appointment

| | |
|---|---|
| **Trigger** | Patient asks for an appointment (WhatsApp, social media, phone or walk-in) |
| **Actors** | Patient, Receptionist |
| **Result** | Appointment written on the paper sheet |
| **Sources** | [Receptionist notes](../discovery/notes/2026-12-04-receptionists.md) Q1, Q2, Q4–Q6 |

```mermaid
flowchart LR
  subgraph Patient
    A(["Contacts clinic via<br/>WhatsApp, social media,<br/>phone or walk-in"]) --> B["Asks for a field<br/>or a specific doctor"]
  end
  subgraph Receptionist
    C["Takes name, phone,<br/>insurance yes/no"] --> D["Checks paper sheet and<br/>doctor's weekly schedule"]
    D --> E{"Slot free?"}
    E -- No --> F["Proposes another<br/>date or time"]
    F --> G
    E -- Yes --> G["Agrees date and time<br/>with patient"]
    G --> H["Writes booking<br/>on paper sheet"]
  end
  B --> C
  H --> Z(["Booked"])

  class D,H pain
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
```

| Step | Actor | Description | Pain point |
|---|---|---|---|
| A | Patient | Contacts the clinic — mostly WhatsApp / social media, also phone; walk-ins come in person | Requests arrive on several channels |
| B | Patient | Asks for a field (any doctor) or a specific doctor | — |
| C | Receptionist | Takes name, phone and whether the patient is insured | — |
| D | Receptionist | Checks the paper sheet and the doctor's weekly schedule | 🟥 Sheet may be missing bookings another receptionist hasn't written yet (PP-01) |
| E–G | Receptionist | Finds a free slot and agrees it with the patient | — |
| H | Receptionist | Writes name, phone, field, doctor, date/time, insurance on the sheet | 🟥 If interrupted, the booking is not written → double booking (PP-01, PP-05) |

**Walk-ins** follow the same flow, trying for a slot on the same day first (BR-BKG-03).

---

## P-02 Managing doctor schedules

| | |
|---|---|
| **Trigger** | Start of a new week, or a doctor reports a change |
| **Actors** | Doctor, Receptionist |
| **Result** | Reception knows each doctor's availability |
| **Sources** | [Doctor notes](../discovery/notes/2026-12-04-doctors.md) Q1, Q4 · [Receptionist notes](../discovery/notes/2026-12-04-receptionists.md) Q2 |

```mermaid
flowchart LR
  subgraph Doctor
    A(["Start of week"]) --> B["Confirms weekly schedule<br/>with reception"]
    C["Reports change for<br/>a specific day"]
  end
  subgraph Receptionist
    D["Keeps weekly schedule<br/>per doctor on paper"] --> E["Asks doctors about<br/>changes on the day"]
    E --> F{"Any change?"}
    F -- Yes --> G["Remembers or notes<br/>the change"]
  end
  B --> D
  F -- Yes --> C
  C --> G
  F -- No --> Z(["Schedule used<br/>for booking"])
  G --> Z

  class G pain
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
```

| Step | Actor | Description | Pain point |
|---|---|---|---|
| A–B | Doctor | Weekly schedule is mostly fixed; reviewed every week | — |
| D | Receptionist | Keeps each doctor's weekly schedule on paper, including the fixed 30-min break | Break known informally |
| E–F | Receptionist | Asks doctors about changes on specific days | Depends on remembering to ask |
| G | Receptionist | Remembers or writes down the change | 🟥 Changes live in memory → bookings with unavailable doctors (PP-02, PP-05) |

---

## P-03 Doctor late or absent

| | |
|---|---|
| **Trigger** | Doctor will be late, is sick, or must leave during the shift |
| **Actors** | Doctor / Nurse, Receptionist, Patient |
| **Result** | Affected patients rescheduled or moved to another doctor |
| **Sources** | [Receptionist notes](../discovery/notes/2026-12-04-receptionists.md) Q3 · [Doctor notes](../discovery/notes/2026-12-04-doctors.md) Q2 |

```mermaid
flowchart LR
  subgraph Doctor/Nurse
    A(["Doctor late, sick<br/>or must leave"]) --> B["Calls reception, or nurse<br/>tells reception"]
  end
  subgraph Receptionist
    C["Finds affected<br/>appointments on sheet"] --> D{"Patient already<br/>at clinic?"}
    D -- No --> E["Calls each patient<br/>to reschedule"]
    E --> F["Writes new time<br/>on sheet"]
    D -- Yes --> G["Explains the situation"]
    G --> H{"Free doctor in<br/>same field?"}
    H -- No --> K["Reschedules to earliest slot<br/>with apology discount"]
    K --> F
    J["Moves patient to<br/>other doctor"]
  end
  subgraph Patient
    I{"Approves<br/>switch?"}
  end
  B --> C
  H -- Yes --> I
  I -- Yes --> J
  I -- No --> K
  F --> Z(["Resolved"])
  J --> Z

  class C,E,F pain
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
```

| Step | Actor | Description | Pain point |
|---|---|---|---|
| A–B | Doctor / Nurse | Doctor informs reception by phone, or the nurse tells reception in person | — |
| C | Receptionist | Searches the sheet for the doctor's affected appointments | 🟥 Manual search, easy to miss one |
| E | Receptionist | Calls every affected patient | 🟥 Time-consuming on busy days (PP-02) |
| F | Receptionist | Writes the new time on the sheet | 🟥 Another chance to forget (PP-05) |
| G–J | Receptionist, Patient | If the patient is already there: move to a free doctor in the same field with approval (BR-BKG-05) | — |
| K | Receptionist | Otherwise reschedule to the earliest slot with an apology discount (BR-DSC-05) | — |

---

## P-04 Patient cancels or reschedules

| | |
|---|---|
| **Trigger** | Patient asks to cancel or move an appointment |
| **Actors** | Patient, Receptionist |
| **Result** | Booking removed or moved on the sheet |
| **Sources** | Drafted by BA, ✅ confirmed by receptionists (2026-12-05) — no fee or limit |

```mermaid
flowchart LR
  subgraph Patient
    A(["Contacts clinic to<br/>cancel or reschedule"])
  end
  subgraph Receptionist
    B["Finds booking<br/>on sheet"] --> C{"Cancel or<br/>reschedule?"}
    C -- Cancel --> D["Crosses out booking"]
    C -- Reschedule --> E["Finds a new free slot<br/>(same as P-01)"]
    E --> F["Crosses out old time,<br/>writes new one"]
  end
  A --> B
  D --> Z(["Done"])
  F --> Z

  class D,F pain
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
```

| Step | Actor | Description | Pain point |
|---|---|---|---|
| B | Receptionist | Finds the booking on the sheet | — |
| D | Receptionist | Crosses out the booking | 🟥 Freed slot may not be visible to the other receptionist |
| E–F | Receptionist | Books a new slot and updates the sheet | 🟥 Same risks as P-01 |

---

## P-05 Check-in, visit and no-show

| | |
|---|---|
| **Trigger** | Patient arrives, or end-of-day review |
| **Actors** | Patient, Receptionist, Nurse, Doctor |
| **Result** | Visit done and attendance marked, late patient rescheduled, or absence marked |
| **Sources** | [#20](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7423954525) · [Doctor notes](../discovery/notes/2026-12-04-doctors.md) Q4 · [Receptionist notes](../discovery/notes/2026-12-04-receptionists.md) Q7 · Receptionists follow-up (2026-12-05) |

```mermaid
flowchart LR
  subgraph Patient
    A(["Arrives at clinic"])
    LA(["Arrives very late,<br/>e.g. 1 hour"])
  end
  subgraph Receptionist
    B["Verifies booking<br/>on sheet"] --> C["Collects visit fee<br/>(see P-06)"]
    C --> D["Marks patient<br/>as arrived"]
    D --> E["Waits for<br/>nurse signal"]
    E --> F["Sends patient<br/>to doctor"]
    LB["Reschedules to earliest<br/>open slot"]
    N(["End of day:<br/>reviews the list"]) --> O["Marks patients who<br/>did not come as absent"]
  end
  subgraph Nurse
    G["Tells reception<br/>doctor is ready"]
  end
  subgraph Doctor
    H["Sees patient"] --> I["Lists services<br/>performed"]
  end
  A --> B
  LA --> LB
  G --> E
  F --> H
  I --> Z(["Continue in P-06<br/>extra charges"])

  class G,O pain
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
```

| Step | Actor | Description | Pain point |
|---|---|---|---|
| B | Receptionist | Verifies the booking (BR-ATT-01) | — |
| C | Receptionist | Collects the visit fee in full (BR-PAY-03) | — |
| D | Receptionist | Marks the patient as arrived on the sheet | — |
| G | Nurse | Walks to reception to say the doctor is ready | 🟥 Verbal, manual signal — reception can't see doctor status |
| H–I | Doctor | Sees the patient and lists the services performed | — |
| LA–LB | Patient, Receptionist | A patient who arrives very late (e.g. 1 hour) is rescheduled to the earliest open slot | Lateness judged case by case |
| N–O | Receptionist | At end of day, reviews the list and marks patients who did not come as absent | 🟥 No-shows only known at end of day; manual review of the whole sheet |

---

## P-06 Payment

| | |
|---|---|
| **Trigger** | Patient checks in (visit fee), then finishes the visit (extra charges) |
| **Actors** | Receptionist, Doctor, Patient |
| **Result** | Payments and outstanding amounts written on the paper sheet |
| **Sources** | [#20](https://github.com/AmrUIWizard/clinic-system/issues/20#issuecomment-7423954525) · [#19](https://github.com/AmrUIWizard/clinic-system/issues/19#issuecomment-7421013251) · [Accountant notes](../discovery/notes/2026-12-04-accountant.md) Q1, Q2 |

```mermaid
flowchart LR
  subgraph Receptionist
    A(["Patient checked in"]) --> B{"Insured?"}
    B -- No --> C["Collects full visit fee<br/>from price list"]
    B -- Yes --> D["Collects patient's share,<br/>notes insurance company"]
    C --> E["Writes payment<br/>on sheet"]
    D --> E
    H{"Extra<br/>charges?"}
    J["Collects extra amount,<br/>usually cash"]
    L["Collects at least 50%,<br/>rest due next visit"]
    J --> K["Writes payment and any<br/>remaining amount on sheet"]
    L --> K
  end
  subgraph Doctor
    G["Gives list of services,<br/>decides extra charges"]
  end
  subgraph Patient
    I{"Can pay<br/>in full?"}
  end
  E --> F(["Visit happens<br/>(P-05)"])
  F --> G
  G --> H
  H -- No --> Z(["Done"])
  H -- Yes --> I
  I -- Yes --> J
  I -- No --> L
  K --> Z

  class E,K pain
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
```

| Step | Actor | Description | Pain point |
|---|---|---|---|
| B–D | Receptionist | Visit fee paid in full before the visit; insured patients pay only their share (BR-PAY-03, BR-INS-02) | — |
| E | Receptionist | Writes the payment on the sheet | 🟥 Paper only — revenue unknown until end of day (PP-04) |
| G | Doctor | Lists services; has the final say on extra charges (BR-PAY-04) | — |
| J | Receptionist | Collects the extra amount, usually cash | — |
| L | Receptionist | Splits extra charges: ≥ 50% now, rest due next visit (BR-PAY-06, BR-PAY-07) | — |
| K | Receptionist | Writes payment and remaining amount on the sheet | 🟥 Outstanding balances hard to follow up (PP-06) |

**Discounts** can be applied when collecting either amount: reception decides, 30% standard up to 50%, with a written reason (BR-DSC-02 … 05).

---

## P-07 End-of-day reconciliation

| | |
|---|---|
| **Trigger** | End of the working day |
| **Actors** | Receptionist, Accountant |
| **Result** | Cash handed over; daily figures known to the accountant |
| **Sources** | [Accountant notes](../discovery/notes/2026-12-04-accountant.md) Q3, Q5 · [#19](https://github.com/AmrUIWizard/clinic-system/issues/19#issuecomment-7421013251) · ✅ confirmed by accountant (2026-12-05) |

```mermaid
flowchart LR
  subgraph Receptionist
    A(["End of day"]) --> B["Prepares paper list: patient,<br/>paid, remaining and due date,<br/>doctor, payment method"]
    B --> C["Hands list and cash<br/>to accountant"]
  end
  subgraph Accountant
    D["Checks list<br/>against cash"] --> E["Records daily totals"]
    E -.->|monthly| F["Prepares report per doctor<br/>and for the owner"]
    E -.->|ongoing| G["Follows up insurers'<br/>share manually"]
  end
  C --> D
  E --> Z(["Day closed"])

  class B,D,F pain
  classDef pain fill:#ffd6d6,stroke:#c00,color:#000
```

| Step | Actor | Description | Pain point |
|---|---|---|---|
| B | Receptionist | Rebuilds the day from the sheet into a payment list | 🟥 Manual, error-prone; details forgotten on busy days (PP-04) |
| C | Receptionist | Hands over the list and the cash | — |
| D–E | Accountant | Checks the list against the cash and records totals | 🟥 Accuracy depends on reception's list |
| F | Accountant | Monthly report per doctor (for the ~20% share) and for the owner | 🟥 Owner waits for reports; doctors see numbers only at month end (PP-03) |
| G | Accountant | Follows up the insurers' share manually (BR-INS-03) | — |

---

## Points resolved during AS-IS modelling

| Point | Process | Answer (2026-12-05) |
|---|---|---|
| Is the patient cancellation flow correct? | P-04 | ✅ Receptionists: correct; no fee or limit |
| When does a late patient count as a no-show? | P-05 | ✅ Receptionists: absences marked at end-of-day review; very late patients rescheduled to the earliest open slot |
| Are the accountant's reconciliation steps correct? | P-07 | ✅ Accountant: correct |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-04 | Initial AS-IS models P-01 … P-07 | #1, #19, #20 | — |
| 0.2 | 2026-12-05 | P-04 and P-07 confirmed; P-05 updated with end-of-day absence review and late-patient rescheduling | Receptionists, Accountant follow-up | — |
| 1.0 | 2026-12-05 | Baselined: approved by the sponsor | #4 | Clinic owner |
