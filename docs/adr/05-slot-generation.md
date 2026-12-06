# 05. Compute free slots on demand

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-BKG-03, 07 · FR-SCH-02 … 06 · BR-SCH-08 · NFR-PRF-01

[← Back to ADRs](README.md)

## Context

- Show only free times that fit the visit duration, inside shifts, outside breaks, unavailability and other appointments (FR-BKG-03).
- No limit on how far ahead (BR-SCH-08).
- Schedules and absences change at short notice (FR-SCH-04).
- Search ≤ 1 s (NFR-PRF-01).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Store slot rows | Simple query | Needs a horizon; regenerate on every change; fixed sizes don't fit variable durations |
| **Compute on demand** | One source of truth; any date, any duration | A few queries per search |
| Compute + cache | Faster | Stale cache shows taken slots |

## Decision

Store only shifts, breaks, unavailability and appointments. A pure function computes free start times **for one day** when asked:

- Start times every 15 min for visits ≤ 15 min, 30 min otherwise (as in the prototype); a setting.
- Shifts stored as local times and converted with `Africa/Cairo` rules, so daylight saving time is correct.
- The same function re-checks the time at save; the overlap itself is guaranteed by ADR 02.

## Consequences

- Changes show in the next search; nothing to regenerate.
- The function is unit-tested without a database.
- Needs indexes on appointments `(doctor_id, starts_at)`; if the load test misses 1 s, add a cache in a new ADR.
