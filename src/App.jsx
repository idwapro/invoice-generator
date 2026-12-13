import { useEffect, useState } from 'react'
import ClientFields from './components/ClientFields.jsx'
import InvoicePreview from './components/InvoicePreview.jsx'
import LineItemTable from './components/LineItemTable.jsx'
import PaymentFields from './components/PaymentFields.jsx'
import SavedInvoicesList from './components/SavedInvoicesList.jsx'
import { createInvoice, nextNumber, validate } from './lib/invoice.js'
import { loadInvoices, storeInvoices } from './lib/storage.js'

const buttonClass = 'rounded border border-gray-300 bg-white px-4 py-2 font-medium hover:bg-gray-50'

export default function App() {
  const [saved, setSaved] = useState(loadInvoices)
  const [invoice, setInvoice] = useState(() => createInvoice(saved, saved[0]))
  // The document as last saved, loaded or started: used to spot unsaved changes
  const [clean, setClean] = useState(invoice)
  const [showErrors, setShowErrors] = useState(false)
  const [message, setMessage] = useState('')

  // All derived during render, never stored
  const errors = validate(invoice, saved)
  const dirty = JSON.stringify(invoice) !== JSON.stringify(clean)

  // Warn before closing the tab with unsaved work
  useEffect(() => {
    if (!dirty) return
    const warn = (event) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  // The browser uses the page title as the PDF file name
  useEffect(() => {
    document.title = `${invoice.number} ${invoice.client.business || invoice.client.name}`.trim()
  }, [invoice.number, invoice.client.business, invoice.client.name])

  function change(next) {
    setInvoice(next)
    setMessage('')
  }

  function open(doc) {
    if (dirty && !window.confirm('Discard your unsaved changes?')) return
    setInvoice(doc)
    setClean(doc)
    setShowErrors(false)
    setMessage('')
  }

  function setType(type) {
    if (type === invoice.type) return
    const original = saved.find((doc) => doc.id === invoice.id)
    const number = original?.type === type ? original.number : nextNumber(saved, type)
    change({ ...invoice, type, number })
  }

  function save() {
    setShowErrors(true)
    if (errors.length > 0) return
    // Turning a saved quote into an invoice saves a new document and keeps the quote
    const original = saved.find((doc) => doc.id === invoice.id)
    const doc = original && original.type !== invoice.type ? { ...invoice, id: crypto.randomUUID() } : invoice
    const next = saved.some((d) => d.id === doc.id) ? saved.map((d) => (d.id === doc.id ? doc : d)) : [doc, ...saved]
    if (!storeInvoices(next)) {
      setMessage('Could not save: browser storage is full or blocked.')
      return
    }
    setSaved(next)
    setInvoice(doc)
    setClean(doc)
    setMessage(`${doc.number} saved on this device.`)
  }

  function print() {
    setShowErrors(true)
    if (errors.length === 0) window.print()
  }

  return (
    <main className="mx-auto max-w-6xl p-4 sm:p-8 print:max-w-none print:p-0">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <h1 className="text-2xl font-bold text-emerald-700">Quote &amp; Invoice Generator</h1>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={buttonClass} onClick={() => open(createInvoice(saved, invoice))}>
            New
          </button>
          <button type="button" className={buttonClass} onClick={save}>
            Save
          </button>
          <button type="button" className={`${buttonClass} border-emerald-700 text-emerald-700`} onClick={print}>
            Print / PDF
          </button>
        </div>
      </header>

      <div aria-live="polite" className="print:hidden">
        {message && <p className="mb-4 rounded bg-emerald-50 p-3 text-emerald-800">{message}</p>}
        {showErrors && errors.length > 0 && (
          <ul className="mb-4 list-inside list-disc rounded bg-red-50 p-3 text-red-800">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-2 print:block">
        <div className="space-y-6 print:hidden">
          <div className="flex gap-2" role="group" aria-label="Document type">
            {['quote', 'invoice'].map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={invoice.type === type}
                className={`rounded border px-4 py-2 capitalize ${
                  invoice.type === type ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-gray-300'
                }`}
                onClick={() => setType(type)}
              >
                {type}
              </button>
            ))}
          </div>

          <ClientFields invoice={invoice} onChange={change} />
          <LineItemTable items={invoice.items} showErrors={showErrors} onChange={(items) => change({ ...invoice, items })} />

          <label className="flex items-center gap-2 font-medium">
            <input
              type="checkbox"
              className="size-5"
              checked={invoice.vatApplies}
              onChange={(e) => change({ ...invoice, vatApplies: e.target.checked })}
            />
            Add VAT (16%)
          </label>

          <PaymentFields payment={invoice.payment} onChange={(payment) => change({ ...invoice, payment })} />

          <label className="block text-sm font-medium text-gray-700">
            Notes
            <textarea
              className="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
              rows="3"
              value={invoice.notes}
              onChange={(e) => change({ ...invoice, notes: e.target.value })}
            />
          </label>

          <SavedInvoicesList invoices={saved} currentId={invoice.id} onLoad={open} />
        </div>

        <InvoicePreview invoice={invoice} />
      </div>
    </main>
  )
}
