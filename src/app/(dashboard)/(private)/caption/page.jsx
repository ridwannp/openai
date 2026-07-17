import React from 'react'
import dynamic from 'next/dynamic'

const GenerateCaption = dynamic(() => import('@/components/globalComponent/caption'), {
  ssr: false
})
export default function Caption() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Caption Generator</h1>
      <p className='p-3 my-3'>
        Bantu buat caption TikTok yang menarik, lengkap dengan hook pembuka yang memikat, isi yang relevan dengan ide
        utama, dan rekomendasi jenis video yang bisa dibuat. Masukkan ide, konten, atau pesan utama Anda, dan sistem
        akan secara otomatis menghasilkan caption kreatif dan sugesti konten untuk mendukung performa di TikTok.
      </p>
      <div className='mt-6'>
        <GenerateCaption />
      </div>
    </div>
  )
}
