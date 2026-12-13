// The API sends plain dates, which parse as UTC. Any other zone could shift the day.
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

// Returns null for a missing or unparseable date, so callers can skip the field.
function parseDate(value) {
  const date = new Date(value ?? '')
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatDate(value) {
  const date = parseDate(value)
  return date && dateFormat.format(date)
}

export function getYear(value) {
  const date = parseDate(value)
  return date && date.getUTCFullYear()
}
