export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { gender, ageRange, location, interest, goal } = req.body

  const systemPrompt = `
Kamu adalah pakar marketing digital dan analis sosial media. Tugasmu adalah memberikan rekomendasi influencer TikTok yang tepat untuk sebuah brand berdasarkan target audiens dan tujuan kampanye mereka.

Berikut detail target:
- Gender: ${gender}
- Rentang Usia: ${ageRange}
- Lokasi: ${location}
- Minat/Kategori: ${interest}
- Tujuan Kampanye: ${goal}

Berikan jawaban dalam format HTML murni (tidak pakai <html> atau <body>). Sertakan:

1. Tipe influencer yang cocok (nano, micro, macro, mega).
2. 5 contoh akun influencer dari indonesia berdasarkan tipe influencer yang populer di platform tersebut
3. Karakteristik konten dan persona influencer yang ideal.
4. Strategi konten yang bisa dijalankan bersama influencer.
5. Rekomendasi waktu posting terbaik.

Gunakan gaya penulisan profesional namun tetap mudah dipahami brand pemula.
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
        temperature: 0.8
      })
    })

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    res.status(200).json({ content })
  } catch (error) {
    console.error('Error generating influencer recommendation:', error)
    res.status(500).json({ error: 'Gagal mendapatkan rekomendasi influencer' })
  }
}
