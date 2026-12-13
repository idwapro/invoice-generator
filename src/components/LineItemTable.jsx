import LineItemRow from './LineItemRow.jsx'
import { newItem } from '../lib/invoice.js'

export default function LineItemTable({ items, showErrors, onChange }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-bold">Line items</h2>
      {items.length === 0 && <p className="mb-2 text-gray-500">No line items yet.</p>}
      <ul className="space-y-3">
        {items.map((item) => (
          <LineItemRow
            key={item.id}
            item={item}
            showErrors={showErrors}
            onChange={(changed) => onChange(items.map((i) => (i.id === changed.id ? changed : i)))}
            onRemove={() => onChange(items.filter((i) => i.id !== item.id))}
          />
        ))}
      </ul>
      <button
        type="button"
        className="mt-3 rounded border border-emerald-700 px-3 py-2 text-emerald-700 hover:bg-emerald-50"
        onClick={() => onChange([...items, newItem()])}
      >
        Add line item
      </button>
    </section>
  )
}
