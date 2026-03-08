# CHANGELOG

## 2026-03-08
- Reworked MVP around a public-use late-fee risk checker (non-tech audience).
- Implemented deterministic, transparent risk logic:
  - Critical: closest bill due before payday and current balance cannot cover closest bill.
  - High: current balance below total bills due in next 7 days.
  - Elevated: current balance below 120% of next-7-day bills.
- Simplified first screen for immediate utility: "Avoid Late Fees" and five required numeric inputs.
- Added inline validation and clear error-state messaging.
- Added legal-safe disclaimer: informational only, not financial/legal advice, no guarantee claims.
- Preserved IM design system: dark monochrome UI and Infinite Machines footer.
