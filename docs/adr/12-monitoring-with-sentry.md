# 12. Error tracking and monitoring with Sentry

**Status:** ✅ Accepted · **Date:** 2026-12-07 · **Drivers:** NFR-AVL-01 · NFR-PRV-03 · FR-DPR-02 · BRD C-01

[← Back to ADRs](README.md)

## Context

- We need to know when something fails, in the browser or the API, before staff call.
- Availability is measured by uptime monitoring (NFR-AVL-01).
- Error reports must not leak patient data.
- Budget: free plans for now (C-01).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| Vercel logs only | Nothing to add | Hobby plan keeps logs about an hour; no alerts, no browser errors |
| Self-hosted (Grafana, GlitchTip) | Full control | A server to run |
| **Sentry, free plan** | Errors from browser and API with stack traces and releases; alerts by email; free uptime check | Quota on the free plan; another vendor |

## Decision

- **Sentry** SDKs in `apps/web` (TanStack Start) and `apps/api` (Fastify); one Sentry project each; releases tagged with the Git commit.
- **No personal data:** `sendDefaultPii: false`; a `beforeSend` hook removes request bodies, query strings, cookies and headers; only ids (user, branch, appointment) are attached.
- Performance tracing sampled at 10% to stay inside the free quota.
- An **uptime check** calls `GET /health` (database and Redis reachable) every few minutes and emails on failure.
- The API logs structured JSON with Fastify's logger (pino) to Vercel's logs, with the same rule: ids, never names or phones.
- Alerts go to the developer's and the owner's email.

## Consequences

- Errors are kept for the free plan's retention (about 30 days); logs only as long as Vercel keeps them.
- If the free quota runs out, events are dropped until the next month; the sample rate can be lowered.
- Moving off Sentry later means changing the two SDK set-ups only.
