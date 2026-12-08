# E09 Prices and payments

| | |
|---|---|
| **Code** | PAY |
| **Release** | R2 — **rough**: acceptance criteria are written at the start of R2 |
| **Goal** | Every payment, discount, insurer share and balance is recorded exactly, with a receipt, and the day's cash adds up. |
| **Sources** | [SRS](../../analysis/05-software-requirements.md) UC-13 … 18, UC-21, FR-PAY, FR-BKG-10, FR-MIG-02, §4 calculation examples, NFR-ACC-01, NFR-PRN-01 · [Wireframes](../../ux/02-wireframes.md) W-13 … 16, W-18 … 20 · [Technical Design](../../../architecture/01-technical-design.md) §4.6 |

[← E08 Go-live](E08-go-live.md) · [↑ Epics and Stories](../01-epics-and-stories.md) · [E10 Reports →](E10-reports.md)

**Rules for all R2 stories:** money in integer piasters, no rounding differences (NFR-ACC-01); prices, percentages and payments are never overwritten, changes are new lines with a date (W-15 – W-19).

<!-- stories:start -->
## Stories

Epic issue: [#147](https://github.com/AmrUIWizard/clinic-system/issues/147) · stories are opened at the start of R2

| ID | Story | Depends on | Issue |
|---|---|---|---|
| [PAY-01](#pay-01-price-list-per-branch) | Price list per branch | — |  |
| [PAY-02](#pay-02-price-kept-with-the-appointment) | Price kept with the appointment | — |  |
| [PAY-03](#pay-03-visit-fee-at-check-in) | Visit fee at check-in | — |  |
| [PAY-04](#pay-04-extras-and-split-payment) | Extras and split payment | — |  |
| [PAY-05](#pay-05-outstanding-balances) | Outstanding balances | — |  |
| [PAY-06](#pay-06-refund-or-correct-a-payment) | Refund or correct a payment | — |  |
| [PAY-07](#pay-07-receipts-on-a4) | Receipts on A4 | — |  |
| [PAY-08](#pay-08-daily-cash-reconciliation) | Daily cash reconciliation | — |  |
| [PAY-09](#pay-09-unpaid-balance-after-one-year) | Unpaid balance after one year | — |  |
| [PAY-10](#pay-10-apology-discount-for-moved-appointments) | Apology discount for moved appointments | — |  |
| [PAY-11](#pay-11-doctors-share-percentage) | Doctors share percentage | — |  |
| [PAY-12](#pay-12-insurance-companies-and-coverage) | Insurance companies and coverage | — |  |
| [PAY-13](#pay-13-enter-the-price-list-before-r2-goes-live) | Enter the price list before R2 goes live | — |  |
<!-- stories:end -->

---

### PAY-01 Price list per branch

**As a** Receptionist Admin **I want** to keep my branch's prices per field, visit type and procedure, with effective dates. **Traces to:** UC-13 · FR-PAY-01 · BR-ACC-09 · W-19

[↑ Stories](#stories)

---

### PAY-02 Price kept with the appointment

**As a** receptionist **I want** the price valid on the booking date stored with the appointment. **Traces to:** FR-PAY-02

[↑ Stories](#stories)

---

### PAY-03 Visit fee at check-in

**As a** receptionist **I want** the visit fee calculated line by line (insurer, coverage, discounts each 50% or less with a reason) and paid in full at check-in. **Traces to:** UC-14 · FR-PAY-03, 04, 05, 09 · SRS §4 · W-13

[↑ Stories](#stories)

---

### PAY-04 Extras and split payment

**As a** receptionist **I want** to charge extras after the visit and split them only with 50% or more paid now and a next appointment booked. **Traces to:** UC-15 · FR-PAY-06 · W-14

[↑ Stories](#stories)

---

### PAY-05 Outstanding balances

**As a** receptionist **I want** balances shown at search, booking and check-in, collected later, moved when the appointment is rescheduled, and blocking cancellation. **Traces to:** UC-16 · FR-PAY-07 · FR-BKG-10 · UC-07 E1 · UC-11 E1

[↑ Stories](#stories)

---

### PAY-06 Refund or correct a payment

**As a** Receptionist Admin **I want** to refund or correct a payment with a reason, keeping the original. **Traces to:** UC-17 · FR-PAY-10 · BR-OVR-04 · UC-04 A1, UC-10 A1 · W-15

[↑ Stories](#stories)

---

### PAY-07 Receipts on A4

**As a** receptionist **I want** a numbered A4 receipt in Arabic or English for every payment and refund, with reprints marked "copy". **Traces to:** FR-PAY-12 · NFR-PRN-01 · W-20

[↑ Stories](#stories)

---

### PAY-08 Daily cash reconciliation

**As an** accountant **I want** to confirm the cash received each day against what the system expects. **Traces to:** UC-18 · W-16

[↑ Stories](#stories)

---

### PAY-09 Unpaid balance after one year

**As an** accountant **I want** to be told about balances unpaid after a year and confirm them as bad debt. **Traces to:** FR-PAY-08

[↑ Stories](#stories)

---

### PAY-10 Apology discount for moved appointments

**As a** receptionist **I want** appointments moved by the clinic flagged for a one-time apology discount. **Traces to:** FR-PAY-11 (Could) · UC-04 A3 · BR-DSC-05

[↑ Stories](#stories)

---

### PAY-11 Doctors share percentage

**As the** Owner **I want** to set each doctor's share % with an effective date (default 20%). **Traces to:** UC-21 · FR-PAY-13 · W-18

[↑ Stories](#stories)

---

### PAY-12 Insurance companies and coverage

**As the** Owner **I want** to manage insurers and their coverage % with effective dates. **Traces to:** UC-21 · FR-PAY-14 · W-18

[↑ Stories](#stories)

---

### PAY-13 Enter the price list before R2 goes live

**As a** Receptionist Admin **I want** to enter all prices before R2 starts. **Traces to:** FR-MIG-02

[↑ Stories](#stories)
