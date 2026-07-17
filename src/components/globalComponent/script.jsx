'use client'

import React, { useState } from 'react'
import { Form, Input, Button, Select, InputNumber, Typography, Spin, message } from 'antd'
import axios from 'axios'

const { Title } = Typography
const { TextArea } = Input
const { Option } = Select

const tone = [
  'Formal',
  'Informal',
  'Optimistic',
  'Worried',
  'Friendly',
  'Curious',
  'Assertive',
  'Encouraging',
  'Surprised',
  'Cooperative'
]
const idea = ['Tutorial', 'Storytelling', 'Edukasi', 'Review', 'Daily Life']

const VideoScriptGenerator = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [lastInput, setLastInput] = useState(null)

  const handleGenerate = async () => {
    const values = await form.validateFields()
    const currentInput = JSON.stringify(values)

    if (currentInput === lastInput && result) {
      message.info('Sudah menghasilkan skrip untuk input ini.')
      return
    }

    setLoading(true)
    setLastInput(currentInput)

    try {
      const res = await axios.post('/api/generate-script', values)
      setResult(res.data.content)
    } catch (err) {
      message.error('Gagal menghasilkan script')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    form.resetFields()
    setResult(null)
    setLastInput(null)
  }

  return (
    <div className='container mx-auto'>
      <Form layout='vertical' form={form}>
        <Form.Item name='prompt' label='Ide Konten' rules={[{ required: true, message: 'Isi ide konten' }]}>
          <TextArea
            rows={3}
            placeholder='Contoh: Cara menabung dengan gaji kecil'
            className='bg-transparent text-white placeholder:text-white'
          />
        </Form.Item>

        <Form.Item name='tone' label='Gaya Suara'>
          <Select placeholder='Pilih tone (opsional)' allowClear className='custom-select-transparent'>
            {tone.map(t => (
              <Option key={t} value={t}>
                {t}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name='idea' label='Jenis Konten'>
          <Select placeholder='Pilih jenis konten' allowClear className='custom-select-transparent'>
            {idea.map(i => (
              <Option key={i} value={i}>
                {i}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name='duration' label='Durasi Video (detik)'>
          <InputNumber
            min={15}
            max={300}
            placeholder='Contoh: 60'
            style={{ width: '100%' }}
            className='custom-input-number bg-transparent text-white placeholder:text-white'
          />
        </Form.Item>

        <Form.Item>
          <div className='flex gap-3'>
            <Button type='primary' onClick={handleGenerate} loading={loading}>
              Generate
            </Button>
            <Button onClick={handleReset}>Reset</Button>
          </div>
        </Form.Item>
      </Form>

      {loading && <Spin className='mt-4' />}

      {result && <div className='mt-6 p-4 rounded shadow' dangerouslySetInnerHTML={{ __html: result }} />}
    </div>
  )
}

export default VideoScriptGenerator
