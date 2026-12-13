// Pure functions: new documents, numbering and validation.
import { isoDate } from './format.js'

const PREFIX = { invoice: 'INV', quote: 'QUO' }

export function nextNumber(saved, type) {
  const used = saved
    .filter((doc) => doc.type === type)
    .map((doc) => Number(doc.number.match(/\d+$/)?.[0] ?? 0))
  const next = Math.max(0, ...used) + 1
  return `${PREFIX[type]}-${String(next).padStart(4, '0')}`
}

export function newItem() {
  return { id: crypto.randomUUID(), description: '', quantity: 1, unitPrice: 0 }
}

// `previous` carries your own settings (type, VAT, M-Pesa) into the next document
export function createInvoice(saved, previous) {
  const type = previous?.type ?? 'invoice'
  return {
    id: crypto.randomUUID(),
    type,
    number: nextNumber(saved, type),
    issuedOn: isoDate(),
    dueOn: isoDate(14),
    client: { name: '', business: '', phone: '', email: '' },
    items: [newItem()],
    vatApplies: previous?.vatApplies ?? false,
    notes: '',
    payment: previous?.payment ?? { mpesaPaybill: '', mpesaAccount: '', mpesaTill: '', accountName: '' },
  }
}

export function itemErrors(item) {
  const errors = []
  if (!item.description.trim()) errors.push('add a description')
  if (!Number.isInteger(item.quantity) || item.quantity < 1) errors.push('quantity must be a whole number, 1 or more')
  if (!Number.isInteger(item.unitPrice)) errors.push('price must be whole shillings, such as 1500')
  return errors
}

export function validate(invoice, saved) {
  const errors = []
  const { client, payment, items } = invoice
  const number = invoice.number.trim()

  if (!number) errors.push('Enter a document number.')
  if (saved.some((doc) => doc.id !== invoice.id && doc.type === invoice.type && doc.number.trim() === number)) {
    errors.push(`${number} is already used by another saved document.`)
  }
  if (!client.name.trim() && !client.business.trim()) errors.push('Enter a client name or business name.')
  if (!invoice.issuedOn || !invoice.dueOn) errors.push('Enter both dates.')
  else if (invoice.dueOn < invoice.issuedOn) errors.push('The second date cannot be before the issue date.')
  if (items.length === 0) errors.push('Add at least one line item.')
  items.forEach((item, index) => {
    for (const problem of itemErrors(item)) errors.push(`Line ${index + 1}: ${problem}.`)
  })

  const paybill = payment.mpesaPaybill.trim()
  const till = payment.mpesaTill.trim()
  if ([paybill, till].some((n) => n && !/^\d+$/.test(n))) errors.push('Paybill and till numbers use digits only.')
  if (paybill && !payment.mpesaAccount.trim()) errors.push('A paybill needs an account number.')
  if ((paybill || till) && !payment.accountName.trim()) errors.push('Enter the registered M-Pesa account name.')

  return errors
}
