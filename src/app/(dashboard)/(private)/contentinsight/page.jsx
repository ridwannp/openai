import React from 'react'
import { Card } from 'antd'
import dynamic from 'next/dynamic'

const UploadCSV = dynamic(() => import('@/components/globalComponent/upload'), {
  ssr: false
})
export default function UploadPage() {
  return (
    <div className='container mx-auto'>
      <h1 className='text-2xl font-bold'>Analyze Content</h1>
      <p className='p-3 my-3'>
        Menu Upload berfungsi untuk mengunggah file .csv data analytics tiktok, dan menampilkan hasil analisis AI dalam
        bentuk ringkasan yang mudah dipahami. <br /> Fitur ini mempermudah dalam membaca data dan mengambil keputusan
        cepat tanpa perlu membuka file secara manual.
      </p>
      <div className='mt-6'>
        <UploadCSV />
      </div>
    </div>
  )
}
