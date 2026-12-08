# E07 Owner dashboard

| | |
|---|---|
| **Code** | DSH |
| **Release** | R1 (Should); money figures in R2 (E10) |
| **Goal** | The Owner sees how the branches are doing without asking anyone. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) UC-23, FR-RPT-07, NFR-PRF-04 · [Wireframes](../../ux/02-wireframes.md) W-25 · [Technical Design](../../../architecture/01-technical-design.md) §5.9, §10.2 Q2 |

[← E06 Audit and data protection](E06-audit.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E08 Go-live →](E08-go-live.md)

**Device:** computer only; the dashboard is not designed for phones (NFR-USE-04 lists the phone screens).

<!-- stories:start -->
## Stories

Epic issue: [#145](https://github.com/AmrUIWizard/clinic-system/issues/145)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [DSH-01](#dsh-01-dashboard-figures-for-all-branches) | Dashboard figures for all branches | ATT-13, ORG-05 | [#131](https://github.com/AmrUIWizard/clinic-system/issues/131) |
| [DSH-02](#dsh-02-choose-the-period-and-the-view) | Choose the period and the view | DSH-01 | [#132](https://github.com/AmrUIWizard/clinic-system/issues/132) |
| [DSH-03](#dsh-03-open-the-details-behind-a-figure) | Open the details behind a figure | DSH-02 | [#133](https://github.com/AmrUIWizard/clinic-system/issues/133) |
<!-- stories:end -->

---

### DSH-01 Dashboard figures for all branches

**As the** Owner **I want** the scheduling figures of all branches on one screen **so that** I see how the clinic is doing today.

**Traces to:** UC-23 main 1, 3 · FR-RPT-07 · NFR-PRF-04 · W-25 · Technical Design §5.9 · **Depends on:** ATT-13, ORG-05

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm the Owner | I sign in and open *Dashboard* | All branches combined, today: appointments, completed, no-shows, cancellations, doctor utilisation, new patients |
| 2 | — | Below the cards | Per-branch and per-doctor tables |
| 3 | Doctor utilisation | It is computed | Booked hours ÷ working hours; no-shows and cancellations are not booked hours (Q2) |
| 4 | New patients | They are counted | Patients whose first appointment is in the period |
| 5 | R1 | I look at revenue, discounts and balances | Shown greyed as "Release 2" |
| 6 | A deactivated branch | — | Left out |
| 7 | 5 branches, one month of data | I open it | Within 3 s (NFR-PRF-04, load test) |
| 8 | I'm not the Owner | I call the API | 403 |

[↑ Stories](#stories)

---

### DSH-02 Choose the period and the view

**As the** Owner **I want** to change the period and compare branches **so that** I can spot a branch or a week that is different.

**Traces to:** UC-23 main 2, 3 · FR-RPT-07 · W-25 · **Depends on:** DSH-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | The dashboard | I choose today, this week, this month or a custom period | Figures for that period, each with the change from the previous period of the same length |
| 2 | — | I choose *one branch* | Only that branch |
| 3 | — | I choose *side by side* | One column per branch |

[↑ Stories](#stories)

---

### DSH-03 Open the details behind a figure

**As the** Owner **I want** to click a figure to see the appointments behind it **so that** I understand the number.

**Traces to:** UC-23 A1 · W-25 · **Depends on:** DSH-02

| # | Given | When | Then |
|---|---|---|---|
| 1 | A figure, e.g. no-shows this week in branch A | I click it | The matching appointments are listed |
| 2 | The list | It is opened | A `view` entry is recorded (FR-DPR-05) |

[↑ Stories](#stories)
