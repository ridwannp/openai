// /pages/api/ai-content-planner.ts

export default async function handler(req, res) {
  const { niche, frequency, platform } = req.body

  const prompt = `
Saya ingin kamu bertindak sebagai Content Planner Profesional untuk media sosial. Berdasarkan input berikut:
- Niche: ${niche}
- Frekuensi posting: ${frequency} kali seminggu
- Platform: ${platform}

Buatkan rencana konten selama 30 hari ke depan dalam bentuk tabel dengan format berikut:
- Tanggal
- Topik
- Generate judul dan CTA
- Generate hashtag yang relevan dan populer.
- Jenis Konten (Edukatif, Hiburan, Tren, Tutorial, dll)
- Tujuan Konten (Engage, Awareness, atau Sales)

Jawaban harus dalam format HTML tabel tanpa kode blok atau markdown. Jangan beri teks tambahan, hanya tabel HTML bersih.
`

  // Kirim ke Azure AI / OpenAI
  const aiRes = await fetch(`${process.env.ENDPOINT}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [{ role: 'system', content: prompt }],
      temperature: 0.7
    })
  })

  const data = await aiRes.json()

  res.status(200).json({ html: data.choices?.[0]?.message?.content || '' })
}
