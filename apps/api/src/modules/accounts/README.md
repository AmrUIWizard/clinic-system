# Accounts

People, sign-in and roles per branch (ADR 01, ADR 03 · Technical Design §2.3, §4.3).

| Owns | Where |
|---|---|
| Tables `app_user`, `credential`, `branch_member` (sessions and email tokens come with ACC-01, ACC-05) | `packages/db/src/schema/accounts.ts` |
| Password hashing: Argon2id, at least 10 characters (NFR-SEC-02) | `accounts.lib.ts` |

**Other modules may call:** `hashPassword`, `verifyPassword`, `MIN_PASSWORD_LENGTH`.

**Rules kept here (ADR 01):** every active branch keeps at least one active Receptionist Admin (BR-ORG-08); a Receptionist Admin cannot change another Receptionist Admin (BR-ORG-09); exactly one Owner (BR-ACC-13).

**Routes and error codes:** none yet; they come with ACC-01.
