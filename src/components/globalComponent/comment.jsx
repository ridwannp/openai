'use client'

import { useState } from 'react'
import { Input, Button, Card, Typography, Alert, message, Form, Space } from 'antd'
import PieChart from './chart/commentChart'

const { Title } = Typography

function extractVideoId(url) {
  try {
    const u = new URL(url)
    if (u.hostname === 'youtu.be') return u.pathname.slice(1)
    if (u.hostname.includes('youtube.com')) return u.searchParams.get('v')
    return null
  } catch {
    return null
  }
}

export default function YoutubeAnalysisPage() {
  const [form] = Form.useForm()
  const [videoUrl, setVideoUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleAnalyze = async () => {
    if (result) return message.info('Analisis sudah dilakukan. Silakan reset untuk analisa ulang.')

    const videoId = extractVideoId(videoUrl)
    if (!videoId) {
      message.warning('URL YouTube tidak valid')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/comment-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId })
      })
      const data = await res.json()
      if (res.ok) {
        setResult(data)
      } else {
        message.error(data.error || 'Gagal mengambil hasil')
      }
    } catch (e) {
      console.error(e)
      message.error('Gagal fetch komentar')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setVideoUrl('')
    setResult(null)
    form.resetFields()
  }

  return (
    <div className='container'>
      <Form form={form} layout='vertical' onFinish={handleAnalyze}>
        <Form.Item
          label={<span className='text-white'>URL Video YouTube</span>}
          name='videoUrl'
          rules={[{ required: true, message: 'Silakan masukkan URL video' }]}
        >
          <Input
            placeholder='contoh: https://www.youtube.com/watch?v=abc123'
            value={videoUrl}
            onChange={e => setVideoUrl(e.target.value)}
            className='bg-transparent text-white placeholder:text-white'
          />
        </Form.Item>
        <Space>
          <Button type='primary' onClick={handleAnalyze} loading={loading}>
            Generate Analyze
          </Button>
          <Button variant='solid' color='danger' onClick={handleReset}>
            Reset
          </Button>
        </Space>
      </Form>

      {result && (
        <div className='mt-8 space-y-6'>
          <h2 className='text-white text-xl font-semibold'>{result.videoTitle}</h2>

          <Alert message={result.summary} type='info' showIcon />

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {/* KIRI: Pie Chart */}
            <Card
              title={<span className='text-white'>Distribusi Sentimen</span>}
              className='w-full bg-transparent text-white'
            >
              <PieChart data={result.sentiment_distribution} />
            </Card>

            {/* KANAN: Topik + Komentar Menonjol */}
            <div className='space-y-4'>
              <Card
                title={<span className='text-white'>Topik Komentar</span>}
                className='w-full bg-transparent text-white'
              >
                <ul className='list-disc ml-5'>
                  {Array.isArray(result.topics) && result.topics.map(t => <li key={t}>{t}</li>)}
                </ul>
              </Card>

              <Card
                title={<span className='text-white'>Komentar Menonjol</span>}
                className='w-full bg-transparent text-white'
              >
                <p>
                  <strong>Positif:</strong>
                  <br />"{result.highlight_comments?.positif?.text}"<br />
                  <span className='text-sm text-yellow-500'>oleh {result.highlight_comments?.positif?.author}</span>
                </p>
                <p className='mt-4'>
                  <strong>Negatif:</strong>
                  <br />"{result.highlight_comments?.negatif?.text}"<br />
                  <span className='text-sm text-yellow-500'>oleh {result.highlight_comments?.negatif?.author}</span>
                </p>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
