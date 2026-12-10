# Health

Tells whether the API can reach its dependencies. Technical only: no tables, no business rules.

| Route | Surface | Answer |
|---|---|---|
| `GET /health` | public | 200 `{ status: "ok", database: "ok", redis: "ok" }` when both are up; 503 naming the part that is down |

- Each check times out after `CHECK_TIMEOUT_MS` (2 s), so a stopped service never hangs the request.
- Error details go to the log only; the response names the part, nothing more.
- Used by local set-up checks and the uptime monitor (Technical Design §7.5, ADR 12).
