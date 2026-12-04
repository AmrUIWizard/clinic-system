# Problem Statement & Vision

| | |
|---|---|
| **Document** | Problem Statement & Vision |
| **Phase** | 0 · Discovery |
| **Version** | 0.1 (Draft) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |
| **Status** | Draft — to be validated in stakeholder interviews |

[← Back to README](../../../README.md)

---

## 1. Background

The clinic manages appointments, doctor schedules and payments manually:

- Patients call the reception to book.
- Receptionists write appointments on paper.
- Doctor schedules are known mainly from the receptionists' memory.
- Payments are collected without a link to a specific visit or doctor.

## 2. Problem statement

> **The problem of** having no single, shared record of doctor schedules, appointments, visits and payments
> **affects** receptionists, doctors, patients and the clinic owner,
> **the impact of which is** double bookings, patients booked with unavailable doctors, no reliable visit statistics, and no visibility into revenue,
> **a successful solution would** give everyone one accurate, real-time view of who is available, who is booked, who came and what was paid.

## 3. Pain points

| ID | Pain point | Who feels it | Observed consequence |
|---|---|---|---|
| PP-01 | **Double booking** — a slot is given to a second patient | Receptionist, Patient, Doctor | Patients wait or are sent away; complaints |
| PP-02 | **Booking an unavailable doctor** — doctor off-schedule, on leave or absent | Receptionist, Patient | Wasted patient trips; rescheduling calls |
| PP-03 | **No visit audit** — cannot count patients per day / per doctor | Owner, Doctors | Decisions made on guesses; disputes over workload |
| PP-04 | **No financial trail** — payments not linked to visits | Owner, Accountant | Revenue unknown; possible leakage; hard to reconcile cash |
| PP-05 | **Knowledge lives in people's heads** — schedules depend on receptionist memory | Owner, Receptionists | Errors when a receptionist is absent or new |

## 4. Root cause (initial hypothesis)

All five pain points trace back to **one root cause**: there is **no single source of truth**. Paper books cannot be checked by two people at once, cannot hold doctor availability rules, and cannot be summarized into reports.

> ⚠️ Hypothesis — confirm during interviews and observation (see [Elicitation Plan](03-elicitation-plan.md)).

## 5. Vision

> For **clinic staff** who need to book and manage patient visits, the **Clinic Management System** is a scheduling and visit-tracking system that **makes double bookings and bookings with unavailable doctors impossible** and **shows exactly who came, to which doctor, and what was paid**. Unlike paper and phone, it is shared, real-time and auditable.

## 6. Business objectives & success metrics

Baselines are **unknown today** — measuring them is a discovery task (see [Section 9](#9-next-steps)).

| ID | Objective | KPI | Baseline | Target (6 months after launch) |
|---|---|---|---|---|
| BO-01 | Eliminate double bookings | Double-booking incidents / month | TBD | 0 |
| BO-02 | Eliminate bookings with unavailable doctors | Such incidents / month | TBD | 0 |
| BO-03 | Full visit visibility | % of visits recorded in the system | ~0% | 100% |
| BO-04 | Financial traceability | % of payments linked to a visit | ~0% | 100% |
| BO-05 | Reduce dependence on memory | Time for a new receptionist to book correctly without help | TBD | ≤ 1 day |

## 7. Initial scope (to be confirmed in BRD)

**Candidate in scope**

- Doctor schedules: working hours, days off, leave, absences
- Appointment booking, rescheduling, cancellation **by reception staff**
- Patient check-in (visit happened / no-show)
- Recording payment per visit
- Reports: visits per day / per doctor, revenue per day / per doctor
- Audit trail of who changed what

**Candidate out of scope (initial release)**

- Medical records / clinical notes (EMR)
- Insurance claims
- Full accounting, payroll, doctor commission calculation
- Pharmacy / inventory

**Not requested — needs validation before adding**

- Online self-booking by patients
- SMS / WhatsApp reminders

> 💡 None of the stated pain points come from patients booking themselves. Adding patient self-booking now would be solution-first thinking; validate the need first.

## 8. Assumptions, constraints & open questions

**Assumptions** (each must be confirmed)

- A-01: Reception has a computer and internet access.
- A-02: Each appointment is with exactly one doctor.
- A-03: Payment is collected at the clinic, at the visit.

**Constraints** (known so far)

- C-01: Receptionists are non-technical; the system must be simple.
- C-02: Bilingual Arabic/English interface likely required (TBC).

**Open questions** → tracked as GitHub Issues labelled `question`

| ID | Question | Ask |
|---|---|---|
| Q-01 | How many doctors, receptionists and branches? | Owner |
| Q-02 | Are appointments fixed-length slots or variable per doctor / visit type? | Doctors, Reception |
| Q-03 | How are walk-ins and emergencies handled today? | Reception |
| Q-04 | How do doctors communicate absence or lateness today? | Doctors, Reception |
| Q-05 | What does "financial perspective" mean to the owner — revenue reports, cash reconciliation, doctor share? | Owner |
| Q-06 | Are prices fixed per doctor / service, or negotiated? | Owner, Accountant |
| Q-07 | Is there any existing software (Excel, accounting tool) we must integrate with? | Owner |
| Q-08 | Are there legal requirements for keeping patient data? | Owner / Legal |

## 9. Next steps

1. Validate this document with the clinic owner (sponsor).
2. Run interviews and observation per the [Elicitation Plan](03-elicitation-plan.md).
3. **Measure baselines** for 2 weeks: receptionists tally double bookings and unavailable-doctor incidents on a simple sheet.
4. Update this document to v1.0 and get sponsor sign-off → closes milestone M0.
