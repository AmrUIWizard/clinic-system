# 06. Hosting on Vercel, PostgreSQL on Neon, Docker for local setup

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** NFR-AVL-01 · NFR-REC-01/02 · NFR-PRV-01/02 · BRD C-01, C-06, D-01

[← Back to ADRs](README.md)

## Context

- Available ≥ 99.5% per month (NFR-AVL-01); data loss ≤ 1 h, restore ≤ 4 h (NFR-REC-01/02).
- Encrypted at rest, including backups (NFR-PRV-01); hosting outside Egypt under the PDPC permit (NFR-PRV-02).
- PostgreSQL with `btree_gist` (ADR 02).
- **For now this is test production**, on free plans; the backend server will move later.
- Other developers must be able to run the system with one command.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| **Vercel + Neon (free plans)** | No servers; preview per PR; free | Serverless limits; no WebSocket server (ADR 07) |
| Own VPS / containers | Full control | We run patching, backups, uptime |
| AWS / GCP | Everything available | Too much setup for test production |

## Decision

| Environment | Setup |
|---|---|
| **Local** | **Docker Compose**: PostgreSQL 18 (amended 2026-12-10, #165; was 17) and Redis; `docker compose up`, then `bun dev` |
| **Test production** | Frontend and backend on **Vercel**, database on **Neon**, Redis on Upstash, email on Resend (ADR 10) — all free plans, **Frankfurt** region (closest free region to Egypt) |
| **Production** | Decided later in a new ADR (server for the backend, paid plans, region in the PDPC permit) |

- Migrations run with Drizzle (ADR 08) in every environment.
- The monthly anonymization (FR-DPR-04) runs as a scheduled job (Vercel Cron for now).

## Consequences

- WebSockets do not work on Vercel functions, so real-time updates won't work in test production; accepted until the move (ADR 07).
- Free plans do not meet NFR-AVL-01 or NFR-REC-01 (short restore window); production must.
- Database connections go through Neon's pooler.
- Neon's free database sleeps after a few idle minutes; the first request after a pause is slower.
- Vercel's free Hobby plan is for non-commercial use: fine for testing, not for the clinic's real use.
- The PDPC permit (D-01) must name the production region before go-live.
