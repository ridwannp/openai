'use client'
import { Card, Button, Typography, Row, Col, Tag } from 'antd'
const { Title, Paragraph } = Typography

const plans = [
  {
    title: 'Trial 7 Hari',
    price: 'Free',
    tag: 'Gratis 7 Hari',
    features: [
      'Akses fitur dasar AI',
      'Analisis konten terbatas',
      'Caption & Script generator',
      'Influencer Recommendation',
      'Trend Finder',
      'Content planner'
    ],
    buttonText: 'Mulai Sekarang',
    buttonType: 'primary',
    disabled: true
  },
  {
    title: 'Creator Pro',
    price: 'Rp 149.000 / bulan',
    tag: 'Paling Populer',
    features: [
      'Akses penuh semua fitur',
      'Priority Support',
      'Deep Content Analysis',
      'Export & visualisasi insight',
      'Early Access untuk Fitur Eksperimental',
      'Dapatkan 2 fitur kustom pertama secara gratis saat upgrade ke Creator Pro'
    ],
    buttonText: 'Upgrade Sekarang',
    buttonType: 'primary',
    disabled: false
  }
]

export default function PricingCards() {
  return (
    <div className='container'>
      <Title level={2} className='text-white mb-4'>
        Paket Berlangganan
      </Title>
      <Row gutter={24} justify='center'>
        {plans.map((plan, idx) => (
          <Col xs={24} md={12} key={idx}>
            <Card
              title={<span className='text-xl font-bold'>{plan.title}</span>}
              bordered={true}
              extra={plan.tag && <Tag color='green'>{plan.tag}</Tag>}
              className='rounded-2xl shadow-md'
            >
              <Title level={3} className='!mb-2'>
                {plan.price}
              </Title>
              <ul className='mb-4 list-disc list-inside text-gray-700'>
                {plan.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
              <Button type={plan.buttonType} block disabled={plan.disabled}>
                {plan.buttonText}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
