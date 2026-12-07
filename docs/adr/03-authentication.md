# 03. Session-token authentication, built in-house

**Status:** ✅ Accepted · **Date:** 2026-12-06 · **Drivers:** FR-USR-01, 03, 06 … 08 · NFR-SEC-01 … 04, 06 · BR-ORG-05, 06 · BR-ACC-13, 15 · FR-USR-05 / NFR-SEC-05 (R2)

[← Back to ADRs](README.md)

## Context

- Email + password, one account per person (FR-USR-01); accounts deactivated, never deleted (FR-USR-03).
- Password ≥ 10 characters, strong one-way hash (NFR-SEC-02).
- Locked 15 min after 5 failed sign-ins (NFR-SEC-03).
- Signed out after 30 min idle (NFR-SEC-04).
- Staff on shared reception PCs: sign-out must work at once.
- A person deactivated in a branch loses access to it **at once** (FR-USR-07, BR-ORG-05).
- Emailed links: set the first password (single use, 24 h — UC-02), reset a forgotten one (single use, 30 min — UC-01 A2); email changes are sent to the old and new address (UC-24 A1).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| JWT (stateless) | No database lookup | Can't sign out or lock a user at once |
| Auth library (Better Auth, …) | Ready-made | Hides how it works; harder to fit our rules |
| **Own session tokens** | Simple, fully understood; instant sign-out | We write and test it ourselves |

## Decision

**Sign-in**
1. Find the user by email; reject if deactivated or locked.
2. Check the password against its **Argon2id** hash (in a `credential` table).
3. Create a token: `randomBytes(32).toString('base64url')` (256 random bits).
4. Store only `sha256(token)` as the session id, never the token.
5. The API returns the token to the web server, which sets it as a cookie on the **frontend domain**: `HttpOnly`, `Secure`, `SameSite=Lax`.

**How a request travels (Backend for Frontend)**

```mermaid
sequenceDiagram
  participant B as Browser
  participant W as TanStack Start server
  participant A as Fastify API
  B->>W: server function call + cookie (same site)
  W->>A: SDK call + Authorization: Bearer token
  A-->>W: data
  W-->>B: data
```

- The browser only talks to the frontend domain; it never calls the API directly.
- Server functions use the generated SDK (ADR 08) and pass the token as `Authorization: Bearer`.

**Every API request**
1. Read the Bearer token, hash it, find the session.
2. Check both expiry times:
   - **Idle:** 30 min (NFR-SEC-04), extended while the user is active.
   - **Absolute:** 12 h, never extended — one working day.
3. Load the user's **membership in the active branch** (one indexed query) and attach the user, the branch and the **role there** to the request; the role check runs on the server (NFR-SEC-06). The Owner gets the owner role in every active branch (BR-ACC-13).
4. If the account, the membership or the branch is no longer active, refuse with **403 `branch_access_revoked`**; the client returns to the branch list (UC-01 E4). Because the membership is read on every request, a deactivation or role change works on the next request, without touching sessions.

**Active branch**
- After sign-in the user sees the **list of active branches they are an active member of** — only those, even if it is just one — and picks one to open; it is stored on the session (FR-USR-06). The Owner sees every active branch.
- No active branch: sign-in is refused with "contact your Receptionist Admin" (UC-01 E3).
- Switching branch updates the session after checking the user is an active member there.
- A membership can be **deactivated per branch** by the Owner or that branch's Receptionist Admin. The user keeps their account and other branches; their next request in that branch is refused (step 4), and the open screen is closed by a real-time event (ADR 07).

**Other rules**
- **Rotate** the token (delete old session, create new) on sign-in and password change. A role change needs no rotation: the role is read on every request.
- **Password reset or change** (amended 2026-12-08, #51): besides the rotation, **all the user's other sessions are deleted**, so anyone using the old password is signed out at once.
- **Emailed links** (set password, reset password) use the same pattern as sessions: 256 random bits, only `sha256` stored, single use, with an expiry. Requesting a reset never says whether the email exists.
- **Email change** (Owner or the branch's Receptionist Admin only, FR-USR-08): the user's sessions stay valid; a notice goes to the old and the new address.
- **CSRF:** the session stores `sha256(csrfToken)`; server functions that change data send the token in an `X-CSRF-Token` header, checked by the web server. The API does not need it, because browsers never call it.
- **Internal key:** the web server sends a secret `X-Internal-Key` header on every API call; the API refuses any request without it (except `/ws` and the health check). The key is an environment variable on both projects, compared in constant time, and can be rotated.
- **Sign-out** deletes the session; **deactivating the account** (all branches) deletes all their sessions.
- **Lockout:** failed attempts counted in Redis with a 15-min expiry (ADR 09).
- **Earnings PIN** (R2): same pattern, separate short-lived check — decided when R2 starts.

## Consequences

- One small `auth` module in the Accounts module; tested by unit tests and per-role permission tests.
- The cookie is first-party, so no cross-site cookie problems, and the API only answers the web server.
- One extra hop (web server → API) per request; small when both run in the same region.
- The WebSocket (ADR 07) is the only direct browser → API connection; it signs in with a short-lived ticket from a server function.
- Idle expiry is written at most once a minute per session, not on every request.
