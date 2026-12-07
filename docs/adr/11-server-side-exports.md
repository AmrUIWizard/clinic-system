# 11. Generate PDF and Excel exports on the server

**Status:** ✅ Accepted · **Date:** 2026-12-07 · **Drivers:** FR-AUD-02 · UC-25 A1 · FR-DPR-03, 05 · NFR-USE-03 · FR-RPT-01 … 05 (R2)

[← Back to ADRs](README.md)

## Context

- Exports to **PDF and Excel**: the audit trail (UC-25 A1), a patient's data on request (UC-11), and in R2 every report (§5.6).
- Every export is recorded in the audit trail (FR-DPR-05, FR-AUD-02).
- Arabic (right-to-left, joined letters) and English (NFR-USE-03); PDF libraries that draw text themselves often break Arabic.
- Printing of the consent form and the paper fallback list is a different thing: the browser prints an A4 page (Technical Design §5.8).

## Options

| Option | ➕ | ➖ |
|---|---|---|
| In the browser | No server work | Rules and permission checks split from the API; the export isn't reliably recorded; big data sent to the browser |
| Server, PDF drawn by a library (pdfmake, PDFKit) | Small, fast | Arabic shaping and right-to-left lines are weak |
| **Server, PDF from HTML in headless Chromium; Excel with ExcelJS** | Arabic rendered by a real browser engine; same HTML templates as the screens; ExcelJS supports right-to-left sheets | Chromium is a large dependency (~60 MB) and slower to start |

## Decision

- The API generates every export: `GET …/export?format=pdf|xlsx` with the same filters as the screen.
- **PDF:** an HTML template (A4, `dir` and fonts per language) rendered by `playwright-core` with `@sparticuz/chromium` on Vercel and normal Chromium locally and in CI.
- **Excel:** `exceljs`, one sheet, right-to-left when the user's language is Arabic; money as numbers in EGP with 2 decimals, dates as real dates.
- The export writes its audit entry (`action = 'export'`) in the same request, before the file is returned.
- Exports have a row limit (50,000); beyond it the user is asked to narrow the filters.

## Consequences

- One `export` helper in the API, used by Audit, Data Protection and (R2) Reporting.
- Chromium start-up adds a few seconds to the first PDF; acceptable for exports.
- The API bundle stays under Vercel's function size limit; checked in CI by the build.
