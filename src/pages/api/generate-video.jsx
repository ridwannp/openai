// File: pages/api/generate-affiliate-video.js
import { writeFile } from 'fs/promises'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' })
  }

  const { prompt, tone, idea, duration } = req.body

  const systemPrompt = `
    Bertindak sebagai scriptwritter yang berpengalaman. Anda bertugas untuk menuangkan ide-ide inovatif dan menarik untuk naskah baru. Ceritanya harus orisinal, menarik, dan diterima oleh khalayak luas. Pertimbangkan berbagai genre, latar, karakter, dan alur cerita. Pastikan setiap ide memiliki sinopsis singkat, yang menyoroti tema utamanya dan alur karakter yang potensial. Berdasarkan masukan ceo perusahaan, bantu buat skrip video.
    Berikut detailnya:
    - Ide Konten: "${prompt}"
    - Gaya Suara (Tone): "${tone || 'bebas'}"
    - Jenis Konten: "${idea || 'bebas'}"
    - Durasi: maksimal ${duration || '60'} detik

    Tugasmu:
    1. Buat judul video yang menarik.
    2. Buat hook pembuka (1-2 kalimat pertama) yang bikin penonton tertarik dalam 3 detik pertama.
    3. Buat isi skrip utama (dalam bentuk poin-poin jika perlu) yang sesuai durasi.
    4. Tambahkan kalimat penutup atau ajakan (CTA).

    Gunakan gaya bahasa sesuai tone, dan sesuaikan gaya penyampaian dengan jenis kontennya.

    **Output dalam format HTML murni**, tanpa tag <html>, <body>, atau blok kode.
    Gunakan tag
  `

  try {
    // 1. Generate script
    const response = await fetch(`${process.env.ENDPOINT}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{ role: 'system', content: systemPrompt }],
        temperature: 0.85
      })
    })

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    // 2. Generate TTS
    const ssml = `<speak version='1.0' xml:lang='id-ID'><voice name='id-ID-GadisNeural'>${content.replace(/<[^>]*>?/gm, '')}</voice></speak>`
    const ttsRes = await fetch(`${process.env.API_SPEECH_ENDPOINT}`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': process.env.AZURE_SPEECH_KEY || '',
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-16khz-32kbitrate-mono-mp3'
      },
      body: ssml
    })

    const audioBuffer = await ttsRes.arrayBuffer()
    const audioFileName = `audio-${uuidv4()}.mp3`
    const audioPath = path.join(process.cwd(), 'public', 'tts', audioFileName)
    await writeFile(audioPath, Buffer.from(audioBuffer))

    res.status(200).json({
      script: content,
      audioUrl: `/tts/${audioFileName}`
    })
  } catch (error) {
    console.error('Error generating script/audio:', error)
    res.status(500).json({ error: 'Gagal generate video script/audio' })
  }
}
