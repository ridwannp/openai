export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { niche } = req.body

  const systemPrompt = `
Kamu adalah analis tren konten digital di Indonesia. Berdasarkan niche berikut: "${niche}", bantu temukan:

1. 3-5 topik yang sedang trending di media sosial atau digital.
2. Sertakan alasan kenapa topik itu sedang populer (bisa karena event, tren, viral, isu terkini) dengan format penomoran dan paragraf deskriptif.
3. Berikan hasil dalam format HTML murni menggunakan tag <h3>, <ul>, <li>, dan <p>. Jangan gunakan Markdown atau blok kode apapun.
`

  try {
    const response = await fetch(process.env.ENDPOINT, {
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
    console.error('Trend Finder Error:', error)
    res.status(500).json({ error: 'Gagal memuat data trending' })
  }
}
