# Elicitation Plan & Interview Guides

| | |
|---|---|
| **Phase** | 0 · Discovery |
| **Version** | 1.0 (Completed) |
| **Author** | Business Analyst |

[← Back to README](../../../README.md)

---

## 1. Plan

| # | Technique | With | Duration | Goal | Status |
|---|---|---|---|---|---|
| E-01 | Kick-off interview | Clinic Owner | 60 min | Confirm problem, objectives, scope, budget, deadline | ✅ Done — [notes](notes/2026-12-04-clinic-owner.md) |
| E-02 | **Observation** (job shadowing) | Reception desk | 2 × half day (busy + quiet day) | See the real process, not the described one | ⏸️ Not done (simulated project) |
| E-03 | Interview | Each receptionist | 45 min | Booking flow, workarounds, edge cases | ✅ Done — [notes](notes/2026-12-04-receptionists.md) |
| E-04 | Interview | 2–3 doctors | 30 min each | Schedules, absence, slot length, visit types | ✅ Done — [notes](notes/2026-12-04-doctors.md) |
| E-05 | Interview | Accountant / Cashier | 45 min | Payment flow, pricing, reconciliation | ✅ Done — [notes](notes/2026-12-04-accountant.md) |
| E-06 | **Document analysis** | Paper books, receipts | 2 h | Volumes, fields actually recorded, data quality | ⏸️ Not done (simulated project) |
| E-07 | Baseline measurement | Receptionists (tally sheet) | 2 weeks | Count double bookings & unavailable-doctor incidents | ⚠️ Replaced — stakeholders report double bookings are **rare**; no tally run |
| E-08 | Review workshop | All key stakeholders | 90 min | Play back findings, resolve conflicts | ⚠️ Replaced — findings approved by sponsor in #3; conflicts resolved via #16, #17, #19 |
| E-09 | Follow-up round | Owner, Doctors, Accountant / Reception | 20 min each | Close gaps from E-01 … E-05 (see [2.5](#25-follow-up-round)) | ✅ Done — included in each notes file |

> 💡 Observation (E-02) usually reveals more than interviews — people describe how things *should* work, not how they *do*.

Summary of all sessions: [Interview notes index](notes/README.md)

## 2. Interview guides

Ask about **problems and real examples**, not features. When someone proposes a solution ("add a button for…"), ask *"what problem would that solve?"*

### 2.1 Clinic Owner

1. Walk me through the last time a double booking happened. What did it cost you?
2. What decisions can't you make today because you lack data?
3. When you say "financial perspective", what exactly do you want to see — daily revenue, per doctor, cash vs. card, doctor shares?
4. How many doctors, receptionists, branches? Expected growth in 1–2 years?
5. What would make this project a success in 6 months?
6. What is your budget and deadline? Anything driving the date?
7. What is definitely **not** part of this project?
8. Do you use any software today (Excel, accounting tool, booking app)? *(added v0.2 — Q-07)*
9. Are there legal or regulatory rules for keeping patient data? How long do you keep records? *(added v0.2 — Q-08)*
10. How often do double bookings and unavailable-doctor bookings happen — per week or month? *(added v0.2 — baseline)*

### 2.2 Receptionists

1. Walk me through a booking call from start to finish.
2. How do you know whether a doctor is available on a given day?
3. What happens when a doctor is late, sick or leaves early?
4. How do you handle walk-ins and emergencies?
5. Tell me about the last double booking — how did it happen?
6. What do you write in the paper book for each appointment?
7. How do you know a patient actually came? What about no-shows?
8. What is the most annoying part of your day?
9. Who decides on discounts, and how much can you give? *(added v0.2 — Q-06)*

### 2.3 Doctors

1. How is your weekly schedule decided, and how often does it change?
2. How do you tell reception about leave or lateness today?
3. Do all your appointments take the same time? Visit types (new / follow-up / procedure)?
4. Do you need breaks or buffers between patients?
5. Would you want to see your own daily list or statistics?
6. Who should and shouldn't see your patient counts or revenue?
7. Can a procedure take longer than the default slot? How does reception know? *(added v0.2 — Q-02)*

### 2.4 Accountant / Cashier

1. When and how is payment collected — before or after the visit?
2. How are prices set — per doctor, per service, discounts?
3. How do you reconcile cash at the end of the day?
4. Are doctors paid a share per visit? How is it calculated today?
5. What reports do you produce, and for whom?
6. Is there a written price list for all services and procedures? *(added v0.2 — Q-06)*

### 2.5 Follow-up round

Questions asked in E-09 to close gaps from the first interviews:

| Gap | Question | Asked to | Result |
|---|---|---|---|
| Q-02 | Can procedures exceed 30 min? | Doctors | ✅ Answered |
| Q-06 | Price list? Who gives discounts, how much? | Accountant / Reception | ✅ Answered |
| Q-07 | Any existing software? | Owner | ✅ Answered — none, paper only |
| Q-08 | Legal data rules? | Owner | 🟡 Owner's understanding only — must be verified |
| Baseline | How often do double bookings happen? | Owner | ✅ Answered — rare |

Still open after E-09 → tracked as issues in M1 Analysis: #18, #20, #21, #22, #23.

## 3. Output of elicitation

- Interview notes → [`notes/`](notes/README.md) (one file per session, dated)
- Updated [Problem Statement](01-problem-statement.md) and [Stakeholder Register](02-stakeholder-register.md)
- Open questions → GitHub Issues from the **Open question** template
- Conflicts → GitHub Issues from the **Decision needed** template
- Input for Phase 1: AS-IS process, candidate business rules, glossary terms

## 4. Risks during elicitation

| Risk | Mitigation |
|---|---|
| Stakeholders too busy (clinic is open all day) | Schedule short sessions outside peak hours; observe instead of interviewing |
| Receptionists fear the system will replace them | Explain the goal is removing errors, not people; involve them as co-designers |
| Owner gives the solution, not the problem | Keep asking "why" and for concrete past incidents |
| Hidden rules only one person knows | Interview every receptionist, not just one |
| Interviews describe the ideal process, not the real one | Run observation (E-02) before the AS-IS process is finalized |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-02 | Initial draft | — | — |
| 0.2 | 2026-12-04 | Added status per activity, follow-up round (E-09), new questions for Q-02/06/07/08 and baseline; fixed notes path and README link | #1 | — |
| 1.0 | 2026-12-04 | Discovery completed; E-08 replaced by sponsor sign-off; open items linked to issues | #3 | — |
