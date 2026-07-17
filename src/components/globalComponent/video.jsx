'use client'

import { useState } from 'react'
import { Form, Input, Select, InputNumber, Button, Typography, Divider, message } from 'antd'

const { TextArea } = Input
const { Title } = Typography
const { Option } = Select

export default function AffiliateVideoGeneratorAntd() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleGenerate = async values => {
    // const { prompt, tone, idea, duration } = values
    // setLoading(true)
    // setResult(null)
    // try {
    //   const res = await fetch('/api/generate-affiliate-video', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ prompt, tone, idea, duration })
    //   })
    //   const data = await res.json()
    //   if (res.ok) {
    //     setResult(data)
    //   } else {
    //     throw new Error(data.error || 'Gagal mengambil hasil')
    //   }
    // } catch (err) {
    //   console.error(err)
    //   message.error('Gagal generate script/audio.')
    // } finally {
    //   setLoading(false)
    // }
  }

  return (
    <div className='container p-4 bg-transparent'>
      <Form
        layout='vertical'
        form={form}
        onFinish={handleGenerate}
        initialValues={{
          tone: 'bebas',
          idea: 'bebas',
          duration: 60
        }}
      >
        <Form.Item label='Ide Konten' name='prompt' rules={[{ required: true, message: 'Tolong masukkan ide konten' }]}>
          <TextArea
            rows={3}
            placeholder='Contoh: produk skincare bikin glowing'
            className='bg-transparent text-white placeholder:text-white'
          />
        </Form.Item>

        <Form.Item label='Gaya Suara (Tone)' name='tone'>
          <Select className='custom-select-transparent' style={{ minWidth: 160 }}>
            <Option value='bebas'>Bebas</Option>
            <Option value='formal'>Formal</Option>
            <Option value='santai'>Santai</Option>
            <Option value='persuasif'>Persuasif</Option>
          </Select>
        </Form.Item>

        <Form.Item label='Jenis Konten' name='idea'>
          <Select className='custom-select-transparent' style={{ minWidth: 160 }}>
            <Option value='bebas'>Bebas</Option>
            <Option value='testimoni'>Testimoni</Option>
            <Option value='storytelling'>Storytelling</Option>
            <Option value='edukatif'>Edukasi</Option>
          </Select>
        </Form.Item>

        <Form.Item label='Durasi Maksimal (Detik)' name='duration'>
          <InputNumber
            className='!bg-transparent !text-white [&>input]:bg-transparent [&>input]:text-white [&_.ant-input-number-group-addon]:bg-transparent [&_.ant-input-number-group-addon]:text-white'
            min={10}
            max={120}
            addonAfter='detik'
            style={{ width: 160 }}
          />
        </Form.Item>

        <Form.Item>
          <Button className='w-[300px]' type='primary' htmlType='submit' loading={loading} block>
            Generate Script + Audio (Coming Soon)
          </Button>
        </Form.Item>
      </Form>

      {result && (
        <div className='mt-6 space-y-4'>
          <Divider>Hasil Script</Divider>
          <div className='bg-gray-50 p-4 rounded border' dangerouslySetInnerHTML={{ __html: result.script }} />

          <Divider>Audio Preview</Divider>
          <audio controls src={result.audioUrl} style={{ width: '100%' }} />
        </div>
      )}
    </div>
  )
}
