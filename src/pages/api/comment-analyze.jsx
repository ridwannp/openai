// pages/api/analyze-comments.js

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { videoId } = req.body
  if (!videoId) return res.status(400).json({ error: 'Missing videoId' })

  try {
    // 1. Ambil komentar & nama dari YouTube
    const ytRes = await fetch(
      `https://www.googleapis.com/youtube/v3/commentThreads?key=${process.env.YOUTUBE_API_KEY}&textFormat=plainText&part=snippet&maxResults=50&videoId=${videoId}`
    )
    const metaRes = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=${process.env.YOUTUBE_API_KEY}`
    )
    const metaJson = await metaRes.json()
    const videoTitle = metaJson.items?.[0]?.snippet?.title || 'Tidak diketahui'

    const yt = await ytRes.json()
    console.log(videoTitle)
    const comments = yt.items
      ?.map(item => {
        const comment = item.snippet.topLevelComment.snippet
        return {
          text: comment.textDisplay,
          author: comment.authorDisplayName
        }
      })
      .filter(c => c.text && c.author)

    if (!comments || comments.length === 0) {
      return res.status(404).json({ error: 'Komentar tidak ditemukan.' })
    }

    // 2. Prompt ke Azure OpenAI
    const prompt = `
Berikut komentar-komentar dari sebuah video YouTube:

${comments.map(c => `- "${c.text}" — oleh @${c.author}`).join('\n')}

Tolong analisa komentar-komentar tersebut dan kembalikan hasil dalam format JSON valid saja:

{
  "summary": "Ringkasan umum komentar",
  "sentiment_distribution": {
    "positif": jumlah,
    "netral": jumlah,
    "negatif": jumlah
  },
  "topics": ["topik1", "topik2", ...],
  "highlight_comments": {
    "positif": {
      "text": "Komentar positif terbaik",
      "author": "nama akun"
    },
    "negatif": {
      "text": "Komentar negatif paling mencolok",
      "author": "nama akun"
    }
  }
}
`

    const aiRes = await fetch(process.env.ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.4,
        max_tokens: 1000
      })
    })

    const aiData = await aiRes.json()
    const content = aiData.choices?.[0]?.message?.content || ''
    const json = extractJsonFromText(content)

    if (!json) return res.status(500).json({ error: 'Gagal parsing hasil AI.' })

    return res.status(200).json({
      ...json,
      videoTitle
    })
  } catch (error) {
    console.error('Error:', error)
    return res.status(500).json({ error: 'Terjadi kesalahan server.' })
  }
}

// Ekstrak JSON dari string menggunakan regex
function extractJsonFromText(text) {
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) return null
  try {
    return JSON.parse(match[0])
  } catch {
    return null
  }
}
