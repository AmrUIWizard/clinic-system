# Wireframes

| | |
|---|---|
| **Phase** | 2 · UX |
| **Version** | 1.5 (Baselined) |
| **Author** | Business Analyst / Designer |
| **Related issue** | #8 |
| **Based on** | [User Journeys](01-user-journeys.md) v1.1 · [SRS](../analysis/05-software-requirements.md) v1.4 |

[← Back to UX](README.md) · [User journeys](01-user-journeys.md)

---

## ▶ [Open the clickable wireframes](https://amruiwizard.github.io/clinic-system/docs/product/ux/prototype/)

The wireframes are a **clickable HTML page**: open the link above (Ctrl / ⌘ + click to open it in a new tab). You can click through every screen the way the staff will use it, switch the role (receptionist, Receptionist Admin, doctor, accountant, owner), switch Arabic / English, and try the usability tasks T1 … T5. Sample data only — nothing is saved.

| | |
|---|---|
| **Link** | <https://amruiwizard.github.io/clinic-system/docs/product/ux/prototype/> — the page served by GitHub Pages from [prototype/index.html](prototype/index.html) in this repo |
| **Source file** | [prototype/index.html](prototype/index.html) — one self-contained file. On GitHub this link shows the **code**; the link above shows the **page**. |
| **Until the repo is public** | The link works once the repo is public and GitHub Pages is on (Settings → Pages → *Deploy from a branch* → `main` / `/ (root)`). Until then, download the file and open it in a browser. |

## 1. Purpose and conventions

- The wireframes fix **what is on each screen, what each button does and how screens connect**. They use the same design system as the team's earlier prototype (sidebar app shell, Geist font, primary green `#138F70`); the clinic name and logo are placeholders.
- Every screen shows its **ID (`W-xx`)**, its release (**R1** / **R2**) and the requirements it comes from (`UC-xx`, `FR-…`, `NFR-…`, `BR-…`, `J-xx`), so it can be traced back to the [SRS](../analysis/05-software-requirements.md).
- **Arabic first, right-to-left**, with an English switch (P8, NFR-USE-03). Numbers, phone numbers and times stay left-to-right.
- **Statuses** use the same colour everywhere: Booked (blue), Arrived (amber), Completed (green), Cancelled (grey), No-show (red).
- **Forms** follow one pattern on every screen: the label sits above its field, one column, required fields marked `*`. A choice that opens more fields (for example *Book by → Field* or *Late → Arrives at*) shows them on the next line, under the choice, with its own label. Errors are shown under the field, in words that say how to fix it.
- **Dates** are picked from one date field (no extra *Today* / *Tomorrow* buttons). Small edits — reschedule, add discount, new account, change share, add insurer, edit patient — open in a **dialog** over the page, so the user never loses their place.
- The prototype clock is fixed at **Sat 12 Dec, 16:20** so the sample day always looks the same. **Reset sample data** at the top starts again.

## 2. App frame and menus

Every screen after sign-in sits in the same frame: top bar (clinic, **open branch with a *Switch branch* link**, patient search, role, language), menu on the side (on top on a phone), content in the middle. The menu depends on the role (SRS §2.2). The user's name at the bottom of the menu opens **My profile** (W-24) for every role.

| Role | Menu |
|---|---|
| Receptionist | Today · Book · Patients · Doctor late / absent (count) · End of day · Visit fee (R2) · Extras / split (R2) · Daily cash (R2) · Printouts |
| Receptionist Admin | Same as receptionist + Doctors & schedules · Accounts · Audit trail · Price list (R2) · Refunds (R2) |
| Doctor | My day · My earnings (R2) |
| Accountant | Daily cash · Reports |
| Owner | Dashboard · Branches · Accounts (all branches) · Audit trail · the Receptionist Admin menu for the open branch · Reports · Doctors' share % and insurers |

## 3. Screen list

