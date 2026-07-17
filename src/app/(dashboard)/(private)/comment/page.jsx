import React from 'react'
import { Card } from 'antd'
import dynamic from 'next/dynamic'

const YoutubeAnalysisPage = dynamic(() => import('@/components/globalComponent/comment'), {
  ssr: false
})
export default function CommentAnalyze() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Analyze Comment Youtube</h1>
      <p className='p-3 my-3'>
        Dapatkan pemahaman mendalam tentang bagaimana audiens merespons video YouTube kamu. <br />
        Fitur ini menggunakan kecerdasan buatan untuk menganalisis komentar secara otomatis dan menyajikan insight yang
        berguna.
      </p>
      <div className='mt-6'>
        <YoutubeAnalysisPage />
      </div>
    </div>
  )
}
