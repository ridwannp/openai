const functions = require('firebase-functions')
const admin = require('firebase-admin')
const { OpenAIClient, AzureKeyCredential } = require('@azure/openai')

// Inisialisasi Firebase Admin SDK
admin.initializeApp()

// Ambil konfigurasi dari environment variables
const openaiConfig = functions.config().openai
const azureOpenAiKey = openaiConfig.key
const azureOpenAiEndpoint = openaiConfig.endpoint
// Asumsikan Anda memiliki deployment name untuk model Anda, misal 'gpt-4o-deployment'
const azureOpenAiDeploymentName = 'ridwan-openai' // Ganti dengan nama deployment Anda

// Inisialisasi Azure OpenAI Client
const client = new OpenAIClient(azureOpenAiEndpoint, new AzureKeyCredential(azureOpenAiKey))

/**
 * Cloud Function untuk mendapatkan rekomendasi produk dari Azure OpenAI.
 * Dipanggil dari frontend menggunakan httpsCallable.
 */
exports.getProductRecommendations = functions.https.onCall(async (data, context) => {
  // 1. Verifikasi Autentikasi Pengguna
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Pengguna harus login untuk mendapatkan rekomendasi.')
  }

  const { affiliatorId, affiliatorNiche, preferredCategories } = data // Data yang dikirim dari frontend

  // 2. Ambil Data Produk dari Firestore
  // Untuk efisiensi, ambil hanya produk yang relevan atau batasi jumlahnya.
  // Anda bisa memfilter berdasarkan preferredCategories atau data lain.
  const productsSnapshot = await admin.firestore().collection('products').get()
  const products = productsSnapshot.docs.map(doc => doc.data())

  // Format data produk menjadi string atau array yang bisa dipahami OpenAI
  const formattedProducts = products
    .map(p => {
      return `- Nama: ${p.name}\n  Deskripsi: ${p.description}\n  Kategori: ${p.category}`
    })
    .join('\n\n')

  // 3. Buat Prompt untuk Azure OpenAI
  const prompt = `Sebagai asisten rekomendasi produk untuk affiliator, berikan 5 produk teratas dari daftar berikut yang paling relevan dan berpotensi tinggi untuk affiliator dengan niche "${affiliatorNiche}" dan preferensi kategori "${preferredCategories.join(', ')}". Fokus pada produk yang paling mungkin menarik audiens mereka dan menghasilkan konversi tinggi. Berikan hasilnya dalam format daftar bullet point, hanya nama produk.

Daftar Produk:
${formattedProducts}

Rekomendasi Produk:`

  try {
    // 4. Panggil Azure OpenAI Service
    const completion = await client.getCompletions(
      azureOpenAiDeploymentName, // Nama deployment model Anda
      [prompt],
      { maxTokens: 500 } // Sesuaikan maxTokens sesuai kebutuhan
    )

    // 5. Parse Respons dari OpenAI
    const recommendedText = completion.choices[0].text

    // Asumsikan OpenAI memberikan daftar bullet point, kita parse untuk mendapatkan nama produk.
    // Contoh parsing sederhana, Anda mungkin perlu regex yang lebih robust.
    const recommendedProductNames = recommendedText
      .split('\n')
      .filter(line => line.startsWith('- '))
      .map(line => line.substring(2).trim()) // Hapus '- ' di awal

    // 6. Ambil detail produk dari nama yang direkomendasikan
    const finalRecommendedProducts = products.filter(p =>
      recommendedProductNames.some(recName => p.name.includes(recName))
    )

    return finalRecommendedProducts
  } catch (error) {
    console.error('Error calling Azure OpenAI Service:', error)
    throw new functions.https.HttpsError('internal', 'Gagal mendapatkan rekomendasi produk dari AI.', error.message)
  }
})
