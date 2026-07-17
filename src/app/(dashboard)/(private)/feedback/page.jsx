import React from 'react'
import dynamic from 'next/dynamic'

const FeedbackForm = dynamic(() => import('@/views/Feedback'), {
  ssr: false
})
export default function Feedback() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Feedback & Support</h1>
      <p className='p-3 my-3'>
        Feedback dan Rating Aplikasi memungkinkan pengguna memberikan penilaian terhadap kualitas dan pengalaman
        menggunakan aplikasi. <br />
        Dengan sistem rating 1–5 bintang dan kolom saran/masukan, fitur ini membantu tim pengembang memahami kebutuhan,
        kritik, maupun apresiasi pengguna secara langsung.
      </p>
      <div className='mt-6'>
        <FeedbackForm />
      </div>
    </div>
  )
}
