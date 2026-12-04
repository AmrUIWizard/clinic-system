# Interview Notes — Clinic Owner

| | |
|---|---|
| **Session** | E-01 Kick-off interview + E-09 follow-up |
| **Date** | 2026-12-04 |
| **Stakeholder** | Clinic Owner (SH-01, Sponsor) |
| **Interviewer** | Business Analyst |
| **Mode** | Simulated (role-play) |

[← Back to notes index](README.md)

---

## 1. Answers

**Q1. Last double booking — what did it cost?**
The patient was unhappy and left a bad review on the clinic's Google Maps listing. The owner worries this makes new patients hesitate to visit.

**Q2. Decisions you can't make today for lack of data?**
Cannot tell how many patients visited in a given month, which services they received, or what their feedback was.

**Q3. What does "financial perspective" mean?**
- Daily revenue for the clinic as a whole and per doctor
- Payment method per patient: cash, card (bank transfer mentioned by accountant)
- **Outstanding balances**: some patients pay 50% now and 50% at the next visit; this is not organized today
- Today the owner must ask reception to prepare figures, which are often inaccurate

**Q4. Staff, branches, growth?**
- 1 branch, 5 doctors, 2 receptionists
- Not at full capacity; more doctors and receptionists can be added
- Expects **2–3 more branches within 2 years**
- Explicit ask: the system must support adding staff and branches

**Q5. Success in 6 months?**
Tracking **daily visits and revenue** is the most important outcome.

**Q6. Budget and deadline?**
About **USD 20,000**, maximum duration **6 months**.

**Q7. Definitely not in scope?**
HR functions — possibly in the future, not now.

### Follow-up (E-09)

**Q8. Existing software?** *(Q-07)*
None. Everything is on paper.

**Q9. Legal rules for patient data?** *(Q-08)*
The owner is not aware of specific legal requirements. Today, paper records are kept in a locked cabinet at reception and stored for several years. Only staff can see patient details. The owner does not want medical / clinical notes in the system — only booking and payment information.

> ⚠️ **BA note:** this is the owner's understanding, not a legal confirmation. Health data is usually treated as sensitive personal data. Applicable data-protection law must be verified (e.g. with a legal advisor) before the SRS is signed off.

**Q10. How often do double bookings happen?** *(baseline)*
Rarely.

## 2. Findings

- Double booking is **rare but high-impact** (public bad reviews → reputation).
- The owner's **top priority is visibility**: visits, services and revenue — more than scheduling itself.
- **Partial payments / outstanding balances** are a real, unmanaged need.
- **Multi-branch growth** within 2 years is a design constraint, not a future idea.
- **Patient feedback** tracking is a new need not in the current scope.
- **Constraints:** ~USD 20k budget, ≤ 6 months, no existing software → no integration, but paper data migration may be needed.
- **Out of scope:** HR. Owner also excludes clinical / medical notes.

## 3. To clarify

- Should patient feedback tracking be in the first release?
- Which comes first in the MVP: scheduling or visit & revenue tracking?
- Verify legal data-protection requirements.
- Existing paper bookings: migrate future appointments only, or historical data too?
