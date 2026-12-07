# 01. Modular monolith

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** BRD C-01, C-02, C-04 · BRQ-23 · NFR-SCL-01 · NFR-SEC-06 · FR-BKG-04 · FR-AUD-01 · BR-ORG-01 … 09 · BR-ACC-13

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

Accounts · Organization & Schedules · Booking · Attendance · Data Protection · Audit · Reporting (R1: owner dashboard) · Billing (R2)

**Branches** (BRQ-23) are separated **in code**, not by database row-level security:

- A person has one account and can work in **several branches, with a role per branch** (`branch_member`: user, branch, role, active) — BR-ORG-04.
- There is **exactly one Owner** (a partial unique index on the flag). The Owner is a flag on the user, not a membership: the Owner can open every active branch and acts there with all Receptionist Admin rights plus the owner-only tasks (BR-ACC-13).
- After sign-in the user picks their **active branch** from a list (or switches later); the session holds it (ADR 03).
- **Per branch** (`branch_id`): weekly shifts, unavailability, appointments, day close, R2 prices (BR-ORG-07). Every query goes through one helper that adds the active branch.
- **Shared clinic-wide:** users, doctors, patients, fields, visit types.
- Only the Owner creates, edits, deactivates and reactivates branches; branches are never deleted. A deactivated branch takes no new bookings and leaves every branch list, the Owner's too; its data is kept but hidden from everyone — dashboard, reports, audit trail — until it is reactivated (BR-ORG-03, UC-22 A2). The branch helper refuses a deactivated branch.
- Permission tests per role check that no user sees another branch's data.

**Membership rules** live in the Accounts module and run inside the transaction that changes a membership:

- Every active branch keeps **at least one active Receptionist Admin**: creating a branch requires its first one; deactivating or changing the role of the last one requires a replacement in the same transaction (BR-ORG-08). The transaction locks the branch row (`SELECT … FOR UPDATE`) so two changes can't both remove the last admin.
- A Receptionist Admin cannot change another Receptionist Admin's membership, role or profile; only the Owner can (BR-ORG-09).

## Consequences

- Booking and audit use plain database transactions (ADR 02, ADR 04).
- Module boundaries are enforced by folder structure and import rules (ADR 08).
- Reporting may read across modules and across branches (Owner only); it never writes.
- A query that skips the branch helper is a bug; code review and the per-role tests must catch it.
