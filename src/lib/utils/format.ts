/**
 * Format a number as Indian Rupees.
 * e.g. 18500 → "₹18,500"
 */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/**
 * Format a number in compact K notation.
 * e.g. 75200 → "₹75.2K"
 */
export function formatINRK(amount: number): string {
  return `₹${(amount / 1000).toFixed(1)}K`;
}

/**
 * A ledger figure: no rupee sign, and a real minus.
 * e.g. -31850 → "−31,850"
 */
export function formatPlain(amount: number): string {
  return `${amount < 0 ? "−" : ""}${Math.abs(amount).toLocaleString("en-IN")}`;
}
