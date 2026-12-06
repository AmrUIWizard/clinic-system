# 04. Audit trail written by the app, append-only table

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-AUD-01, 02 · NFR-AUD-01 · FR-DPR-03, 04, 05

[← Back to ADRs](README.md)

## Context

- Record every create, change and status change of appointments, schedules, accounts, prices and payments: **who, when, old value, new value, reason** (FR-AUD-01).
- Receptionist Admin and Owner can view and filter it; **nobody** can change or delete it (FR-AUD-02, NFR-AUD-01), kept 10 years.
- Log who viewed or exported patient lists and reports (FR-DPR-05).
- Anonymization must not leave patient names in old audit entries (FR-DPR-03, 04).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Database triggers | Can't be forgotten | Don't know the user or reason; logic hidden in SQL |
| **Written by the app in the same transaction** | Knows user, reason, action; readable code | Every change must go through the audit helper |
| Separate log service | Isolated | Extra infrastructure; not in the same transaction |

## Decision

- One table `audit_entry`: `id, at, user_id, branch_id, entity, entity_id, action, old (jsonb), new (jsonb), reason`.
- Each module writes the entry with one helper, **in the same transaction** as the change — if one fails, both fail.
- The database role the API uses has **`INSERT` and `SELECT` only** on `audit_entry`; `UPDATE` and `DELETE` are revoked, so even a bug can't change history.
- Views and exports (FR-DPR-05) go into the same table with `action = 'view'` / `'export'`.
- Audit entries store **ids, not patient names or phones**; after anonymization the patient row is blank, so the history shows "anonymized patient".

## Consequences

- An integration test checks that every write endpoint creates an audit entry.
- A test checks that `UPDATE` / `DELETE` on `audit_entry` fails for the API role.
- Indexes on `(entity, entity_id)` and `(at)` for filtering; 10 years ≈ a few million rows, fine for PostgreSQL.
