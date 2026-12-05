# Problem Statement & Vision

| | |
|---|---|
| **Document** | Problem Statement & Vision |
| **Phase** | 0 · Discovery |
| **Version** | 1.3 (Baselined) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |
| **Status** | Approved — changes now require a Change request issue |

[← Back to README](../../../README.md)

---

## 1. Background

The clinic (1 branch, 3 doctors with rooms for up to 5, 2 receptionists, 4 nurses) manages appointments, doctor schedules and payments on paper:

- Patients book mostly through **WhatsApp and social media**, also by phone and as walk-ins.
- Receptionists write appointments on a paper sheet.
- Each doctor has a weekly schedule, mostly fixed; changes are passed on by phone or through the nurse.
- Payments are collected at check-in and after the visit, sometimes in parts, and reconciled from a paper list at the end of the day.
- No software is used today.

Source: [interview notes](notes/README.md)

## 2. Problem statement

> **The problem of** having no single, shared record of doctor schedules, appointments, visits and payments
> **affects** receptionists, doctors, patients, the accountant and the clinic owner,
> **the impact of which is** occasional double bookings that damage the clinic's reputation, patients booked with unavailable doctors, no reliable visit statistics, and no accurate view of revenue and outstanding balances,
> **a successful solution would** give everyone one accurate, real-time view of who is available, who is booked, who came and what was paid.

## 3. Pain points

| ID | Pain point | Who feels it | Observed consequence |
|---|---|---|---|
| PP-01 | **Double booking** — a slot is given to a second patient | Receptionist, Patient, Doctor | **Rare**, but leads to public bad reviews (Google Maps) |
| PP-02 | **Booking an unavailable doctor** — doctor late, sick or absent | Receptionist, Patient | Every affected patient must be called and rescheduled manually |
| PP-03 | **No visit audit** — cannot count patients or services per day / month / doctor | Owner, Doctors | Decisions made on guesses; doctors only see their numbers at month end |
| PP-04 | **No financial trail** — payments, methods and partial payments not organized | Owner, Accountant | Revenue unknown at any moment; owner depends on reception preparing figures |
| PP-05 | **Knowledge lives in people's heads** — schedules, discount rules | Owner, Receptionists | Errors when busy; receptionists blamed for missing details |
| PP-06 | **Outstanding balances untracked** — patients paying 50% now, 50% later | Accountant, Owner | Money owed is hard to follow up |

## 4. Root cause

**Confirmed in interviews:** there is **no single source of truth**. The last double booking happened because a receptionist confirmed a booking, was interrupted and did not write it down; a second receptionist then saw the slot as free. Paper cannot be updated by two people at once, cannot enforce doctor availability, and cannot be summarized into reports.

## 5. Vision

> For **clinic staff** who need to book and manage patient visits, the **Clinic Management System** is a scheduling and visit-tracking system that **makes double bookings and bookings with unavailable doctors impossible** and **shows exactly who came, to which doctor, and what was paid**. Unlike paper, it is shared, real-time and auditable.

## 6. Business objectives & success metrics

Priority order decided by the sponsor in #16.

| Priority | ID | Objective | KPI | Baseline | Target (6 months after launch) |
|---|---|---|---|---|---|
| 1 | BO-01 | Eliminate double bookings | Double-booking incidents / month | Rare (not measured) | 0 |
| 1 | BO-02 | Eliminate bookings with unavailable doctors | Such incidents / month | Not measured | 0 |
| 2 | BO-03 | Full visit visibility | % of visits recorded in the system | 0% | 100% |
| 2 | BO-04 | Financial traceability | % of payments linked to a visit | 0% | 100% |
| 2 | BO-05 | Track outstanding balances | % of partial payments with recorded due amount | 0% | 100% |
| 3 | BO-06 | Reduce dependence on memory | Time for a new receptionist to book correctly without help | Not measured | ≤ 1 day |

## 7. Scope

### Release 1 — MVP: scheduling (decided in #16)

- Doctors, fields (specialties) and weekly schedules, including the fixed mid-shift break and leave / absence
- Visit types with default durations (new, follow-up, procedure) and longer procedures on doctor request
- Booking, rescheduling and cancelling by reception — for WhatsApp, social media, phone and walk-in requests
- Prevention of double bookings and bookings outside a doctor's availability
- Doctor substitution within the same field (with patient approval)
- Check-in and no-show recording
- Daily visit list per doctor
- Audit trail of who changed what
- Data model ready for **multiple branches** and adding staff

### Release 2 — payments & reporting (within the 6-month project)

- Payment recording at check-in and after the visit; cash, card and bank transfer
- Price list per field × visit type, plus procedures
- Partial payments and outstanding balances
- Discounts with mandatory reason
- **Insurance — manual (decided in #19):** record that the patient is insured, the insurance company and the amount the patient paid; the amount owed by the insurer is followed up manually by the accountant. Insurance companies and their coverage % are set by the owner and applied automatically (#38)
- Reports: daily / monthly visits and revenue per clinic and per doctor

### Out of scope (this project)

| Item | Status |
|---|---|
| Patient feedback system (e.g. contacting patients after a visit) | Future — decided in #17 |
| Automated insurance claims and claim emails | Future — decided in #19 (insurer coverage settings moved into R2 by #38) |
| HR functions | Future — owner |
| Medical records / clinical notes | Excluded — owner |
| Online self-booking by patients | Not requested |
| Full accounting, payroll, expenses | Not requested |

## 8. Constraints, assumptions & risks

**Constraints**

- C-01: Budget about **USD 20,000**.
- C-02: Maximum duration **6 months**.
- C-03: Users are non-technical; the system must be simple.
- C-04: Must support **2–3 additional branches within 2 years**.
- C-05: Clinic-wide revenue and other doctors' figures are visible only to the owner and the accountant; each doctor sees only their own figures, protected by an earnings PIN (#18, BR-ACC-01, BR-ACC-02, BR-ACC-10).

**Assumptions**

- A-01: Reception has a computer and internet access.
- A-02: Each appointment is with exactly one doctor.
- A-03: Only **future** paper appointments are migrated at launch, not historical records.
- A-04: Bilingual Arabic / English interface likely required (to confirm in SRS).

**Risks**

| ID | Risk | Mitigation |
|---|---|---|
| R-01 | Legal data-protection requirements for patient data unknown | Verify before SRS sign-off (#22) |
| R-02 | Process described in interviews may differ from reality (no observation done) | Validate AS-IS process with receptionists |
| R-03 | Fixed budget vs. growing scope | Strict release split; new needs go through change requests |

## 9. Open items for analysis (M1)

| Issue | Topic |
|---|---|
| #18 | Can each doctor see their own revenue figures? |
| #20 | How reception records payments and partial payments today |
| #21 | Doctor's 20% share — before or after discount |
| #22 | Legal data-protection requirements |
| #23 | Number of nurses and list of fields |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-02 | Initial draft | — | — |
| 1.0 | 2026-12-04 | Updated with interview findings; priorities, release scope, insurance and feedback decisions; constraints and risks | #1, #16, #17, #19 | Clinic owner |
| 1.1 | 2026-12-05 | Corrected doctor count: 3 active doctors, capacity 5; added nurse count | #23, #29 | Clinic owner |
| 1.2 | 2026-12-05 | C-05 updated with the #18 decision: each doctor sees own figures only, behind an earnings PIN | #18, #32 | Clinic owner |
| 1.3 | 2026-12-05 | Insurance companies and coverage % set by the owner moved into R2 scope; automated claims stay out of scope | #38 | Clinic owner |
