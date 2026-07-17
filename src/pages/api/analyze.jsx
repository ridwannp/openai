export default async function handler(req, res) {
  const { data } = req.body
  const prompt = `
  Saya ingin kamu bertindak sebagai analis performa Tiktok. Berdasarkan data insight yang saya berikan, lakukan hal berikut:
  1. Temukan pola konten dengan performa terbaik.
  2. Identifikasi konten dengan performa rendah dan kemungkinan penyebabnya.
  3. Berikan 3–5 rekomendasi strategi konten yang bisa digunakan untuk meningkatkan performa ke depannya.
  
  Berikan hasilnya dalam format HTML murni. Gunakan tag semantik seperti <h3>, <h4>, <p>, <ul>, <li>, dan <strong>. Jangan gunakan Markdown (seperti ### atau **bold**) dan jangan bungkus dengan <html> atau <body>. Jangan sertakan \`\`\`html atau blok kode apapun. Berikan hanya string HTML bersih yang siap ditampilkan di antarmuka pengguna.
  
  Berikut datanya:
  \n\n${JSON.stringify(data.slice(0, 10), null, 2)}`

  try {
    const response = await fetch(`${process.env.ENDPOINT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: prompt }]
      })
    })

    const json = await response.json()
    const analysis = json.choices?.[0]?.message?.content || 'No analysis'
    res.status(200).json({ analysis })
  } catch (e) {
    res.status(500).json({ error: 'Gagal memproses AI' })
  }
}
