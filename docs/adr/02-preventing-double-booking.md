# 02. Prevent double booking and overlapping shifts with database constraints

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-BKG-04 · NFR-CON-01 · BR-SCH-04 · BR-OVR-01 · FR-SCH-09 · BR-ORG-07

[← Back to ADRs](README.md)

## Context

- Refuse a conflicting booking even when two users save at the same moment; no override (FR-BKG-04).
- **0 double bookings in 1,000 simultaneous attempts** (NFR-CON-01).
- Durations vary (15, 30, longer procedures), so a 10:00 visit of 30 min clashes with 10:15.
- A doctor can work in several branches; they can't be booked, or scheduled, in two places at once (FR-SCH-09, BR-ORG-07).
- "Check, then insert" in code lets both requests through.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Check in code only | Simple | Race condition — fails NFR-CON-01 |
| Lock the doctor row first | Correct | Every write path must remember the lock |
| Serializable transactions | Correct | Retries; every path must use it |
| **PostgreSQL exclusion constraints** | Database enforces it on every path; any duration | PostgreSQL-specific; doesn't check working hours |

## Decision

**Appointments.** An `EXCLUDE` constraint refuses overlapping appointments for the same doctor, **in any branch** (the constraint has no `branch_id`):

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE appointment ADD CONSTRAINT appointment_no_overlap
  EXCLUDE USING gist (doctor_id WITH =, tstzrange(starts_at, ends_at, '[)') WITH &&)
  WHERE (status IN ('booked', 'arrived', 'completed'));
```

- Cancelled and No-show free the time at once.
- Working hours, breaks, unavailability and a deactivated branch are checked in code before saving (ADR 05).
- A clash (`23P01`) returns **409**: "This time was just taken" (W-04).

**Weekly shifts.** Shifts are stored as weekday + local start / end (minutes from midnight) + valid from / to. A second constraint refuses two shifts of the same doctor on the same weekday whose times and validity periods both overlap, in the same or another branch (FR-SCH-09, UC-03 E2):

```sql
ALTER TABLE weekly_shift ADD CONSTRAINT weekly_shift_no_overlap
  EXCLUDE USING gist (
    doctor_id WITH =,
    weekday WITH =,
    int4range(start_minute, end_minute, '[)') WITH &&,
    daterange(valid_from, valid_to, '[]') WITH &&
  );
```

- `valid_to` is `NULL` for an open-ended schedule (the range is then unbounded).
- Shifts don't cross midnight; a check constraint requires `start_minute < end_minute`.
- A clash returns **409** naming the branch and shift it overlaps.

## Consequences

- Rescheduling and moving are plain updates and are protected the same way.
- The database host must support `btree_gist` (ADR 06).
- Concurrency test runs against real PostgreSQL in CI.
- A booking saved at the same moment as an absence can land inside it; it then shows on the call list (FR-SCH-05).
