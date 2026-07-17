import React from 'react'
import dynamic from 'next/dynamic'

const InfluencerForm = dynamic(() => import('@/components/globalComponent/influencer'), {
  ssr: false
})
export default function Influencer() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Rekomendasi Influencer</h1>
      <p className='p-3 my-3'>
        Fitur Rekomendasi Influencer dirancang untuk membantu brand, marketer, dan content creator menemukan influencer
        yang relevan berdasarkan niche, platform, dan tujuan kampanye. Dengan memasukkan kriteria seperti topik, target
        audiens, dan platform sosial media (TikTok, Instagram, YouTube, dll), sistem akan memberikan daftar influencer
        yang sesuai dan memiliki potensi kolaborasi tinggi.
      </p>
      <div className='mt-6'>
        <InfluencerForm />
      </div>
    </div>
  )
}
