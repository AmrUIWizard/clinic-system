# 04. Audit trail written by the app, append-only table

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-AUD-01, 02 · NFR-AUD-01 · FR-DPR-03, 04, 05 · BR-ACC-14 · UC-24 A2 · UC-25

[← Back to ADRs](README.md)

## Context

- Record every create, change and status change of appointments, schedules, accounts, prices and payments: **who, when, old value, new value, reason** (FR-AUD-01).
- Receptionist Admin (their branch) and Owner (all branches) view it with filters: **period, user, role, branch, type, action, only with a reason, free text** (patient, record or reason); export to PDF or Excel (FR-AUD-02, UC-25).
- The Owner sees each user's activity on their profile (UC-24 A2).
- **Nobody** can change or delete it (NFR-AUD-01); kept 10 years.
- Log who viewed or exported patient lists, reports and the audit trail itself (FR-DPR-05, BR-ACC-14).
- Anonymization must not leave patient names or phones in old audit entries (FR-DPR-03, 04).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Database triggers | Can't be forgotten | Don't know the user, role or reason; logic hidden in SQL |
| **Written by the app in the same transaction** | Knows user, role, branch, reason; readable code | Every change must go through the audit helper |
| Separate log service | Isolated | Extra infrastructure; not in the same transaction |

## Decision

**Table** `audit_entry`:

| Column | Meaning |
|---|---|
| `id`, `at` | Entry id, time |
| `user_id`, `role` | Who, and their **role at that moment** (roles change and differ by branch) |
| `branch_id` | The branch the user had open; `NULL` for owner actions outside a branch (e.g. creating a branch) |
| `type` | appointment, schedule, account, branch, patient data, day close, price, payment, view / export (UC-25) |
| `entity_id` | The record changed |
| `action` | create, change, status change, cancel, deactivate / reactivate, view, export |
| `old`, `new` | Changed fields only (`jsonb`) |
| `reason` | Free text, if any |

**Writing**
- Each module writes the entry with one helper, **in the same transaction** as the change — if one fails, both fail.
- The database role the API uses has **`INSERT` and `SELECT` only** on `audit_entry`; `UPDATE` and `DELETE` are revoked, so even a bug can't change history. Only migrations run with a stronger role.
- Views and exports (FR-DPR-05), including opening and exporting the audit trail, are entries with `action = 'view'` / `'export'`.

**Patient personal data**
- Entries refer to patients by **id only**. For a change to a patient's own details (UC-11 correct), `old` / `new` list **which fields changed** (`{"changed": ["phone"]}`), not their values.
- After anonymization the patient row is blank, so the history shows "anonymized patient" and keeps nothing to remove.

**Who sees what**
- Receptionist Admin: entries with `branch_id` = their branch. A change to shared data (a patient, a staff profile) belongs to the branch where it was made.
- Owner: everything, including `branch_id IS NULL`, except entries of a **deactivated branch**, which reappear when it is reactivated (UC-22 A2); the *Activity* tab is the same query filtered by `user_id`.

**Searching**
- Indexes: `(branch_id, at DESC)`, `(user_id, at DESC)`, `(type, entity_id)`.
- Free text on reason and record uses a `pg_trgm` index; free text on a patient matches the **current** patient name through a join, so anonymized patients are not found.
- Exports use the same filtered query; an export writes its own entry.

## Consequences

- An integration test checks that every write endpoint creates an audit entry.
- A test checks that `UPDATE` / `DELETE` on `audit_entry` fails for the API role.
- The audit trail can't show a patient's old phone number; the patient record shows the current one.
- 10 years ≈ a few million rows, fine for PostgreSQL with these indexes.
