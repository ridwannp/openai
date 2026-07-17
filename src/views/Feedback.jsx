'use client'

import { useState } from 'react'
import { Form, Input, Button, Rate, message } from 'antd'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/libs/firebase'

export default function FeedbackForm() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async values => {
    setLoading(true)
    try {
      await addDoc(collection(db, 'feedback'), {
        ...values,
        createdAt: serverTimestamp()
      })
      message.success('Feedback berhasil dikirim!')
      form.resetFields()
    } catch (err) {
      console.error(err)
      message.error('Gagal menyimpan feedback')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='container'>
      <Form form={form} layout='vertical' onFinish={handleSubmit} className='p-6'>
        <Form.Item name='name' label='Nama' rules={[{ required: true, message: 'Nama wajib diisi' }]}>
          <Input placeholder='Nama Anda' className='bg-transparent text-white placeholder:text-white' />
        </Form.Item>

        <Form.Item
          name='email'
          label='Email'
          rules={[
            { required: true, message: 'Email wajib diisi' },
            { type: 'email', message: 'Format email tidak valid' }
          ]}
        >
          <Input placeholder='alamat@email.com' className='bg-transparent text-white placeholder:text-white' />
        </Form.Item>

        <Form.Item
          name='feedback'
          label='Pesan / Kritik & Saran'
          rules={[{ required: true, message: 'Masukan tidak boleh kosong' }]}
        >
          <Input.TextArea
            className='bg-transparent text-white placeholder:text-white'
            rows={4}
            placeholder='Tulis pendapat Anda...'
          />
        </Form.Item>

        <Form.Item
          name='rating'
          label='Penilaian Aplikasi'
          rules={[{ required: true, message: 'Beri penilaian dari 1–5 bintang' }]}
        >
          <Rate className='custom-rate' />
        </Form.Item>

        <Button type='primary' htmlType='submit' loading={loading}>
          Kirim Feedback
        </Button>
      </Form>
    </div>
  )
}
