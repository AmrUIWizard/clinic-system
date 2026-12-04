# Interview Notes — Accountant

| | |
|---|---|
| **Session** | E-05 Interview + E-09 follow-up |
| **Date** | 2026-12-04 |
| **Stakeholder** | Accountant / Cashier (SH-05) |
| **Interviewer** | Business Analyst |
| **Mode** | Simulated (role-play) |

[← Back to notes index](README.md)

---

## 1. Answers

**Q1. When and how is payment collected?**
- An **initial fee at check-in**, before the visit.
- Methods: **cash, credit card, bank transfer**.
- **After the visit**, extra charges are added depending on what was performed.

**Q2. How are prices set?**
- **Per field (specialty)**, not per doctor — two doctors in the same field charge the same.
- Price also depends on visit type (new / follow-up).
- Procedures are charged according to what the doctor performed.
- Discounts: new patients, apology for an appointment problem, **insurance holders**.

**Q3. End-of-day reconciliation?**
Receptionists hand over a **paper list**: each patient, amount paid, amount still due and when, doctor, payment method. The accountant collects the cash from them.

**Q4. Doctor pay?**
**Base salary + ~20% share per visit.**

**Q5. Reports produced?**
- Monthly report **per doctor** (total for the month).
- Report for the **owner** with more detail, including expenses.

### Follow-up (E-09)

**Q6. Is there a price list?** *(Q-06)*
Yes — a written price list exists for all services and procedures. *(Discount rules: see [receptionist notes](2026-12-04-receptionists.md#follow-up-e-09).)*

## 2. Findings

- **Two-step payment:** check-in fee + post-visit charges.
- **Partial payments** with due dates are tracked on paper.
- **Price list** exists: field × visit type, plus per-procedure prices → can be digitized directly.
- **Doctor share ≈ 20% per visit** → the system needs per-doctor revenue to support this.
- **Reconciliation** depends entirely on reception's paper list → main source of inaccuracy.
- **Expenses** appear in the owner's report — not discussed in scope yet.

## 3. To clarify

- **Insurance:** discount only, or does the clinic also **claim from insurers**? (Insurance claims are currently out of scope.)
- Is the 20% share calculated on the **price before or after discount**?
- Should **expenses** be tracked in the system, or stay outside (accounting tool / paper)?
