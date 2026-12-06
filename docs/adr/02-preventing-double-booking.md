# 02. Prevent double booking with a database constraint

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-BKG-04 · NFR-CON-01 · BR-SCH-04 · BR-OVR-01

[← Back to ADRs](README.md)

## Context

- Refuse a conflicting booking even when two users save at the same moment; no override (FR-BKG-04).
- **0 double bookings in 1,000 simultaneous attempts** (NFR-CON-01).
- Durations vary (15, 30, longer procedures), so a 10:00 visit of 30 min clashes with 10:15.
- "Check, then insert" in code lets both requests through.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Check in code only | Simple | Race condition — fails NFR-CON-01 |
| Lock the doctor row first | Correct | Every write path must remember the lock |
| Serializable transactions | Correct | Retries; every path must use it |
| **PostgreSQL exclusion constraint** | Database enforces it on every path; any duration | PostgreSQL-specific; doesn't check working hours |

## Decision

An `EXCLUDE` constraint refuses overlapping appointments for the same doctor:

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE appointment ADD CONSTRAINT appointment_no_overlap
  EXCLUDE USING gist (doctor_id WITH =, tstzrange(starts_at, ends_at, '[)') WITH &&)
  WHERE (status IN ('booked', 'arrived', 'completed'));
```

- Cancelled and No-show free the time at once.
- Working hours, breaks and unavailability are checked in code before saving (ADR 05).
- A clash (`23P01`) returns **409**: "This time was just taken" (W-04).

## Consequences

- Rescheduling and moving are plain updates and are protected the same way.
- The database host must support `btree_gist` (ADR 06).
- Concurrency test runs against real PostgreSQL in CI.
- A booking saved at the same moment as an absence can land inside it; it then shows on the call list (FR-SCH-05).