| ID | Screen | Users | Release | Use cases | Journeys |
|---|---|---|---|---|---|
| W-01 | Sign in | All | R1 | UC-01 | — |
| W-02 | Today (reception home) | Receptionists | R1 | UC-05, 08 | J-01, 03 |
| W-03 | Patients: today's patients and all patients, with search | Receptionists | R1 | UC-05 | J-01 |
| W-04 | Book an appointment | Receptionists | R1 | UC-05, 06 | J-01, 03 |
| W-05 | Appointment details | Receptionists | R1 | UC-06, 07 | — |
| W-06 | Check-in | Receptionists | R1 | UC-08 | J-03 |
| W-07 | Doctor late or absent + call list | Receptionists | R1 | UC-04 | J-02, 08 |
| W-08 | End-of-day review | Receptionists, Receptionist Admin | R1 | UC-10 | J-04 |
| W-09 | Doctor schedule | Receptionist Admin | R1 | UC-03 | J-08 |
| W-10 | Accounts: the open branch (Receptionist Admin) or all branches with filters (Owner) | Receptionist Admin, Owner | R1 | UC-02 | — |
| W-11 | Doctor: My day — timeline with breaks and a *Ready* switch (computer and phone) | Doctor | R1 | UC-09 | J-05 |
| W-12 | Doctor: My earnings | Doctor | R2 | UC-20 | J-05 |
| W-13 | Visit fee at check-in | Receptionists | R2 | UC-14 | J-03 |
| W-14 | Extra charges and split payment | Receptionists | R2 | UC-15, 16 | J-03 |
| W-15 | Refund or correct a payment | Receptionist Admin | R2 | UC-17 | — |
| W-16 | Daily cash | Receptionists, Accountant | R2 | UC-18 | J-06 |
| W-17 | Reports | Accountant, Owner | R2 | UC-19 | J-06, 07 |
| W-18 | Owner settings: share % and insurers | Owner | R2 | UC-21 | J-07 |
| W-19 | Price list | Receptionist Admin | R2 | UC-13 | — |
| W-20 | Printouts on A4: receipt, consent form, paper fallback list | — | R1 / R2 | — | J-03 |
| W-21 | Patient profile: details, upcoming appointments with actions, visit history | Receptionists | R1 | UC-05, 06, 07 | J-01 |
| W-22 | Choose a branch (after sign-in, and from *Switch branch*) | All | R1 | UC-01 | — |
| W-23 | Branches: list, create, edit, deactivate | Owner | R1 | UC-22 | — |
| W-24 | Profile: own profile for every user; staff profile with *Activity* tab for the Owner | All | R1 | UC-24 | — |
| W-25 | Owner dashboard: all branches, one branch or side by side | Owner | R1 / R2 | UC-23 | J-07 |
| W-26 | Audit trail of all users, with filters | Receptionist Admin (own branch), Owner (all) | R1 | UC-25 | — |

### Key rules shown in the screens

