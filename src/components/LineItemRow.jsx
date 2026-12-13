import { itemErrors } from '../lib/invoice.js'
import { formatKsh } from '../lib/format.js'
import { lineTotal } from '../lib/totals.js'

const inputClass = 'mt-1 block w-full rounded border border-gray-300 px-3 py-2'

// Whole numbers become numbers; anything else stays as typed so it can be flagged
function parseWhole(text) {
  const clean = text.replaceAll(',', '')
  return /^\d{1,9}$/.test(clean) ? Number(clean) : text
}

export default function LineItemRow({ item, showErrors, onChange, onRemove }) {
  const errors = itemErrors(item)
  // A bad number is flagged at once; a missing description only after Save or Print
  const visible = showErrors ? errors : errors.filter((e) => !e.startsWith('add'))

  function set(field, value) {
    onChange({ ...item, [field]: value })
  }

  return (
    <li className="rounded border border-gray-200 p-3">
      <label className="block text-sm font-medium text-gray-700">
        Description
        <input className={inputClass} value={item.description} onChange={(e) => set('description', e.target.value)} />
      </label>
      <div className="mt-2 grid grid-cols-[1fr_2fr] gap-2">
        <label className="block text-sm font-medium text-gray-700">
          Quantity
          <input
            className={inputClass}
            inputMode="numeric"
            value={item.quantity}
            onChange={(e) => set('quantity', parseWhole(e.target.value))}
          />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Unit price (KSh)
          <input
            className={inputClass}
            inputMode="numeric"
            value={item.unitPrice}
            onFocus={(e) => e.target.select()}
            onChange={(e) => set('unitPrice', parseWhole(e.target.value))}
          />
        </label>
      </div>
      {visible.length > 0 && <p className="mt-2 text-sm text-red-700">Please {visible.join('; ')}.</p>}
      <div className="mt-2 flex items-center justify-between">
        <span className="font-medium">{formatKsh(lineTotal(item))}</span>
        <button type="button" className="rounded px-3 py-1 text-red-700 hover:bg-red-50" onClick={onRemove}>
          Remove
        </button>
      </div>
    </li>
  )
}
