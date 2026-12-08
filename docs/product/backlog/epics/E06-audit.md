# E06 Audit and data protection

| | |
|---|---|
| **Code** | AUD |
| **Release** | R1 |
| **Goal** | The Owner and Receptionist Admins can see who did what; patients' data rights are handled; old patients are anonymized on time. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) UC-11, UC-12, UC-24 A2, UC-25, FR-AUD, FR-DPR · [Business Rules](../../analysis/03-business-rules-catalog.md) BR-ACC-04, 05, 11, 14 · [Wireframes](../../ux/02-wireframes.md) W-24, W-26 · [Technical Design](../../../architecture/01-technical-design.md) §5.7, §5.8, §7.2, §7.3 · [ADR 04](../../../adr/04-audit-trail.md), [11](../../../adr/11-server-side-exports.md) |

[← E05 Attendance and visits](E05-attendance.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E07 Owner dashboard →](E07-dashboard.md)

**Roles in this file:** **RA** Receptionist Admin · **R** Receptionist · **O** Owner.

<!-- stories:start -->
## Stories

Epic issue: [#144](https://github.com/AmrUIWizard/clinic-system/issues/144)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [AUD-01](#aud-01-audit-trail-with-filters) | Audit trail with filters | FND-09 | [#123](https://github.com/AmrUIWizard/clinic-system/issues/123) |
| [AUD-02](#aud-02-export-the-audit-trail) | Export the audit trail | AUD-01, FND-13 | [#124](https://github.com/AmrUIWizard/clinic-system/issues/124) |
| [AUD-03](#aud-03-activity-tab-on-a-profile) | Activity tab on a profile | AUD-01, ACC-15 | [#125](https://github.com/AmrUIWizard/clinic-system/issues/125) |
| [AUD-04](#aud-04-export-a-patients-data-on-request) | Export a patient's data on request | BKG-03, FND-13 | [#126](https://github.com/AmrUIWizard/clinic-system/issues/126) |
| [AUD-05](#aud-05-correct-a-patients-data-on-request) | Correct a patient's data on request | BKG-03 | [#127](https://github.com/AmrUIWizard/clinic-system/issues/127) |
| [AUD-06](#aud-06-anonymize-a-patient-on-request) | Anonymize a patient on request | BKG-03 | [#128](https://github.com/AmrUIWizard/clinic-system/issues/128) |
| [AUD-07](#aud-07-monthly-anonymization-after-10-years) | Monthly anonymization after 10 years | AUD-06 | [#129](https://github.com/AmrUIWizard/clinic-system/issues/129) |
| [AUD-08](#aud-08-record-who-viewed-patient-lists) | Record who viewed patient lists | FND-09, BKG-01 | [#130](https://github.com/AmrUIWizard/clinic-system/issues/130) |
<!-- stories:end -->

---

### AUD-01 Audit trail with filters

**As a** Receptionist Admin or the Owner **I want** to search the audit trail of all users **so that** I can answer "who changed this, when and why".

**Traces to:** UC-25 main, A2, E1 · FR-AUD-02 · BR-ACC-14 · W-26 · ADR 04 · **Depends on:** FND-09

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm RA of A | I open *Audit trail* | Latest first: when, who (role), branch, what, record, old → new, reason; **only branch A's entries** |
| 2 | I'm the Owner | I open it | Entries of every active branch and owner actions outside a branch; not those of a deactivated branch |
| 3 | — | I filter by any mix of period, user, role, branch (Owner only), type, action, *only with a reason* and free text | Only matching entries, with their count |
| 4 | — | I open an entry | All its details |
| 5 | Nothing matches | — | The screen says so and offers *Clear filters* (E1) |
| 6 | — | I choose *Clear filters* | This month, everything (A2) |
| 7 | — | I open or filter the audit trail | A `view` entry is recorded |
| 8 | Free text with a patient's name | I search | It matches the patient's **current** name; anonymized patients are not found |
| 9 | Any screen or API | I look for edit or delete | There is none |
| 10 | I'm a Receptionist | I open it or call the API | Not in my menu; 403 |

[↑ Stories](#stories)

---

### AUD-02 Export the audit trail

**As a** Receptionist Admin or the Owner **I want** to export the filtered audit trail to PDF or Excel **so that** I can keep or share it.

**Traces to:** UC-25 A1 · FR-AUD-02 · ADR 11 · **Depends on:** AUD-01, FND-13

| # | Given | When | Then |
|---|---|---|---|
| 1 | Filters set | I choose *Export PDF* or *Export Excel* | A file with exactly the filtered entries, in my language |
| 2 | — | I export | An `export` entry is recorded before the file is returned |
| 3 | More than 50,000 entries | I export | Asked to narrow the filters |

[↑ Stories](#stories)

---

### AUD-03 Activity tab on a profile

**As the** Owner **I want** a person's activity on their profile **so that** I can review what one staff member did.

**Traces to:** UC-24 A2 · FR-AUD-02 · BR-ACC-14 · W-24 · **Depends on:** AUD-01, ACC-15

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm the Owner on a staff profile | I open *Activity* | Their audit entries: what, when, branch, old / new, reason |
| 2 | — | I filter by period, branch and type | Only matching entries |
| 3 | I'm RA | I open a staff profile | No *Activity* tab; the API refuses |

[↑ Stories](#stories)

---

### AUD-04 Export a patient's data on request

**As a** Receptionist Admin **I want** to export a patient's personal data and appointment history **so that** I can answer their request to see what we hold.

**Traces to:** UC-11 main 2 · FR-DPR-03 · ADR 11 · **Depends on:** BKG-03, FND-13

| # | Given | When | Then |
|---|---|---|---|
| 1 | A patient | I choose *Export data* | A PDF with their details, consent dates and appointments in every branch |
| 2 | — | I export | An `export` entry is recorded |
| 3 | I'm a Receptionist | I try | 403 |

[↑ Stories](#stories)

---

### AUD-05 Correct a patient's data on request

**As a** Receptionist Admin **I want** to correct a patient's data when they ask **so that** we hold accurate data and can show we did.

**Traces to:** UC-11 main 3 · FR-DPR-03 · ADR 04 · **Depends on:** BKG-03

| # | Given | When | Then |
|---|---|---|---|
| 1 | A patient asks for a correction | I edit their data, tick *Data request* and save | Saved; the audit entry lists the changed field names (not values) and the reason "data request" |

[↑ Stories](#stories)

---

### AUD-06 Anonymize a patient on request

**As a** Receptionist Admin **I want** to delete a patient's personal data when they ask, keeping their visits for the records **so that** we respect the request without breaking reports.

**Traces to:** UC-11 main 4 · FR-DPR-03 · Technical Design §5.7 · **Depends on:** BKG-03

| # | Given | When | Then |
|---|---|---|---|
| 1 | A patient | I choose *Delete personal data* and confirm | Name and phone are removed; their appointments stay and show "anonymized patient" |
| 2 | The patient has future appointments | I choose it | They are listed and must be cancelled first |
| 3 | An anonymized patient | Anyone searches for them | Not found |
| 4 | — | It is done | Audited; it can't be undone |

**Notes:** refusal while a balance is open (UC-11 E1) comes with R2 (E09).

[↑ Stories](#stories)

---

### AUD-07 Monthly anonymization after 10 years

**As the** clinic owner **I want** patients not seen for 10 years anonymized every month **so that** we don't keep personal data longer than the law allows.

**Traces to:** UC-12 · FR-DPR-04 · NFR-PRV-04 · BR-ACC-11 · Technical Design §5.7 · ADR 06 · **Depends on:** AUD-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | Patients whose last appointment (or creation) is more than 10 years ago | The monthly job runs | They are anonymized, in batches; one audit entry per batch with the count, user "system" |
| 2 | The job runs twice | — | Nothing changes the second time |
| 3 | A request without the cron secret | It calls the job | 401 |
| 4 | Dated test data | Integration test | Patients reaching 10 years are anonymized by the next run |

[↑ Stories](#stories)

---

### AUD-08 Record who viewed patient lists

**As the** clinic owner **I want** views and exports of patient lists recorded **so that** I can tell who looked at patients' data.

**Traces to:** FR-DPR-05 (Should) · BR-ACC-14 · **Depends on:** FND-09, BKG-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | Anyone | Opens *Patients* (all patients), a patient profile, the paper fallback list or a patient export | A `view` or `export` entry is recorded |
| 2 | Search as I type | — | One entry per opened list, not per key press |

[↑ Stories](#stories)
