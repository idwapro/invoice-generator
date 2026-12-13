import { formatDate, formatKsh } from '../lib/format.js'
import { lineTotal, totals, VAT_RATE } from '../lib/totals.js'

export default function InvoicePreview({ invoice }) {
  const { client, payment, items } = invoice
  const { subtotal, vat, grandTotal } = totals(invoice)
  const isQuote = invoice.type === 'quote'
  const hasPayment = payment.mpesaPaybill || payment.mpesaTill

  return (
    <article className="rounded border border-gray-200 bg-white p-4 text-sm shadow-sm sm:p-8 print:border-0 print:p-0 print:shadow-none">
      <header className="flex wrap-anywhere flex-wrap justify-between gap-4 border-b-2 border-emerald-700 pb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-wide text-emerald-700 uppercase">{invoice.type}</h2>
          {payment.accountName && <p className="mt-1 font-medium">From: {payment.accountName}</p>}
        </div>
        <dl className="grid grid-cols-[auto_auto] gap-x-3 self-start text-right">
          <dt className="text-gray-500">Number</dt>
          <dd className="font-semibold">{invoice.number || '—'}</dd>
          <dt className="text-gray-500">Issued</dt>
          <dd>{formatDate(invoice.issuedOn)}</dd>
          <dt className="text-gray-500">{isQuote ? 'Valid until' : 'Due'}</dt>
          <dd>{formatDate(invoice.dueOn)}</dd>
        </dl>
      </header>

      <section className="py-4 wrap-anywhere">
        <h3 className="text-xs font-semibold text-gray-500 uppercase">{isQuote ? 'Prepared for' : 'Bill to'}</h3>
        {client.business && <p className="font-semibold">{client.business}</p>}
        {client.name && <p>{client.name}</p>}
        {client.phone && <p>{client.phone}</p>}
        {client.email && <p>{client.email}</p>}
        {!client.business && !client.name && <p className="text-gray-400">No client yet</p>}
      </section>

      {items.length === 0 ? (
        <p className="py-4 text-center text-gray-400">No line items yet.</p>
      ) : (
        <table className="w-full text-left text-xs sm:text-sm print:text-sm">
          <thead>
            <tr className="border-b border-gray-300 text-xs text-gray-500 uppercase">
              <th className="py-2">Description</th>
              <th className="px-1 py-2 text-right whitespace-nowrap sm:px-2">Qty</th>
              <th className="px-1 py-2 text-right whitespace-nowrap sm:px-2">Unit price</th>
              <th className="py-2 text-right whitespace-nowrap">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="break-inside-avoid border-b border-gray-100 align-top">
                <td className="py-2 wrap-anywhere">{item.description || <span className="text-gray-400">No description</span>}</td>
                <td className="px-1 py-2 text-right whitespace-nowrap sm:px-2">{item.quantity}</td>
                <td className="px-1 py-2 text-right whitespace-nowrap sm:px-2">
                  {Number.isInteger(item.unitPrice) ? formatKsh(item.unitPrice) : '—'}
                </td>
                <td className="py-2 text-right whitespace-nowrap">{formatKsh(lineTotal(item))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <dl className="mt-4 ml-auto grid w-full max-w-64 break-inside-avoid grid-cols-2 gap-y-1 text-right">
        <dt>Subtotal</dt>
        <dd>{formatKsh(subtotal)}</dd>
        {invoice.vatApplies && (
          <>
            <dt>VAT ({VAT_RATE * 100}%)</dt>
            <dd>{formatKsh(vat)}</dd>
          </>
        )}
        <dt className="border-t border-gray-300 pt-2 text-base font-bold">Total</dt>
        <dd className="border-t border-gray-300 pt-2 text-base font-bold">{formatKsh(grandTotal)}</dd>
      </dl>

      {hasPayment && (
        <section className="mt-6 break-inside-avoid rounded bg-emerald-50 p-4 wrap-anywhere">
          <h3 className="font-semibold">Pay with M-Pesa</h3>
          {payment.mpesaPaybill && (
            <p>
              Paybill <b>{payment.mpesaPaybill}</b>, account <b>{payment.mpesaAccount || '—'}</b>
            </p>
          )}
          {payment.mpesaTill && (
            <p>
              Till number <b>{payment.mpesaTill}</b>
            </p>
          )}
          {payment.accountName && <p>Account name: {payment.accountName}</p>}
        </section>
      )}

      {invoice.notes && (
        <section className="mt-4 break-inside-avoid wrap-anywhere">
          <h3 className="text-xs font-semibold text-gray-500 uppercase">Notes</h3>
          <p className="whitespace-pre-wrap">{invoice.notes}</p>
        </section>
      )}
    </article>
  )
}
