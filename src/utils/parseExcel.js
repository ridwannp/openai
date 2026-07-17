import * as XLSX from 'xlsx'
import Papa from 'papaparse'

export const parseFileToJson = async (filepath, mimetype) => {
  const fs = await import('fs')
  const buffer = fs.readFileSync(filepath)

  if (mimetype === 'text/csv') {
    return new Promise((resolve, reject) => {
      Papa.parse(buffer.toString(), {
        header: true,
        complete: results => resolve(results.data),
        error: reject
      })
    })
  } else {
    const workbook = XLSX.read(buffer, { type: 'buffer' })
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    return XLSX.utils.sheet_to_json(worksheet)
  }
}
