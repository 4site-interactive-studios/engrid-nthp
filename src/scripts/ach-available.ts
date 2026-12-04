// Temporary copy of ENgrid's showif-ach-available.
// Remove when NTHP upgrades past v0.28.14 to an ENgrid release that includes it.
export function setAchAvailability(): void {
  const hasAchFields =
    document.querySelector('[name="supporter.bankAccountType"]') !== null &&
    document.querySelector('[name="supporter.bankRoutingNumber"]') !== null &&
    document.querySelector('[name="supporter.bankAccountNumber"]') !== null;

  document.body.setAttribute(
    "data-engrid-payment-type-option-ach",
    hasAchFields ? "true" : "false"
  );
}
