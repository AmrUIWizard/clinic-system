# 05. Compute free slots on demand

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-BKG-03, 07 · FR-SCH-02 … 06, 08, 09 · BR-SCH-08 · BR-ORG-07 · NFR-PRF-01, 04

[← Back to ADRs](README.md)

## Context

- Show only free times that fit the visit duration, inside shifts, outside breaks, unavailability and other appointments (FR-BKG-03).
- No limit on how far ahead (BR-SCH-08).
- Schedules and absences change at short notice (FR-SCH-04).
- Search ≤ 1 s (NFR-PRF-01).
- Shifts and unavailability are per branch; a doctor may work in several branches (BR-ORG-07).
- The owner dashboard needs doctor utilisation, booked hours ÷ working hours, for all branches and a month in ≤ 3 s (FR-RPT-07, NFR-PRF-04).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Store slot rows | Simple query | Needs a horizon; regenerate on every change; fixed sizes don't fit variable durations |
| **Compute on demand** | One source of truth; any date, any duration | A few queries per search |
| Compute + cache | Faster | Stale cache shows taken slots |

## Decision

Store only shifts, breaks, unavailability and appointments. A pure function computes free start times **for one doctor, one branch, one day** when asked:

- Start times every 15 min for visits ≤ 15 min, 30 min otherwise (as in the prototype); a setting.
- Shifts stored as local times and converted with `Africa/Cairo` rules, so daylight saving time is correct.
- It uses the doctor's shifts and unavailability **in that branch** (an absence recorded in one branch doesn't block another), and the doctor's appointments **in every branch**; shifts can't overlap across branches (ADR 02).
- A deactivated branch has no free slots (FR-SCH-08).
- The same function re-checks the time at save; the overlap itself is guaranteed by ADR 02.
- **Working hours** for utilisation come from the same shift and unavailability rules, summed per doctor and branch over the period.

## Consequences

- Changes show in the next search; nothing to regenerate.
- The function is unit-tested without a database.
- Needs indexes on appointments `(doctor_id, starts_at)` and `(branch_id, starts_at)`; if the load test misses 1 s (search) or 3 s (dashboard), add a cache in a new ADR.
