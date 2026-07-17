import React from 'react'
import dynamic from 'next/dynamic'

const VideoGenerator = dynamic(() => import('@/components/globalComponent/video'), {
  ssr: false
})
export default function GenerateVideo() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Video Generator</h1>
      <p className='p-3 my-3'>
        Fitur Trend Finder membantu kreator, marketer, dan tim konten untuk menemukan topik-topik yang sedang viral dan
        relevan berdasarkan niche atau kategori tertentu. <br />
        Dengan bantuan AI, sistem menganalisis tren digital terbaru dari berbagai platform dan menyajikan rekomendasi
        topik yang sedang ramai diperbincangkan, lengkap dengan insight mengapa topik tersebut populer.
      </p>
      <div className='mt-6'>
        <VideoGenerator />
      </div>
    </div>
  )
}
