# Stakeholder Register

| | |
|---|---|
| **Phase** | 0 · Discovery |
| **Version** | 0.1 (Draft) |
| **Author** | Business Analyst |

[← Back to README](../../../README.md)

---

## 1. Register

| ID    | Stakeholder                            | Type                    | Interest in the system                                              | Power  | Interest | Strategy                                        |
| ----- | -------------------------------------- | ----------------------- | ------------------------------------------------------------------- | ------ | -------- | ----------------------------------------------- |
| SH-01 | **Clinic Owner** (Sponsor)             | Business                | Visit counts, revenue visibility, fewer complaints                  | High   | High     | Manage closely — final decision maker           |
| SH-02 | **Receptionists**                      | Business · primary user | Fast, error-free booking; no memorizing schedules                   | Low    | High     | Involve heavily — main daily users              |
| SH-03 | **Doctors**                            | Business · user         | Accurate schedule; control over availability; fair workload records | High   | Medium   | Keep satisfied — they can block adoption        |
| SH-04 | **Patients**                           | Business · indirect     | Get the slot they were promised; no wasted trips                    | Low    | High     | Keep informed — validate via reception feedback |
| SH-05 | **Accountant / Cashier**               | Business · user         | Payments tied to visits; daily reconciliation                       | Medium | High     | Involve in financial requirements               |
| SH-06 | **Nurse / Assistant** (TBC)            | Business · indirect     | Knowing who is next for which doctor                                | Low    | Medium   | Monitor — confirm the role exists               |
| SH-07 | **Regulator / Health authority** (TBC) | External                | Patient data protection and retention                               | High   | Low      | Keep satisfied — check legal requirements       |
| SH-08 | **Development team**                   | Delivery                | Clear, testable requirements                                        | Medium | High     | Involve from analysis onward                    |
| SH-09 | **Designer**                           | Delivery                | Understanding user context and constraints                          | Medium | High     | Involve from analysis onward                    |
| SH-10 | **IT support** (TBC)                   | Delivery / Ops          | Hardware, network, backups                                          | Low    | Medium   | Monitor                                         |

## 2. Power / interest grid

```
              │ Keep satisfied        │ Manage closely
   HIGH POWER │ SH-03 Doctors         │ SH-01 Owner
              │ SH-07 Regulator       │
──────────────┼───────────────────────┼──────────────────────
              │ Monitor               │ Keep informed / involve
   LOW POWER  │ SH-06 Nurse           │ SH-02 Receptionists
              │ SH-10 IT support      │ SH-04 Patients
              │                       │ SH-05 Accountant
              └───── LOW INTEREST ────┴──── HIGH INTEREST ──
```

## 3. Expected conflicts

| Conflict | Between | How to resolve |
|---|---|---|
| Maximize daily slots vs. breaks / buffers between patients | Owner ↔ Doctors | Make slot length & buffer a configurable rule; owner decides defaults |
| Detailed revenue per doctor vs. doctors' privacy about earnings | Owner ↔ Doctors | Role-based report access; agree visibility rules up front |
| Fast booking vs. entering more data per patient | Receptionists ↔ Accountant / Owner | Keep mandatory fields minimal; agree the list in the BRD |

## 4. RACI for discovery & analysis

R = Responsible · A = Accountable · C = Consulted · I = Informed

| Activity | Owner | BA | Receptionists | Doctors | Accountant | Dev / Design |
|---|---|---|---|---|---|---|
| Problem statement | A | R | C | C | C | I |
| Interviews & observation | I | R/A | C | C | C | I |
| BRD sign-off | A | R | C | C | C | C |
| Business rules | A | R | C | C | C | C |
