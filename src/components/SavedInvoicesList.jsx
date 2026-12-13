import { formatDate, formatKsh } from '../lib/format.js'
import { totals } from '../lib/totals.js'

export default function SavedInvoicesList({ invoices, currentId, onLoad }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-bold">Saved documents</h2>
      {invoices.length === 0 ? (
        <p className="text-gray-500">Nothing saved yet. Fill in the form and press Save.</p>
      ) : (
        <ul className="divide-y divide-gray-200 rounded border border-gray-200">
          {invoices.map((doc) => (
            <li key={doc.id} className="flex items-center justify-between gap-3 p-3">
              <div className="min-w-0 wrap-anywhere">
                <p className="font-medium">
                  {doc.number} · {doc.client.business || doc.client.name}
                </p>
                <p className="text-sm text-gray-500">
                  {formatDate(doc.issuedOn)} · {formatKsh(totals(doc).grandTotal)}
                </p>
              </div>
              <button type="button" className="shrink-0 rounded border border-gray-300 px-3 py-1" onClick={() => onLoad(doc)}>
                {doc.id === currentId ? 'Reload' : 'Load'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
