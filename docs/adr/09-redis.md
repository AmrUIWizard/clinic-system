# 09. Redis for real-time events and rate limits

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-BKG-05 · NFR-CON-02 · NFR-SEC-03 · NFR-PRF-01, 04

[← Back to ADRs](README.md)

## Context

- Real-time events must reach users connected to **any** API instance (ADR 07).
- Failed sign-ins counted and locked for 15 min (NFR-SEC-03).
- These are short-lived values that expire on their own; PostgreSQL is not a good place for them.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| PostgreSQL only (`LISTEN/NOTIFY`, counter tables) | One less service | Expiry by hand; pooled connections break `LISTEN` |
| In-memory in the API | Simplest | Lost on restart; doesn't work with more than one instance |
| **Redis** | Built-in pub/sub and expiry (TTL); fast | One more service to run |

## Decision

Redis is used for:

| Use | How |
|---|---|
| Real-time events | Pub/sub channel per branch and per user (ADR 07) |
| Sign-in lockout | Counter per email, 15-min TTL (ADR 03) |
| Rate limiting | `@fastify/rate-limit` with Redis store |

**PostgreSQL stays the only source of truth.** Nothing in Redis needs a backup; if Redis is emptied, only counters and live events are lost.

## Consequences

- Runs in Docker locally and on Upstash (free) in test production (ADR 06).
- Caching data (free slots, owner dashboard figures) is **not** done now; only if load tests miss NFR-PRF-01 or 04 (ADR 05).
