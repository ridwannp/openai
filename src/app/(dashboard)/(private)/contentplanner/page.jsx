import React from 'react'
import dynamic from 'next/dynamic'

const AiContentPlanner = dynamic(() => import('@/components/globalComponent/content'), {
  ssr: false
})
export default function ContentPlanner() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Content Planner</h1>
      <p className='p-3 my-3'>
        Rencanakan konten media sosial kamu dengan lebih mudah dan strategis. Buat jadwal teratur, kelola ide-ide
        kreatif, dan tingkatkan konsistensi unggahanmu untuk menjangkau lebih banyak audiens, membangun engagement yang
        kuat, dan mengoptimalkan pertumbuhan akunmu secara berkelanjutan.
      </p>
      <div className='mt-6'>
        <AiContentPlanner />
      </div>
    </div>
  )
}
