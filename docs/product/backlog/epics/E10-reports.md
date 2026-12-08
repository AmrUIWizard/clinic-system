# E10 Reports

| | |
|---|---|
| **Code** | RPT |
| **Release** | R2 — **rough**: acceptance criteria are written at the start of R2 |
| **Goal** | The Owner and the accountant see revenue, balances and doctors' shares; each doctor sees their own earnings privately. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) UC-19, UC-20, FR-RPT-01 … 06, 08, FR-USR-05, NFR-PRF-03, NFR-SEC-05 · [Wireframes](../../ux/02-wireframes.md) W-12, W-17, W-25 · [ADR 11](../../../adr/11-server-side-exports.md) |

[← E09 Prices and payments](E09-payments.md) · [↑ Epics and Stories](../01-epics-and-stories.md)

**Rules for all R2 reports:** daily report ≤ 5 s, monthly ≤ 10 s (NFR-PRF-03); PDF and Excel export through FND-13; every view and export recorded (FR-DPR-05).

<!-- stories:start -->
## Stories

Epic issue: [#148](https://github.com/AmrUIWizard/clinic-system/issues/148) · stories are opened at the start of R2

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [RPT-01](#rpt-01-daily-report) | Daily report | — |  |
| [RPT-02](#rpt-02-visits-report) | Visits report | — |  |
| [RPT-03](#rpt-03-revenue-per-doctor) | Revenue per doctor | — |  |
| [RPT-04](#rpt-04-outstanding-balances-report) | Outstanding balances report | — |  |
| [RPT-05](#rpt-05-insured-visits-report) | Insured visits report | — |  |
| [RPT-06](#rpt-06-my-earnings-behind-a-pin) | My earnings behind a PIN | — |  |
| [RPT-07](#rpt-07-money-on-the-owner-dashboard) | Money on the owner dashboard | — |  |
<!-- stories:end -->

---

### RPT-01 Daily report

**As an** accountant **I want** the day's payments by method and doctor, discounts, insurer amounts, balances, refunds and the expected and counted cash. **Traces to:** FR-RPT-01 · UC-19 · W-17

[↑ Stories](#stories)

---

### RPT-02 Visits report

**As the** Owner **I want** visits per day and month by branch, field, doctor, visit type and status. **Traces to:** FR-RPT-02 · UC-19

[↑ Stories](#stories)

---

### RPT-03 Revenue per doctor

**As the** Owner **I want** each doctor's monthly amount received, share % and share amount. **Traces to:** FR-RPT-03 · UC-19 · SRS §4

[↑ Stories](#stories)

---

### RPT-04 Outstanding balances report

**As an** accountant **I want** every open balance with its patient, due appointment and age, and bad debt. **Traces to:** FR-RPT-04 · UC-19

[↑ Stories](#stories)

---

### RPT-05 Insured visits report

**As an** accountant **I want** the amounts each insurer owes, for manual follow-up. **Traces to:** FR-RPT-05 · UC-19

[↑ Stories](#stories)

---

### RPT-06 My earnings behind a PIN

**As a** doctor **I want** my visits and share per day, week and month behind my own PIN, so a nurse on my account can't see them. **Traces to:** UC-20 · FR-RPT-06 (Should) · FR-USR-05 (Should) · NFR-SEC-05 · BR-ACC-10 · W-12

[↑ Stories](#stories)

---

### RPT-07 Money on the owner dashboard

**As the** Owner **I want** revenue, discounts, insurer amounts and balances added to the dashboard. **Traces to:** FR-RPT-08 (Should) · UC-23 main 4 · W-25

[↑ Stories](#stories)
