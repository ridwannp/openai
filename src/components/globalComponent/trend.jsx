'use client'

import { useState } from 'react'
import { Button, Select, Typography, message, Spin } from 'antd'

const { Title } = Typography

const categories = [
  'Edukasi',
  'Fashion',
  'Gaming',
  'Kesehatan',
  'Teknologi',
  'Keuangan',
  'Parenting',
  'Kuliner',
  'Travel'
]

export default function TrendFinder() {
  const [niche, setNiche] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleSubmit = async () => {
    if (!niche) return message.warning('Pilih kategori terlebih dahulu')
    setLoading(true)
    try {
      const res = await fetch('/api/trend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche })
      })
      const data = await res.json()
      setResult(data?.content)
    } catch (err) {
      message.error('Gagal mendapatkan topik')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='p-6 space-y-6'>
      <div className='space-y-2 w-full'>
        <p>Pilih kategori atau niche:</p>
        <Select
          className='custom-select-transparent'
          showSearch
          placeholder='Pilih kategori'
          options={categories.map(c => ({ value: c.toLowerCase(), label: c }))}
          onChange={setNiche}
          style={{ width: 300 }}
        />
      </div>

      <Button type='primary' onClick={handleSubmit} loading={loading}>
        Temukan Topik Populer
      </Button>

      <div className='mt-6'>
        {loading && <Spin />}
        {result && <div className='p-4 rounded shadow' dangerouslySetInnerHTML={{ __html: result }} />}
      </div>
    </div>
  )
}
