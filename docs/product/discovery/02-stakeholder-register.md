# Stakeholder Register

| | |
|---|---|
| **Phase** | 0 · Discovery |
| **Version** | 1.2 (Baselined) |
| **Author** | Business Analyst |
| **Approver** | Clinic Owner (Sponsor) |

[← Back to README](../../../README.md)

---

## 1. Register

| ID | Stakeholder | Type | Interest in the system | Power | Interest | Strategy |
|---|---|---|---|---|---|---|
| SH-01 | **Clinic Owner** (Sponsor) | Business | No double bookings, visit counts, revenue visibility | High | High | Manage closely — final decision maker |
| SH-02 | **Receptionists** (2) | Business · primary user | Fast, error-free booking; less writing; no memorizing schedules | Low | High | Involve heavily — main daily users |
| SH-03 | **Doctors** (3 active, capacity 5) | Business · user | Accurate schedule; own daily / weekly / monthly stats; privacy of earnings | High | Medium | Keep satisfied — they can block adoption |
| SH-04 | **Patients** | Business · indirect | Get the slot they were promised; no wasted trips | Low | High | Keep informed — validate via reception feedback |
| SH-05 | **Accountant / Cashier** | Business · user | Payments, partial payments and insurance amounts tied to visits | Medium | High | Involve in financial requirements |
| SH-06 | **Nurses** (4) ✅ confirmed | Business · indirect | Tell reception when the doctor is ready; pass on lateness | Low | Medium | Involve in the "doctor ready" flow |
| SH-07 | **Regulator / Health authority** (TBC) | External | Patient data protection and retention | High | Low | Keep satisfied — verify requirements (#22) |
| SH-08 | **Development team** | Delivery | Clear, testable requirements | Medium | High | Involve from analysis onward |
| SH-09 | **Designer** | Delivery | Understanding user context and constraints | Medium | High | Involve from analysis onward |
| SH-10 | **IT support** (TBC) | Delivery / Ops | Hardware, network, backups | Low | Medium | Monitor |
| SH-11 | **Insurance companies** | External | Receive claims for their share of fees (handled manually by accountant) | Low | Low | Monitor — automation is future scope |

## 2. Power / interest grid

```
              │ Keep satisfied        │ Manage closely
   HIGH POWER │ SH-03 Doctors         │ SH-01 Owner
              │ SH-07 Regulator       │
──────────────┼───────────────────────┼──────────────────────
              │ Monitor               │ Keep informed / involve
   LOW POWER  │ SH-06 Nurses          │ SH-02 Receptionists
              │ SH-10 IT support      │ SH-04 Patients
              │ SH-11 Insurers        │ SH-05 Accountant
              └───── LOW INTEREST ────┴──── HIGH INTEREST ──
```

## 3. Conflicts

| Conflict | Between | Status |
|---|---|---|
| Maximize daily slots vs. breaks / buffers between patients | Owner ↔ Doctors | Partly resolved — fixed 30-min mid-shift break; rest configurable in M1 |
| Revenue visibility vs. doctors' privacy | Owner ↔ Doctors | Resolved — clinic-wide figures for owner & accountant only; each doctor sees own figures behind an earnings PIN (#18, BR-ACC-10) |
| Fast booking vs. entering more data per patient | Receptionists ↔ Accountant / Owner | Resolved — mandatory booking fields fixed in BR-BKG-01 |
| Scheduling vs. reporting first | Owner priorities | Resolved — scheduling first (#16) |

## 4. RACI for discovery & analysis

R = Responsible · A = Accountable · C = Consulted · I = Informed

| Activity | Owner | BA | Receptionists | Doctors | Accountant | Dev / Design |
|---|---|---|---|---|---|---|
| Problem statement | A | R | C | C | C | I |
| Interviews & observation | I | R/A | C | C | C | I |
| BRD sign-off | A | R | C | C | C | C |
| Business rules | A | R | C | C | C | C |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-02 | Initial draft | — | — |
| 1.0 | 2026-12-04 | Confirmed staff counts and nurses; added insurance companies; updated conflicts with interview findings and decisions | #1, #16, #19 | Clinic owner |
| 1.1 | 2026-12-05 | Corrected doctor count (3 active, capacity 5); added nurse count (4) | #23, #29 | Clinic owner |
| 1.2 | 2026-12-05 | §3 Conflicts: doctor figures and mandatory booking fields marked resolved | #18, #38 | Clinic owner |
