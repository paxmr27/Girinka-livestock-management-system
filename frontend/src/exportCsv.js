// Stops spreadsheet programs from running a cell as a formula
function safe(value) {
  const s = value === null || value === undefined ? '' : String(value)
  return /^[=@\t\r]/.test(s) || /^[+-](?!\d)/.test(s) ? `'${s}` : s
}

export function downloadCsv(filename, headers, rows) {
  const quote = (v) => `"${safe(v).replace(/"/g, '""')}"`
  const lines = [headers, ...rows].map((row) => row.map(quote).join(','))

  // The leading \uFEFF makes Excel read accented characters correctly
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}