'use client'

import { Typography, Row, Col, Card, Button } from 'antd'
import { RocketOutlined, BulbOutlined, CalendarOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

export default function HomePage() {
  return (
    <div className='p-6 max-w-7xl mx-auto'>
      <Card className='bg-[#3D3B40] border-none shadow-md'>
        <Title className='text-white' level={2}>
          Selamat datang di <span className='text-yellow-500'>Rasanara</span>
        </Title>
        <Paragraph className='text-white' type='secondary'>
          Platform all-in-one berbasis AI yang menggabungkan antara Kreatif dan Artificial Intelligence untuk berbagai
          kebutuhan profesional dan industri. Optimalkan perencanaan, pembuatan, dan analisis informasi atau strategi
          dalam berbagai bidang. Semuanya dalam satu tempat yang cerdas dan terintegrasi.
        </Paragraph>
        <Button type='primary' size='large' href='/contentinsight'>
          Mulai Sekarang
        </Button>
      </Card>

      <div className='mt-10'>
        <Title className='text-white p-3' level={3}>
          Apa yang bisa kamu lakukan?
        </Title>
        <Row gutter={[16, 16]}>
          <Col xs={24} md={8}>
            <Card className='bg-[#347433] border-none'>
              <BulbOutlined style={{ fontSize: 32, color: '#ffffff' }} />
              <Title className='text-white mt-2' level={4}>
                Caption & Script Generator
              </Title>
              <Paragraph className='text-white'>
                Buat caption menarik dan skrip video viral hanya dengan beberapa input. AI bantu kamu tampil beda di
                feed!
              </Paragraph>
            </Card>
          </Col>

          <Col xs={24} md={8}>
            <Card className='bg-[#8E3E63] border-none'>
              <CalendarOutlined style={{ fontSize: 32, color: '#ffffff' }} />
              <Title className='text-white mt-2' level={4}>
                Content Planner
              </Title>
              <Paragraph className='text-white'>
                Rencanakan konten TikTok & Instagram kamu dengan kalender dan pengingat. Konsisten tanpa pusing!
              </Paragraph>
            </Card>
          </Col>

          <Col xs={24} md={8}>
            <Card className='bg-[#1A4870] border-none'>
              <RocketOutlined style={{ fontSize: 32, color: '#ffffff' }} />
              <Title className='text-white mt-2' level={4}>
                AI Insight & Influencer
              </Title>
              <Paragraph className='text-white'>
                Analisa performa konten kamu dan temukan influencer yang cocok dengan target audiens kamu.
              </Paragraph>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  )
}
