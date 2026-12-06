# 01. Modular monolith

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** BRD C-01, C-02, C-04 · BRQ-23 · NFR-SCL-01 · NFR-SEC-06 · FR-BKG-04 · FR-AUD-01

[← Back to ADRs](README.md)

## Context

- USD 20k and 6 months for both releases, small team (C-01, C-02).
- Small load: 5 branches, 300 appointments / day / branch (NFR-SCL-01).
- Booking + audit entry, and later payment + balance + receipt, must save in **one transaction**.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Microservices | Deploy and scale parts separately | Cross-service transactions, more infrastructure and cost; scale doesn't need it |
| Plain monolith | Fastest start | R2 tangles with R1 as code grows |
| **Modular monolith** | One transaction, one deploy, one backup; clear module boundaries | Boundaries kept by convention |

## Decision

One backend and one database, split into modules that own their tables and call each other only through their interfaces:

Accounts · Organization & Schedules · Booking · Attendance · Data Protection · Audit (R1) · Billing · Reporting (R2)

**Branches** (BRQ-23) are separated **in code**, not by database row-level security:

- A person can work in **several branches, with a role per branch** (`branch_member`: user, branch, role, active).
- After sign-in the user picks their **active branch** from a list (or switches later); the session holds it (ADR 03).
- A membership can be deactivated per branch (Owner or that branch's Receptionist Admin); the user loses access to that branch only.
- Branch data tables (schedules, appointments, day close, R2 prices) have a `branch_id`. Every query goes through one helper that adds the active branch. The Owner may see all branches.
- **Shared clinic-wide:** patients, fields, visit types.
- Only the Owner creates, edits and deactivates branches; branches are never deleted.
- Permission tests per role check that no user sees another branch's data.

## Consequences

- Booking and audit use plain database transactions (ADR 02, ADR 04).
- Module boundaries are enforced by folder structure and import rules (ADR 08).
- Reporting may read across modules; it never writes.
- A query that skips the branch helper is a bug; code review and the per-role tests must catch it.
