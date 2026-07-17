'use client'

import { useState } from 'react'
import { Input, Button, Modal, Form, message, Card } from 'antd'

export default function GenerateCaption() {
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!prompt.trim()) return message.warning('Isi prompt terlebih dahulu')
    setLoading(true)

    try {
      const res = await fetch('/api/caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })

      const data = await res.json()
      setResult(data?.content)
    } catch (err) {
      message.error('Gagal generate caption')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='space-y-4 mt-6'>
      <Form layout='vertical'>
        <Form.Item label='Masukkan Ide/Konten/Pesan Utama'>
          <Input.TextArea
            rows={4}
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder='Contoh: Tips skincare alami untuk kulit sensitif...'
            className='bg-transparent text-white placeholder:text-white'
          />
        </Form.Item>
        <Button type='primary' onClick={handleSubmit} loading={loading}>
          Generate
        </Button>
      </Form>

      {result && (
        <div className='mt-6 p-4 bg-gray-100 rounded'>
          <Card>
            <div dangerouslySetInnerHTML={{ __html: result }} />
          </Card>
        </div>
      )}
    </div>
  )
}
