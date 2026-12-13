// Display formatting: KSh amounts and DD/MM/YYYY dates.
const numberFormat = new Intl.NumberFormat('en-KE')

export function formatKsh(value) {
  return `KSh ${numberFormat.format(value)}`
}

export function formatDate(iso) {
  if (!iso) return '—'
  const [year, month, day] = iso.split('-')
  return `${day}/${month}/${year}`
}

// YYYY-MM-DD in local time, which is what <input type="date"> expects
export function isoDate(daysFromToday = 0) {
  const date = new Date()
  date.setDate(date.getDate() + daysFromToday)
  return date.toLocaleDateString('en-CA')
}
