# 10. Send account emails through Resend

**Status:** ✅ Accepted · **Date:** 2026-12-07 · **Drivers:** UC-01 A2 · UC-02 · UC-24 A1 · FR-USR-03, 08 · BR-ACC-07 · NFR-USE-03 · NFR-PRV-02

[← Back to ADRs](README.md)

## Context

- The system emails staff three things: the link to set a first password (24 h, UC-02), the link to reset a forgotten one (30 min, UC-01 A2), and a notice to the old and new address when an email changes (UC-24 A1).
- A few dozen emails a month; never to patients.
- Emails in the user's language, Arabic (right-to-left) or English (NFR-USE-03).
- The app can't deliver email itself; it needs a sending service.

## Options

| Option | ➕ | ➖ |
|---|---|---|
| **Resend** | Simple API and SDK; free plan (3,000 / month, 100 / day) far above our need | Another vendor |
| Amazon SES | Very cheap | AWS account and setup; too much for test production |
| Clinic's own mailbox (SMTP) | No new vendor | Depends on the clinic's mail setup; sending limits; password in our config |

## Decision

- Emails are sent through **Resend**, from the API's Accounts module, using the Resend SDK behind a small `mailer` interface.
- Templates are written in code, one per email and language, as simple right-to-left / left-to-right HTML with a plain-text part.
- The sender address and API key are environment variables (`MAIL_FROM`, `RESEND_API_KEY`). Sending from the clinic's own domain needs its DNS records (SPF, DKIM) set in Resend.
- Emails carry only the person's name and a link; **no patient data**.
- The email is sent **after** the transaction commits. If sending fails, the action still stands and the admin can send a new link (UC-02).
- **Local and CI:** the `mailer` writes emails to the console instead of sending them.

## Consequences

- SRS §2.1 lists the email service as the one integration in this project.
- Staff email addresses pass through Resend; the PDPC permit (NFR-PRV-02) should mention it.
- If Resend is unavailable, people can't get their links until it is back; nothing else stops.
- Moving to another service means changing only the `mailer`.
