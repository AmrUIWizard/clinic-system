# 07. Real-time updates over WebSocket

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-BKG-05 · NFR-CON-02 · FR-ATT-04 · FR-USR-07 · BR-ORG-05 · usability check Q1 (W-02)

[← Back to ADRs](README.md)

## Context

- New, changed and cancelled appointments shown to all users **within 5 s without reload** (FR-BKG-05, NFR-CON-02).
- Reception sees at once when a doctor becomes free, **with a sound** (FR-ATT-04, usability Q1).
- A person deactivated in a branch loses access to it **at once**, also on a screen already open (FR-USR-07, UC-01 E4).
- Up to 60 users across 5 branches (NFR-SCL-01).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Polling every few seconds | Works anywhere | Delay; many empty requests |
| Server-sent events | One-way push, simple | One-way only; reconnects on serverless |
| Managed service (Ably, Pusher) | Works on serverless | Extra vendor and cost |
| **WebSocket from the API** | Instant, two-way, no vendor | Needs a long-running server |

## Decision

- The Fastify API opens a WebSocket at `/ws` (`@fastify/websocket`), signed in with a one-time ticket (valid 30 s) that the browser gets from a server function (ADR 03).
- Each client joins the channel of the branch it has open, and its own user channel.
- After a change is saved, the API publishes a small event, e.g. `appointment.changed { id, doctorId, date }` or `doctor.free { doctorId }`, through **Redis pub/sub** (ADR 09), so every API instance forwards it to its clients.
- Deactivating a membership, an account or a branch publishes `access.revoked { userId?, branchId }`; clients it affects close the branch and return to the branch list. The API refuses their next request anyway (ADR 03).
- The client re-fetches the affected data through the SDK; events carry ids, not patient data.
- On reconnect, the client re-fetches the current screen, so nothing missed is lost.

## Consequences

- **Does not work on Vercel functions** — real-time is unavailable in test production until the backend moves to a long-running server (ADR 06).
- Two-browser test checks updates arrive in ≤ 5 s (NFR-CON-02).
