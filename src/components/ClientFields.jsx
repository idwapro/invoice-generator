const inputClass = 'mt-1 block w-full rounded border border-gray-300 px-3 py-2'

function Field({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}
      <input
        type={type}
        className={inputClass}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

export default function ClientFields({ invoice, onChange }) {
  function setField(field, value) {
    onChange({ ...invoice, [field]: value })
  }

  function setClientField(field, value) {
    onChange({ ...invoice, client: { ...invoice.client, [field]: value } })
  }

  return (
    <fieldset className="grid gap-3 sm:grid-cols-2">
      <legend className="mb-2 text-lg font-bold">Client and document</legend>
      <Field
        label="Client name"
        placeholder="Wanjiku Kamau"
        value={invoice.client.name}
        onChange={(v) => setClientField('name', v)}
      />
      <Field
        label="Business name"
        placeholder="Nairobi Design Studio"
        value={invoice.client.business}
        onChange={(v) => setClientField('business', v)}
      />
      <Field
        label="Phone"
        type="tel"
        placeholder="0712 345 678"
        value={invoice.client.phone}
        onChange={(v) => setClientField('phone', v)}
      />
      <Field
        label="Email"
        type="email"
        placeholder="wanjiku@example.co.ke"
        value={invoice.client.email}
        onChange={(v) => setClientField('email', v)}
      />
      <Field
        label="Number"
        placeholder="INV-0001"
        value={invoice.number}
        onChange={(v) => setField('number', v)}
      />
      <Field label="Issue date" type="date" value={invoice.issuedOn} onChange={(v) => setField('issuedOn', v)} />
      <Field label={invoice.type === 'quote' ? 'Valid until' : 'Due date'} type="date" value={invoice.dueOn} onChange={(v) => setField('dueOn', v)} />
    </fieldset>
  )
}