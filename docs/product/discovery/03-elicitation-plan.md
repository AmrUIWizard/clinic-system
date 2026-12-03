# Elicitation Plan & Interview Guides

| | |
|---|---|
| **Phase** | 0 · Discovery |
| **Version** | 0.1 (Draft) |
| **Author** | Business Analyst |

[← Back to README](../../README.md)

---

## 1. Plan

| # | Technique | With | Duration | Goal |
|---|---|---|---|---|
| E-01 | Kick-off interview | Clinic Owner | 60 min | Confirm problem, objectives, scope, budget, deadline |
| E-02 | **Observation** (job shadowing) | Reception desk | 2 × half day (busy + quiet day) | See the real process, not the described one |
| E-03 | Interview | Each receptionist | 45 min | Booking flow, workarounds, edge cases |
| E-04 | Interview | 2–3 doctors | 30 min each | Schedules, absence, slot length, visit types |
| E-05 | Interview | Accountant / Cashier | 45 min | Payment flow, pricing, reconciliation |
| E-06 | **Document analysis** | Paper books, receipts | 2 h | Volumes, fields actually recorded, data quality |
| E-07 | Baseline measurement | Receptionists (tally sheet) | 2 weeks | Count double bookings & unavailable-doctor incidents |
| E-08 | Review workshop | All key stakeholders | 90 min | Play back findings, resolve conflicts |

> 💡 Observation (E-02) usually reveals more than interviews — people describe how things *should* work, not how they *do*.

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

### 2.2 Receptionists

1. Walk me through a booking call from start to finish.
2. How do you know whether a doctor is available on a given day?
3. What happens when a doctor is late, sick or leaves early?
4. How do you handle walk-ins and emergencies?
5. Tell me about the last double booking — how did it happen?
6. What do you write in the paper book for each appointment?
7. How do you know a patient actually came? What about no-shows?
8. What is the most annoying part of your day?

### 2.3 Doctors

1. How is your weekly schedule decided, and how often does it change?
2. How do you tell reception about leave or lateness today?
3. Do all your appointments take the same time? Visit types (new / follow-up / procedure)?
4. Do you need breaks or buffers between patients?
5. Would you want to see your own daily list or statistics?
6. Who should and shouldn't see your patient counts or revenue?

### 2.4 Accountant / Cashier

1. When and how is payment collected — before or after the visit?
2. How are prices set — per doctor, per service, discounts?
3. How do you reconcile cash at the end of the day?
4. Are doctors paid a share per visit? How is it calculated today?
5. What reports do you produce, and for whom?

## 3. Output of elicitation

- Interview notes → `docs/01-discovery/notes/` (one file per session, dated)
- Updated [Problem Statement](01-problem-statement.md) and [Stakeholder Register](02-stakeholder-register.md)
- Open questions → GitHub Issues labelled `question`
- Input for Phase 1: AS-IS process, candidate business rules, glossary terms

## 4. Risks during elicitation

| Risk | Mitigation |
|---|---|
| Stakeholders too busy (clinic is open all day) | Schedule short sessions outside peak hours; observe instead of interviewing |
| Receptionists fear the system will replace them | Explain the goal is removing errors, not people; involve them as co-designers |
| Owner gives the solution, not the problem | Keep asking "why" and for concrete past incidents |
| Hidden rules only one person knows | Interview every receptionist, not just one |
