// Build and download a CSV file in the browser from rows already in
// memory (mock data for now; the same rows will come from the API).
// TODO: once the backend is ready these exports can switch to
// axios.get(url, { responseType: 'blob' }) if the lists get large.

function escapeCell(value) {
  if (value === null || value === undefined) return ''
  const text = String(value)
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function buildCsv(headers, rows) {
  const lines = [headers, ...rows].map((row) => row.map(escapeCell).join(','))
  return lines.join('\r\n')
}

export function downloadCsv(filename, headers, rows) {
  // The BOM keeps Excel reading accented names correctly.
  const blob = new Blob(['\uFEFF', buildCsv(headers, rows)], {
    type: 'text/csv;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  // Give the browser a moment to start the download before revoking.
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
