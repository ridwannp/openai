export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { prompt } = req.body

  const systemPrompt = `
  Kamu adalah asisten kreatif TikTok. Berdasarkan ide berikut, bantu buat:
  1. Caption TikTok singkat tapi menarik.
  2. Hook pembuka 1–2 kalimat pertama yang bikin penonton stay.
  3. 5 rekomendasi ide video yang bisa dibuat dari prompt tersebut.

  Berikan hasilnya dalam format HTML murni. Gunakan tag semantik seperti <h3>, <h4>, <p>, <ul>, <li>, dan <strong>. Jangan gunakan Markdown (seperti ### atau **bold**) dan jangan bungkus dengan <html> atau <body>. Jangan sertakan \`\`\`html atau blok kode apapun. Berikan hanya string HTML bersih yang siap ditampilkan di antarmuka pengguna.

  Berikut ide kontennya: "${prompt}"
  `
  try {
    const response = await fetch(`${process.env.ENDPOINT}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{ role: 'system', content: systemPrompt }],
        temperature: 0.7
      })
    })

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    res.status(200).json({ content })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Gagal generate caption' })
  }
}