| Screen | Rule | Ref |
|---|---|---|
| W-01 | Error never says whether the email or the password is wrong; locked after 5 tries for 15 minutes | UC-01 E1, NFR-SEC-03 |
| W-02 | Doctor status: free / with patient / not ready / late / absent; free rows open booking with doctor and time filled in; warning bar while call-list items are open. A booked patient whose time has passed shows *Not arrived* → **No-show (provisional)**. When a doctor is free and one of their checked-in patients is waiting for a later time, the row shows **Move earlier** | FR-ATT-04, FR-ATT-08, FR-BKG-03, P4 |
| W-03 | Two lists: today's patients and all patients; search by name or phone; a row opens the patient profile (W-21) | FR-BKG-02 |
| W-04 | Three steps on one page: 1 patient (search an existing patient first, or add a new one — consent tick required), 2 visit, 3 date and time. Only free times that fit the visit length, inside the schedule and outside breaks; a time taken meanwhile is refused with a clear message (try 18:00 to see it); walk-in books today | FR-BKG-02, 03, 04, 07, BR-BKG-08, FR-DPR-01 |
| W-05 | Only the actions allowed for the status and role; cancel needs a reason and is refused when a balance is due there; undo "completed" only by the Receptionist Admin. After the start time: *No-show (provisional)*; for a provisional No-show who turns up: *Reschedule…*; for a waiting patient when the doctor is free: *Move earlier* | FR-BKG-08, 10, FR-ATT-08, UC-09 E1 |
| W-06 | First visit: check-in blocked until the signed consent form is ticked | FR-DPR-01 |
| W-07 | Call list sorted "already here" first; quick move to the same field the same day, or *Reschedule…* in a dialog without leaving the list; only with the patient's agreement; "not reached" stays open. A "How to work through the call list" box lists the steps (usability finding F-01). Recording late / absent / leaving early / leave shows the matching time or dates under the choice | FR-BKG-09, FR-SCH-05, UC-04 A2 |
| Reschedule dialog (W-05, W-07, W-21) | New date and free time (same doctor or any doctor in the field); optional apology discount (1 – 50 %, reason required). If the patient already paid, the refund = paid × agreed %, and the dialog cannot be saved until the receptionist confirms the money was given back (R2) | FR-BKG-08, UC-04, UC-17 |
| W-08 | Close the day only by the Receptionist Admin, and only when all three tabs are empty. The *Not checked in* tab also lists the provisional no-shows, marked as such, with *Confirm No-show*. A "How to close the day" box lists the steps (usability finding F-02) | FR-ATT-05, 06, BR-ATT-02, 06 |
| W-09 | Standing schedule under 8 h a week cannot be saved; reduced week needs a reason | FR-SCH-03, BR-OVR-03 |
| W-11 | The day as a timeline: visits, the break, free gaps and a *now* line. "Visit completed" asks for confirmation; no undo for the doctor. After finishing early the doctor sets *Ready for the next patient* on or off; reception sees FREE or NOT READY | FR-ATT-04 |
| W-12 | PIN first (prototype PIN 1234); locked after 5 wrong tries; own visits and share only | NFR-SEC-05, FR-RPT-06 |
| W-13 | Calculation shown line by line (1,000 → 700 → insurer 560 → patient 140 → apology 50 % → 70); visit fee paid in full | FR-PAY-03, 05 |
| W-14 | Split only for extras, at least 50 % now, next appointment booked | FR-PAY-06 |
| W-21 | From the profile: book, check in (today), reschedule, cancel (reason required), edit details. Visit history without medical notes | FR-BKG-08, FR-DPR-01 |
| W-10 (Owner) | All members of all branches with a *Branches* column (branch and role), filters by branch and role, search by name, email or phone; a row opens the profile (W-24) | FR-USR-11 |
| W-10 | Deactivating or changing the role of the **last** Receptionist Admin opens a dialog to choose the new Receptionist Admin first. A Receptionist Admin sees no actions on another Receptionist Admin's row | FR-USR-09, 10, BR-ORG-08, 09 |
| W-10 | *Add person* dialog: choose **existing staff member** (search by name or email) or **new person**, then the role in this branch. Each row has *Deactivate in this branch*; a person deactivated here keeps their other branches | FR-USR-03, 07, BR-ORG-04, 05 |
| W-22 | Lists only the branches the user is active in, also when there is one; each shows the user's role there. No branches → sign-in refused with a message | FR-USR-06, BR-ORG-06 |
| W-23 | Owner only. Create branch (name AR / EN, address, phone) **with its first Receptionist Admin** (existing staff member or new person), then W-10 opens for that branch. Deactivate asks for confirmation and lists future appointments first; no delete | FR-SCH-08, BR-ORG-03 |
| W-24 | Own profile: edit name, phone, language; change password with the current password. Email is shown locked, with "Ask your Receptionist Admin to change it". The Owner and the branch's Receptionist Admin can change the email of staff. Owner only: *Activity* tab with the person's audit entries, filtered by period, branch and type | FR-USR-08, FR-AUD-02, BR-ACC-14, 15 |
| W-25 | Period (today, week, month) and view (all branches, one branch, side by side). R1 cards: appointments, completed, no-shows, cancellations, utilisation, new patients, with change from the previous period; per-branch and per-doctor tables. R2 cards (revenue, discounts, balances) shown greyed until Release 2 | FR-RPT-07, 08 |
| W-26 | Filters: from / to date, user, role, branch (Owner only), type, action, *Only with a reason*, free text; *Clear filters*; count of matching entries. Columns: when, who (role), branch, what, old → new, reason; a row opens all details. *Export PDF / Excel* is recorded. No edit or delete anywhere | FR-AUD-02, FR-DPR-05, BR-ACC-14 |
| W-15 – W-19 | Original payments, prices and percentages are never overwritten; changes are new lines with a date | UC-13, 17, 21 |

## 4. Screen map

