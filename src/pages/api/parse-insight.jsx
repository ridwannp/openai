import formidable from 'formidable'
import path from 'path'
import fs from 'fs'
import { parseFileToJson } from '@/utils/parseExcel'

export const config = {
  api: {
    bodyParser: false
  }
}

export default async function handler(req, res) {
  const form = formidable({ uploadDir: './', keepExtensions: true })

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: 'Error parsing form' })
    const file = files.file[0]

    try {
      const data = await parseFileToJson(file.filepath, file.mimetype)
      res.status(200).json({ data })
    } catch (e) {
      res.status(500).json({ error: 'Gagal parsing file' })
    }
  })
}
