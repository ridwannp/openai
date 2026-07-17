'use client'

import { useState } from 'react'
import { Form, Input, Select, Button, Typography, Divider, Spin, message } from 'antd'

const { Title } = Typography
const { Option } = Select

export default function RekomendasiInfluencerPage() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')

  const onFinish = async values => {
    setLoading(true)
    setResult('')

    try {
      const res = await fetch('/api/influencer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      })

      const data = await res.json()
      if (res.ok) {
        setResult(data.content)
      } else {
        message.error('Gagal mendapatkan rekomendasi.')
      }
    } catch (err) {
      console.error(err)
      message.error('Terjadi kesalahan saat mengirim data.')
    }

    setLoading(false)
  }

  return (
    <div className='container'>
      <Form form={form} layout='vertical' onFinish={onFinish}>
        <Form.Item name='gender' label='Gender Target' rules={[{ required: true }]}>
          <Select placeholder='Pilih gender audiens' className='custom-select-transparent'>
            <Option value='Laki-laki'>Laki-laki</Option>
            <Option value='Perempuan'>Perempuan</Option>
            <Option value='Campuran'>Campuran</Option>
          </Select>
        </Form.Item>

        <Form.Item name='ageRange' label='Rentang Usia' rules={[{ required: true }]}>
          <Input placeholder='Contoh: 18-25' className='bg-transparent text-white placeholder:text-white' />
        </Form.Item>

        <Form.Item name='location' label='Lokasi Target' rules={[{ required: true }]}>
          <Input placeholder='Contoh: Jakarta, Bandung' className='bg-transparent text-white placeholder:text-white' />
        </Form.Item>

        <Form.Item name='interest' label='Minat atau Niche' rules={[{ required: true }]}>
          <Input
            placeholder='Contoh: fashion, gaming, kuliner'
            className='bg-transparent text-white placeholder:text-white'
          />
        </Form.Item>

        <Form.Item name='goal' label='Tujuan Kampanye' rules={[{ required: true }]}>
          <Input
            placeholder='Contoh: meningkatkan awareness, penjualan'
            className='bg-transparent text-white placeholder:text-white'
          />
        </Form.Item>

        <Form.Item name='platform' label='Platform Sosial Media' rules={[{ required: true }]}>
          <Select placeholder='Pilih platform' className='custom-select-transparent'>
            <Option value='TikTok'>TikTok</Option>
            <Option value='Instagram'>Instagram</Option>
            <Option value='YouTube'>YouTube</Option>
          </Select>
        </Form.Item>

        <Form.Item>
          <Button type='primary' htmlType='submit' loading={loading}>
            {loading ? 'Menganalisis...' : 'Dapatkan Rekomendasi'}
          </Button>
        </Form.Item>
      </Form>

      {result && (
        <>
          <Divider />
          <div className='prose' dangerouslySetInnerHTML={{ __html: result }} />
        </>
      )}
    </div>
  )
}
