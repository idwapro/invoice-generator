const FIELDS = [
  { name: 'mpesaPaybill', label: 'Paybill number', numeric: true },
  { name: 'mpesaAccount', label: 'Account number' },
  { name: 'mpesaTill', label: 'Or till number', numeric: true },
  { name: 'accountName', label: 'Registered account name' },
]

export default function PaymentFields({ payment, onChange }) {
  return (
    <fieldset className="grid gap-3 sm:grid-cols-2">
      <legend className="mb-2 text-lg font-bold">M-Pesa payment</legend>
      {FIELDS.map((field) => (
        <label key={field.name} className="block text-sm font-medium text-gray-700">
          {field.label}
          <input
            className="mt-1 block w-full rounded border border-gray-300 px-3 py-2"
            inputMode={field.numeric ? 'numeric' : 'text'}
            value={payment[field.name]}
            onChange={(e) => onChange({ ...payment, [field.name]: e.target.value })}
          />
        </label>
      ))}
    </fieldset>
  )
}