```mermaid
flowchart LR
  W01["W-01 Sign in"] --> W22["W-22 Choose branch"]
  W22 --> W02["W-02 Today"]
  W02 --> W04["W-04 Book"]
  W02 --> W03["W-03 Patients"]
  W03 --> W21["W-21 Patient profile"]
  W21 --> W04
  W21 --> RS(["Reschedule dialog"])
  W02 --> W05["W-05 Appointment"]
  W05 --> RS
  W05 --> W06["W-06 Check-in"]
  W06 --> W13["W-13 Visit fee (R2)"]
  W13 --> W14["W-14 Extras / split (R2)"]
  W14 --> W04
  W02 --> W07["W-07 Doctor late / absent"]
  W07 --> RS
  W02 --> W08["W-08 End of day"]
  W09["W-09 Doctor schedule"] --> W07
  W22 --> W11["W-11 Doctor: My day"]
  W11 --> W12["W-12 My earnings (R2)"]
  W22 --> W16["W-16 Daily cash (R2)"]
  W22 --> W17["W-17 Reports (R2)"]
  W22 --> W25["W-25 Owner dashboard"]
  W22 --> W23["W-23 Branches (Owner)"]
  W23 --> W10["W-10 Accounts"]
  W10 --> W24["W-24 Profile"]
  W22 --> W26["W-26 Audit trail"]
  W17 --> W18["W-18 Owner settings (R2)"]
```

## 5. Open points for the prototype

| # | Point | Decide with | Status |
|---|---|---|---|
| 1 | Clinic name and logo (colours: green, agreed) | Owner | Open — needed before the build, not for the wireframes |
| 2 | Exact consent form text | Owner, legal adviser | Open — needed before go-live |
| 3 | Does reception want sound or a pop-up when a doctor becomes free, or is the status colour enough? | Receptionists (usability check) | ✅ Decided: **a sound** (usability check Q1) |
| 4 | Is "Copy for WhatsApp" useful, or do they type the time themselves? | Receptionists (usability check) | ✅ Decided: **useful, keep it** (Q2) |
| 5 | Apology discount: is 1 – 50 % the right range, and is there a usual % to suggest? | Owner | ✅ 1 – 50 % kept with the owner's approval of v1.0; a suggested default can be added later by change request |
| 6 | Do doctors want the *Ready* switch, or is "Visit completed" enough to tell reception they are free? | Doctors | ✅ Kept with the owner's approval of v1.0; to confirm with the doctors in the first weeks of use |

## Revision history

| Version | Date | Change | Source | Approved by |
|---|---|---|---|---|
| 0.1 | 2026-12-05 | Initial wireframes W-01 … W-20, app frame, screen map | #8 | — |
| 0.2 | 2026-12-05 | ASCII drawings replaced by the clickable HTML wireframes (green palette, Arabic / English, all 20 screens, tasks T1 … T5) | #8 | — |
| 0.3 | 2026-12-05 | UX review of every form (labels above, one column, dependent fields underneath, one date field). Book in three steps with patient first. W-03 becomes the patient list; new W-21 patient profile. Reschedule in a dialog with apology discount and refund confirmation. Late / absent form redesigned. Doctor's day as a timeline with breaks and a *Ready* switch | #8 | — |
| 1.0 | 2026-12-06 | Baselined after the usability check: instruction boxes on W-07 and W-08 (F-01, F-02), *Home* in the View as bar, open points 3 – 6 decided | #8 | Clinic owner |
| 1.1 | 2026-12-07 | Branch management: new W-22 choose branch, W-23 branches (Owner); W-10 add existing staff and deactivate per branch; open branch and *Switch branch* in the top bar | #42 | Clinic owner |
| 1.2 | 2026-12-07 | Owner powers and profiles: W-10 owner view of all branches with filters, last Receptionist Admin dialog, no actions on another Receptionist Admin; W-23 first Receptionist Admin on create; new W-24 profile, W-25 owner dashboard, W-26 audit trail with filters; owner menu includes the Receptionist Admin menu | #44 | Clinic owner |
| 1.3 | 2026-12-07 | W-24: no profile photo | — | Clinic owner |
| 1.4 | 2026-12-07 | W-02, W-05: *No-show (provisional)* after the start time and *Move earlier*; W-08 confirms provisional no-shows; W-20 all printouts on A4 | #47 | Clinic owner |
| 1.5 | 2026-12-07 | Header: based on User Journeys v1.1; prototype W-20 receipt on A4 (missed in 1.4) | #47, #49 | Clinic owner |
