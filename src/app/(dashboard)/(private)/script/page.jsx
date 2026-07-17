import React from 'react'
import dynamic from 'next/dynamic'

const VideoScriptGenerator = dynamic(() => import('@/components/globalComponent/script'), {
  ssr: false
})
export default function ScriptGenerator() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Script Generator</h1>
      <p className='p-3 my-3'>
        Fitur Video Script Generator membantu kreator konten dalam menghasilkan skrip video TikTok, Instagram Reels,
        atau YouTube Shorts yang menarik, cepat, dan sesuai target audiens. Dengan hanya memasukkan ide konten, gaya
        suara, jenis konten, dan durasi video.
      </p>
      <div className='mt-6'>
        <VideoScriptGenerator />
      </div>
    </div>
  )
}
