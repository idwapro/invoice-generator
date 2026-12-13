// Pure functions: line totals, subtotal, VAT, grand total.
export const VAT_RATE = 0.16

// A half-typed or invalid value stays in state as text and counts as 0
const amount = (value) => (Number.isInteger(value) ? value : 0)

export function lineTotal(item) {
  return amount(item.quantity) * amount(item.unitPrice)
}

export function totals(invoice) {
  const subtotal = invoice.items.reduce((sum, i) => sum + lineTotal(i), 0)
  const vat = invoice.vatApplies ? Math.round(subtotal * VAT_RATE) : 0
  return { subtotal, vat, grandTotal: subtotal + vat }
}
