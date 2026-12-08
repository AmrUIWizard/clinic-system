# E02 Accounts and access

| | |
|---|---|
| **Code** | ACC |
| **Release** | R1 |
| **Goal** | Every person signs in with their own account, opens one of their branches, and works with their role there. The Owner and the Receptionist Admins manage who works where. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) §2.2, UC-01, UC-02, UC-24, FR-USR · [Business Rules](../../analysis/03-business-rules-catalog.md) BR-ACC, BR-ORG · [Wireframes](../../ux/02-wireframes.md) W-01, W-10, W-22, W-24 · [ADR 03](../../../adr/03-authentication.md), [10](../../../adr/10-email.md) · [Technical Design](../../../architecture/01-technical-design.md) §4.3, §6.2 |

[← E01 Technical foundation](E01-foundation.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E03 Organization and schedules →](E03-organization.md)

**Roles in this file:** **RA** Receptionist Admin · **R** Receptionist · **D** Doctor · **AC** Accountant · **O** Owner. The Owner can do everything an RA can, in every branch (BR-ACC-13).

<!-- stories:start -->
## Stories

Epic issue: [#140](https://github.com/AmrUIWizard/clinic-system/issues/140)

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [ACC-01](#acc-01-sign-in-with-email-and-password) | Sign in with email and password | FND-03, 05, 07, 08 | [#68](https://github.com/AmrUIWizard/clinic-system/issues/68) |
| [ACC-02](#acc-02-session-expiry-and-sign-out) | Session expiry and sign-out | ACC-01 | [#69](https://github.com/AmrUIWizard/clinic-system/issues/69) |
| [ACC-03](#acc-03-choose-and-switch-branch) | Choose and switch branch | ACC-01 | [#70](https://github.com/AmrUIWizard/clinic-system/issues/70) |
| [ACC-04](#acc-04-choose-the-language-and-keep-it) | Choose the language and keep it | ACC-01 | [#71](https://github.com/AmrUIWizard/clinic-system/issues/71) |
| [ACC-05](#acc-05-reset-a-forgotten-password) | Reset a forgotten password | ACC-01, FND-12 | [#72](https://github.com/AmrUIWizard/clinic-system/issues/72) |
| [ACC-06](#acc-06-branch-staff-list-and-add-a-new-person) | Branch staff list and add a new person | ACC-03, FND-09, 12 | [#73](https://github.com/AmrUIWizard/clinic-system/issues/73) |
| [ACC-07](#acc-07-set-the-first-password-from-the-emailed-link) | Set the first password from the emailed link | ACC-06 | [#74](https://github.com/AmrUIWizard/clinic-system/issues/74) |
| [ACC-08](#acc-08-add-an-existing-staff-member-to-the-branch) | Add an existing staff member to the branch | ACC-06 | [#75](https://github.com/AmrUIWizard/clinic-system/issues/75) |
| [ACC-09](#acc-09-change-a-persons-role-in-the-branch) | Change a person's role in the branch | ACC-06 | [#76](https://github.com/AmrUIWizard/clinic-system/issues/76) |
| [ACC-10](#acc-10-deactivate-or-reactivate-a-person-in-the-branch) | Deactivate or reactivate a person in the branch | ACC-06, FND-10 | [#77](https://github.com/AmrUIWizard/clinic-system/issues/77) |
| [ACC-11](#acc-11-replace-the-last-receptionist-admin) | Replace the last Receptionist Admin | ACC-09, 10 | [#78](https://github.com/AmrUIWizard/clinic-system/issues/78) |
| [ACC-12](#acc-12-deactivate-or-reactivate-a-whole-account) | Deactivate or reactivate a whole account | ACC-10 | [#79](https://github.com/AmrUIWizard/clinic-system/issues/79) |
| [ACC-13](#acc-13-owners-staff-list-of-all-branches) | Owner's staff list of all branches | ACC-06 | [#80](https://github.com/AmrUIWizard/clinic-system/issues/80) |
| [ACC-14](#acc-14-my-profile-and-password-change) | My profile and password change | ACC-01 | [#81](https://github.com/AmrUIWizard/clinic-system/issues/81) |
| [ACC-15](#acc-15-staff-profile-and-email-change) | Staff profile and email change | ACC-13, 14 | [#82](https://github.com/AmrUIWizard/clinic-system/issues/82) |
<!-- stories:end -->

---

### ACC-01 Sign in with email and password

**As a** staff member **I want** to sign in with my email and password **so that** I work under my own account.

**Traces to:** UC-01 main, E1, E2 · FR-USR-01 · NFR-SEC-02, 03 · W-01 · ADR 03 · **Depends on:** FND-03, 05, 07, 08

| # | Given | When | Then |
|---|---|---|---|
| 1 | An active account | I enter the right email and password | I'm signed in and see the branch list (ACC-03) |
| 2 | A wrong email **or** password | I sign in | One general message that never says which field was wrong |
| 3 | 5 failures in a row for one email | I try again, even with the right password | Refused for 15 minutes (NFR-SEC-03) |
| 4 | A deactivated account | I sign in with the right password | Refused |
| 5 | More than 10 sign-in requests a minute from one IP | — | 429 |
| 6 | A successful sign-in | — | The session token is 256 random bits; only its `sha256` is stored; the web server sets it as an `HttpOnly`, `Secure`, `SameSite=Lax` cookie; passwords are checked against Argon2id |
| 7 | A server function that changes data | It is called without the right `X-CSRF-Token` | Refused by the web server |

[↑ Stories](#stories)

---

### ACC-02 Session expiry and sign-out

**As a** staff member **I want** my session to end when I leave the desk or sign out **so that** no one else works under my name.

**Traces to:** NFR-SEC-04 · ADR 03 · **Depends on:** ACC-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm signed in | I do nothing for 30 minutes | My next action returns me to sign-in |
| 2 | I'm active all day | 12 hours pass since sign-in | I must sign in again |
| 3 | I'm signed in | I choose *Sign out* | The session is deleted; the old token no longer works |
| 4 | I sign in or change my password | — | A new token is created and the old session deleted (rotation) |

[↑ Stories](#stories)

---

### ACC-03 Choose and switch branch

**As a** staff member **I want** to see only my branches after sign-in and open one **so that** I work with my role there and see only that branch's data.

**Traces to:** UC-01 main 2 – 3, A3, E3, E4 · FR-USR-06 · BR-ORG-04, 05, 06 · W-22 · ADR 03 · **Depends on:** ACC-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm active in branches A and B, deactivated in C | I sign in | The list shows A and B with my role in each; not C |
| 2 | I'm active in one branch only | I sign in | The list still shows that one branch (BR-ORG-06) |
| 3 | I'm the Owner | I sign in | Every **active** branch is listed |
| 4 | I choose A | — | The home screen for my role in A opens; the top bar shows A and *Switch branch* |
| 5 | I'm in A | I choose *Switch branch* and open B | I work with my role in B and see only B's data |
| 6 | I'm active in no branch | I sign in | Refused: "contact your Receptionist Admin" (E3) |
| 7 | I ask the API to open branch C where I'm not active | — | 403; the session's branch doesn't change |
| 8 | I'm working in A | I'm deactivated in A (ACC-10) | My next request gets 403 `branch_access_revoked` and I return to the branch list (E4) |

[↑ Stories](#stories)

---

### ACC-04 Choose the language and keep it

**As a** staff member **I want** to switch between Arabic and English at any time **so that** I work in the language I read best.

**Traces to:** UC-01 A1 · FR-USR-04 · NFR-USE-03 · **Depends on:** ACC-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | Any screen, incl. sign-in | I switch the language | The screen changes language and direction at once, without losing what I typed |
| 2 | I'm signed in | I switch to English and sign in later on another computer | English is used (saved on my account) |
| 3 | Emails to me | — | Sent in my saved language |

[↑ Stories](#stories)

---

### ACC-05 Reset a forgotten password

**As a** staff member **I want** to reset my password by email **so that** I can get back in without calling anyone.

**Traces to:** UC-01 A2 · NFR-SEC-02 · W-01 · ADR 03, 10 · **Depends on:** ACC-01, FND-12

| # | Given | When | Then |
|---|---|---|---|
| 1 | Any email typed | I ask for a reset | The same message is shown whether the email exists or not |
| 2 | An active account | I ask for a reset | A single-use link valid **30 minutes** is emailed; only its hash is stored |
| 3 | A valid link | I set a password of 10 or more characters | It is saved; I can sign in with it; the link no longer works |
| 4 | A password shorter than 10 characters | I save | Refused |
| 5 | A used or expired link | I open it | Refused with a way to ask for a new one |
| 6 | A deactivated account | I ask for a reset | No email is sent (same message as row 1) |
| 7 | The reset is saved | — | All my open sessions end (decision D2) |

[↑ Stories](#stories)

---

### ACC-06 Branch staff list and add a new person

**As a** Receptionist Admin **I want** to see my branch's staff and add a new person with their role **so that** new staff can start working.

**Traces to:** UC-02 main (new person), E1 · FR-USR-03 · BR-ACC-06, 07, 12, BR-ORG-02, 04 · W-10 · ADR 10 · **Depends on:** ACC-03, FND-09, 12

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm RA of branch A | I open *Accounts* | I see A's members: name, email, role, active / deactivated |
| 2 | *Add person → new person* | I enter name, email and role **Receptionist** or **Doctor** (doctor also needs a field) | The account and A-membership are created; a set-password link valid **24 h** is emailed |
| 3 | I'm RA | I try to create a Receptionist Admin or Accountant | Not offered; the API refuses (BR-ACC-12) |
| 4 | I'm the Owner in branch A | I add a new person | Any role can be chosen |
| 5 | The email is already used | I save | Refused, with an offer to add that existing staff member instead (E1) |
| 6 | The person has not set a password | I choose *Send a new link* | A new 24 h link is sent; the old one stops working |
| 7 | I'm a Receptionist, Doctor or Accountant | I open *Accounts* or call the API | Not in my menu; 403 |

[↑ Stories](#stories)

---

### ACC-07 Set the first password from the emailed link

**As a** new staff member **I want** to set my own password from the emailed link **so that** nobody else ever knows it.

**Traces to:** UC-02 main 3 · BR-ACC-07 · NFR-SEC-02 · ADR 03 · **Depends on:** ACC-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | A valid set-password link | I enter a password of 10 or more characters twice | It is saved and I go to sign-in |
| 2 | The link is older than 24 hours or already used | I open it | Refused: "ask your Receptionist Admin for a new link" |
| 3 | The two passwords differ, or it is too short | I save | Refused, nothing saved |

[↑ Stories](#stories)

---

### ACC-08 Add an existing staff member to the branch

**As a** Receptionist Admin **I want** to add someone who already works in another branch **so that** one person keeps one account.

**Traces to:** UC-02 main (existing), E2 · FR-USR-03 · BR-ORG-04 · W-10 · **Depends on:** ACC-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | *Add person → existing staff member* | I search by part of a name or email | Matching staff are listed |
| 2 | I pick a person and a role (RA: Receptionist or Doctor) | I save | They become a member of my branch with that role; they see it at their next sign-in or *Switch branch*; no email is needed |
| 3 | The person is already active in my branch | I pick them | Refused, showing their current role (E2) |
| 4 | The person is deactivated in my branch | I pick them | I'm sent to *Reactivate* (ACC-10) |
| 5 | A doctor added to a second branch | — | Their field is the same in every branch (BR-ORG-02) |

[↑ Stories](#stories)

---

### ACC-09 Change a person's role in the branch

**As a** Receptionist Admin **I want** to change a member's role in my branch **so that** the account matches the person's job here.

**Traces to:** UC-02 A6, E4 · FR-USR-03, 10 · BR-ORG-04, 09 · W-10 · **Depends on:** ACC-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm RA of A | I change a receptionist to doctor (with a field) or back | Saved; their next request in A uses the new role; their role in other branches is unchanged |
| 2 | The member is another **Receptionist Admin** | I look at their row | No actions are shown; the API refuses (BR-ORG-09) |
| 3 | I'm the Owner | I change any member's role in any branch, incl. to or from RA | Saved; for the last RA see ACC-11 |
| 4 | I'm RA | I try to give anyone the RA or Accountant role | Not offered; the API refuses |
| 5 | Two people edit the same member | The second saves an old version | 409, asked to reload |

[↑ Stories](#stories)

---

### ACC-10 Deactivate or reactivate a person in the branch

**As a** Receptionist Admin **I want** to deactivate a person in my branch only **so that** they lose access here at once but keep their other branches.

**Traces to:** UC-02 A1, A3, E4 · FR-USR-07, 10 · BR-ORG-05, 09 · W-10 · ADR 03, 07 · **Depends on:** ACC-06, FND-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | A member of A who also works in B | I choose *Deactivate in this branch* and confirm | They lose A at once (next request 403, open screen returns to the branch list); B is untouched |
| 2 | A deactivated member | I choose *Reactivate*, with the same or a new role | They see A again in their branch list |
| 3 | The member is another RA | — | No action shown; the API refuses (BR-ORG-09); only the Owner can |
| 4 | The member is the **last** active RA of A | The Owner deactivates them | ACC-11 applies |
| 5 | I'm RA and another active RA remains in A | I deactivate myself | Allowed (decision D4) |
| 6 | I'm the only active RA of A | I try to deactivate myself | Refused: only the Owner can, with a replacement (ACC-11, decision D4) |

**Notes:** a doctor with future appointments is handled by the call list (UC-02 A4 → E03).

[↑ Stories](#stories)

---

### ACC-11 Replace the last Receptionist Admin

**As the** Owner **I want** to be asked for a new Receptionist Admin when I remove the last one **so that** every branch always has someone to run it.

**Traces to:** UC-02 E3 · FR-USR-09 · BR-ORG-08 · W-10 · Technical Design §4.3 · **Depends on:** ACC-09, 10

| # | Given | When | Then |
|---|---|---|---|
| 1 | A has one active RA | I deactivate them or change their role | A dialog asks me to pick another member of A (or add a person) as RA first |
| 2 | I pick a replacement | I save | Both changes are saved together, in one transaction, with audit entries |
| 3 | I cancel the dialog | — | Nothing changes |
| 4 | A has two active RAs | I deactivate one | No dialog |
| 5 | Two Owner sessions remove each of the two RAs at the same moment | — | One succeeds, the other is refused (branch row locked); A keeps an RA |

[↑ Stories](#stories)

---

### ACC-12 Deactivate or reactivate a whole account

**As the** Owner **I want** to deactivate the account of a person who leaves the clinic **so that** they lose every branch while their history stays.

**Traces to:** UC-02 A2 · FR-USR-03 · BR-ACC-04 · ADR 03 · **Depends on:** ACC-10

| # | Given | When | Then |
|---|---|---|---|
| 1 | A person who leaves | I deactivate the account | They lose all branches; **all their sessions are deleted**; sign-in is refused |
| 2 | A deactivated account | I look at old appointments and audit entries | They still show the person's name; nothing is deleted |
| 3 | A deactivated account | I reactivate it | They can sign in; their branch memberships are as they were |
| 4 | The person is the last RA of a branch | I deactivate the account | ACC-11 applies for that branch |
| 5 | I'm RA and the person works only in my branch | I deactivate the account | Allowed (decision D1) |
| 6 | I'm RA and the person also works in another branch | I try | Not offered; the API refuses; only the Owner can (decision D1) |

[↑ Stories](#stories)

---

### ACC-13 Owner's staff list of all branches

**As the** Owner **I want** one list of all staff with their branches and roles **so that** I see who works where.

**Traces to:** UC-02 A5 · FR-USR-11 · BR-ACC-13 · W-10 (Owner) · **Depends on:** ACC-06

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm the Owner | I open *Accounts (all branches)* | Every member of every active branch, with a *Branches* column (each branch and role there) |
| 2 | — | I filter by branch and / or role | Only matching people are listed |
| 3 | — | I search by part of a name, email or phone | Matching people are listed |
| 4 | — | I click a row | Their profile opens (ACC-15) |
| 5 | I'm RA | I call the all-branches list | 403; I only get my branch's list (ACC-06) |
| 6 | A deactivated branch | — | Its memberships are not shown until it is reactivated (UC-22 A2) |

[↑ Stories](#stories)

---

### ACC-14 My profile and password change

**As a** staff member **I want** to see and edit my profile **so that** my name, phone and password are right.

**Traces to:** UC-24 main, E2 · FR-USR-04, 08 · BR-ACC-15 · NFR-SEC-02 · W-24 · ADR 03 · **Depends on:** ACC-01

| # | Given | When | Then |
|---|---|---|---|
| 1 | Any role | I click my name in the menu | My profile: name, email, phone, date joined, my branches and roles |
| 2 | — | I change name, phone or language and save | Saved and audited |
| 3 | — | I look at my email | It is locked: "Ask your Receptionist Admin to change it" |
| 3a | I'm the Owner | I change my own email and re-enter my password | Saved; a notice goes to the old and the new address (decision D3) |
| 4 | — | I change my password with the right current password and a new one of 10+ characters | Saved; this session is rotated; my other sessions end (decision D2) |
| 5 | A wrong current password | I save | The password is not changed (E2); 5 wrong tries lock as in ACC-01 |
| 6 | — | I send a changed email to `PATCH /me` | Refused |

[↑ Stories](#stories)

---

### ACC-15 Staff profile and email change

**As a** Receptionist Admin **I want** to open a staff member's profile and correct their email **so that** they keep getting their account emails.

**Traces to:** UC-24 A1, E1 · FR-USR-08, 10 · BR-ACC-15, BR-ORG-09 · W-24 · ADR 03 · **Depends on:** ACC-13, 14

| # | Given | When | Then |
|---|---|---|---|
| 1 | I'm RA of A | I open a member of A from *Accounts* | Their profile; I can change their email and their role in A (ACC-09) |
| 2 | — | I change the email | Saved; a notice goes to the **old and the new** address; their sessions stay valid |
| 3 | The email is used by someone else | I save | Refused (E1) |
| 4 | The person is not a member of A | I open their profile through the API | 403 |
| 5 | The person is another RA | I try to edit | Not offered; the API refuses (BR-ORG-09) |
| 6 | I'm the Owner | I open any user's profile | I can change their email; the *Activity* tab comes with E06 |

[↑ Stories](#stories)

---

## Decisions

Made in the #11 review (2026-12-08), approved by the clinic owner; carried into the SRS, the Business Rules and ADR 03 by change request #51.

| # | Decision | Why | Stories |
|---|---|---|---|
| D1 | A Receptionist Admin can deactivate a **whole account** only when the person works in **no other branch**; otherwise only the Owner can. | A Receptionist Admin manages their own branch only (BR-ACC-06, BR-ORG-05). Deactivating the account would also remove the person from branches they don't run. | ACC-12 |
| D2 | After a password **reset or change**, **all** the user's other sessions end. | A reset or change usually means the old password may be known to someone else; ending every session shuts them out at once. ADR 03 only rotated the current session. | ACC-05, ACC-14 |
| D3 | The **Owner** changes their own sign-in email, after re-entering their password. | Nobody is above the Owner, so the "someone else changes it" rule (BR-ACC-15) can't apply. The password check proves it is really them; the notice to both addresses warns them if it wasn't. | ACC-14 |
| D4 | A Receptionist Admin can deactivate **themselves** in a branch only while another active Receptionist Admin remains. | Every branch needs an active Receptionist Admin (BR-ORG-08). A Receptionist Admin can't give anyone that role, so they can't name their own replacement; only the Owner can. | ACC-10 |
