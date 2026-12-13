// localStorage read/write for saved invoices.
const KEY = 'invoice-generator:documents'

export function loadInvoices() {
  let raw = null
  try {
    raw = localStorage.getItem(KEY)
    const data = JSON.parse(raw ?? '[]')
    if (Array.isArray(data)) return data
  } catch {
    // unreadable or blocked: fall through
  }
  // Keep a copy of damaged data so the next save does not destroy it
  if (raw) {
    try {
      localStorage.setItem(`${KEY}:backup`, raw)
    } catch {
      // nothing more we can do
    }
  }
  return []
}

// Returns false if the browser refuses (storage full or blocked)
export function storeInvoices(invoices) {
  try {
    localStorage.setItem(KEY, JSON.stringify(invoices))
    return true
  } catch {
    return false
  }
}
