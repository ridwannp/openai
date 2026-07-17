'use client'

import { useState } from 'react'
import { Button, Form, Input, Select, message, Modal, Space } from 'antd'

const { Option } = Select

export default function AiContentPlanner() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [htmlResult, setHtmlResult] = useState('')
  const [lastInput, setLastInput] = useState(null) // untuk caching input terakhir
  const [cachedResult, setCachedResult] = useState('') // hasil dari input terakhir

  const handleGenerate = async () => {
    try {
      const values = await form.validateFields()

      const isSameInput = lastInput && JSON.stringify(values) === JSON.stringify(lastInput)

      if (isSameInput && cachedResult) {
        setHtmlResult(cachedResult)
        setModalOpen(true)
        return
      }

      setLoading(true)

      const res = await fetch('/api/content-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      })

      const result = await res.json()
      if (result.html) {
        setHtmlResult(result.html)
        setCachedResult(result.html)
        setLastInput(values)
        setModalOpen(true)
      } else {
        message.error('Gagal mendapatkan hasil dari AI')
      }
    } catch (err) {
      message.error('Form belum lengkap')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    form.resetFields()
    setHtmlResult('')
    setCachedResult('')
    setLastInput(null)
    setModalOpen(false)
  }

  return (
    <div className='space-y-6 p-4'>
      <Form layout='vertical' form={form}>
        <Form.Item
          name='niche'
          label='Niche (Contoh: skincare, parenting)'
          rules={[{ required: true, message: 'Niche wajib diisi' }]}
        >
          <Input className='bg-transparent text-white placeholder:text-white' />
        </Form.Item>

        <Form.Item name='frequency' label='Frekuensi (posting/minggu)' rules={[{ required: true }]}>
          <Select placeholder='Pilih frekuensi' className='custom-select-transparent'>
            <Option value='3'>3x / minggu</Option>
            <Option value='5'>5x / minggu</Option>
            <Option value='7'>7x / minggu</Option>
          </Select>
        </Form.Item>

        <Form.Item name='platform' label='Platform' rules={[{ required: true }]}>
          <Select placeholder='Pilih platform' className='custom-select-transparent'>
            <Option value='TikTok'>TikTok</Option>
            <Option value='Instagram'>Instagram</Option>
            <Option value='LinkedIn'>LinkedIn</Option>
          </Select>
        </Form.Item>

        <Space>
          <Button type='primary' onClick={handleGenerate} loading={loading}>
            Generate 30 Hari Konten
          </Button>
          <Button variant='solid' color='danger' onClick={handleReset}>
            Reset
          </Button>
        </Space>
      </Form>

      <Modal
        className='left-[8%]'
        open={modalOpen}
        title='Rencana Konten 30 Hari'
        onCancel={() => setModalOpen(false)}
        footer={null}
        width={1300}
      >
        <div dangerouslySetInnerHTML={{ __html: htmlResult }} />
      </Modal>
    </div>
  )
}
