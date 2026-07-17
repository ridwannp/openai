'use client'

import React, { useMemo } from 'react'
import { Form, Input, Button, Card, Row, Col, Divider, Typography, Space } from 'antd'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { DeleteOutlined } from '@ant-design/icons'
import html2pdf from 'html2pdf.js'

const { Title, Text, Paragraph } = Typography

export default function CVBuilder() {
  const [form] = Form.useForm()

  // Seed data agar preview langsung mirip contoh
  const initialValues = useMemo(
    () => ({
      header: {
        name: 'ADITYA NANDA KRISNA',
        phone: '0877xxxxxx',
        email: 'adityxxxxxx@gmail.com',
        website: 'https://www.linkedin.com/in/adityanandak/'
      },
      experiences: [
        {
          company: 'Carya Indonesia (Self-Employment)',
          location: 'Bekasi, Indonesia',
          title: 'Founder and Copywriter',
          start: 'Jan 2021',
          end: 'Present',
          bullets: [
            'Built a business strategy and found the clients to work with',
            "Created content and increased around 400 followers for client's social media organically"
          ]
        },
        {
          company: 'PT Fortius Distributions Indonesia',
          location: 'Jakarta, Indonesia',
          title: 'Business Development Intern',
          start: 'Sep 2020',
          end: 'Dec 2020',
          bullets: [
            "Created campaigns for company's social media and increased about 1000 followers for 3 months on each of company's social media",
            'Managed collaborations and partnerships with brand and made big collaboration with 7 local brands in 1 time'
          ]
        },
        {
          company: 'PT Mahokta Sentosa Utama',
          location: 'Cikarang, Indonesia',
          title: 'Marketing Executive',
          start: 'Aug 2017',
          end: 'Jul 2018',
          bullets: [
            'Sold about 12 apartments during working period',
            'Assisted Sales Supervisor to design sales strategy for the team to achieve sales target'
          ]
        },
        {
          company: 'PT Sunrise Inti Propertiindo',
          location: 'Bekasi, Indonesia',
          title: 'Property Consultant',
          start: 'Sep 2016',
          end: 'Jul 2017',
          bullets: [
            'Sold about 4 houses and provided home purchase consulting services',
            'Assisted consumer in the property purchase process, from submitting data to the bank to entering into a contract with a notary'
          ]
        }
      ],
      education: [
        {
          school: 'Trisakti School of Management (STIE Trisakti)',
          location: 'Jakarta, Indonesia',
          degree: 'Bachelor Degree in Management, 3.81/4.00',
          start: 'Aug 2018',
          end: 'Aug 2022',
          bullets: [
            'Actively volunteered as a sponsorship, business fund, and successfully ran several events as Vice President and Project Officer'
          ]
        },
        {
          school: 'Badan Nasional Sertifikasi Profesi',
          location: 'Indonesia',
          degree: 'Certificate in Certified Risk Associate (RSA)',
          start: 'Oct 2020',
          end: 'Oct 2022',
          bullets: []
        }
      ],
      cocurricular: [
        {
          org: 'Galeri Investasi Trisakti School of Management',
          location: 'Bekasi, Indonesia',
          role: 'Vice Chairman',
          start: 'Aug 2019',
          end: 'Aug 2020',
          bullets: [
            'Led 40+ members in Jakarta and Bekasi Campus and designing work programs and strategy related to stock education',
            'Successfully created a technical and fundamental stock training program to prepare the capital market competition team'
          ]
        },
        {
          org: 'TED x Trisakti School of Management',
          location: 'Jakarta, Indonesia',
          role: 'Staff of Curation Division',
          start: 'Mar 2020',
          end: 'Aug 2020',
          bullets: [
            'Approached Inspirational person to be a speaker at TED X event organized by Trisakti School of Management'
          ]
        },
        {
          org: 'Kakak Asuh Bekasi',
          location: 'Bekasi, Indonesia',
          role: 'Head of Entrepreneurship Division',
          start: 'Oct 2018',
          end: 'Aug 2019',
          bullets: [
            'Created and ran business and sales programs to support the finances of Kakak Asuh Bekasi',
            'Proposed sponsorship cooperation with companies or external donors'
          ]
        }
      ],
      extras: {
        achievements:
          '1st Place in Stock Market Research Comp. STIM YKPN (2020), 1 st Place in Stock Analysis Comp. STIE YKPN (2019), Beasiswa Prestasi awardee (2018-present)',
        skills:
          'Content Creating, Copywriting, Analytics, Graphic Design (Photoshop, Canva, Figma), Leadership, Public Speaking, Customer Service/Community Engagement',
        interests: 'Social Media Marketing, Business Development, Copywriting, SEO, Graphic Design'
      }
    }),
    []
  )

  const values = Form.useWatch([], form) || initialValues

  const handlePrint = () => {
    const element = document.getElementById('cv-preview')
    if (!element) return

    const opt = {
      margin: 10,
      filename: `CV-${values?.header?.name || initialValues.header.name}.pdf`,
      image: { type: 'png', quality: 1 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        letterRendering: true
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    }

    html2pdf().set(opt).from(element).save()
  }

  return (
    <div className='max-w-[1200px] mx-auto p-4'>
      <Row gutter={[16, 16]}>
        {/* ===== Left: Form ===== */}
        <Col xs={24} lg={10}>
          <Card title={<span className='text-white'>CV Builder</span>} className='shadow-md bg-transparent text-white'>
            <Form form={form} layout='vertical' initialValues={initialValues}>
              <Title level={5} className='text-white'>
                Informasi Diri
              </Title>
              <Form.Item name={['header', 'name']} label='Nama Lengkap'>
                <Input className='bg-transparent text-white placeholder:text-white' placeholder='Nama lengkap' />
              </Form.Item>
              <Row gutter={8}>
                <Col span={12}>
                  <Form.Item name={['header', 'phone']} label='No. Telepon'>
                    <Input className='bg-transparent text-white placeholder:text-white' placeholder='08xxxxxxxx' />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name={['header', 'email']} label='Email'>
                    <Input
                      className='bg-transparent text-white placeholder:text-white'
                      placeholder='email@domain.com'
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Form.Item name={['header', 'website']} label='Website / LinkedIn'>
                <Input
                  className='bg-transparent text-white placeholder:text-white'
                  placeholder='https://linkedin.com/in/username'
                />
              </Form.Item>

              <Divider />
              <Title className='text-white' level={5}>
                PENGALAMAN KERJA
              </Title>
              <Form.List name='experiences'>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name }) => (
                      <Card key={key} size='small' className='mb-3 bg-transparent text-white'>
                        <Row gutter={8}>
                          <Col span={24}>
                            <Form.Item name={[name, 'company']} label='Nama Perusahaan'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                          <Col span={14}>
                            <Form.Item name={[name, 'title']} label='Jabatan'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                          <Col span={10}>
                            <Form.Item name={[name, 'location']} label='Lokasi'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item name={[name, 'start']} label='Tanggal Mulai Kerja'>
                              <Input
                                className='bg-transparent text-white placeholder:text-white'
                                placeholder='Jan 2021'
                              />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item name={[name, 'end']} label='Tanggal Berhenti Kerja'>
                              <Input
                                className='bg-transparent text-white placeholder:text-white'
                                placeholder='Present'
                              />
                            </Form.Item>
                          </Col>
                        </Row>
                        <Form.List name={[name, 'bullets']}>
                          {(bulletFields, { add: addBullet, remove: removeBullet }) => (
                            <>
                              {bulletFields.map(({ key: bKey, name: bName }) => (
                                <Space.Compact block key={bKey} align='baseline' className='flex mb-2'>
                                  <Form.Item
                                    className='flex-1'
                                    name={bName}
                                    label={bName === 0 ? 'Tugas & Tanggung Jawab' : ' '}
                                  >
                                    <Input.TextArea
                                      rows={3}
                                      className='bg-transparent text-white placeholder:text-white w-[100%]'
                                      placeholder='Describe impact/results'
                                    />
                                  </Form.Item>
                                  <Button
                                    danger
                                    type='primary'
                                    className='m-auto'
                                    onClick={() => removeBullet(bName)}
                                    size='small'
                                    icon={<DeleteOutlined />}
                                  />
                                </Space.Compact>
                              ))}
                              <Button type='primary' className='bg-[#5D688A]' onClick={() => addBullet()} size='small'>
                                + Add bullet
                              </Button>
                            </>
                          )}
                        </Form.List>
                        <div className='mt-2 text-right'>
                          <Button
                            className='p-2'
                            type='primary'
                            danger
                            size='small'
                            onClick={() => remove(name)}
                            icon={<DeleteOutlined />}
                          >
                            Remove experience
                          </Button>
                        </div>
                      </Card>
                    ))}
                    <Button type='primary' block onClick={() => add()}>
                      + Add experience
                    </Button>
                  </>
                )}
              </Form.List>

              <Divider />
              <Title className='text-white' level={5}>
                PENDIDIKAN
              </Title>
              <Form.List name='education'>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name }) => (
                      <Card key={key} size='small' className='mb-3 bg-transparent text-white'>
                        <Form.Item name={[name, 'school']} label='Nama Sekolah / Institusi'>
                          <Input className='bg-transparent text-white placeholder:text-white' />
                        </Form.Item>
                        <Row gutter={8}>
                          <Col span={14}>
                            <Form.Item name={[name, 'degree']} label='Program'>
                              <Input.TextArea rows={3} className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                          <Col span={10}>
                            <Form.Item name={[name, 'location']} label='Lokasi'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                        </Row>
                        <Row gutter={8}>
                          <Col span={12}>
                            <Form.Item name={[name, 'start']} label='Mulai Pendidikan'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item name={[name, 'end']} label='Selesai'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                        </Row>
                        <Form.List name={[name, 'bullets']}>
                          {(bulletFields, { add: addBullet, remove: removeBullet }) => (
                            <>
                              {bulletFields.map(({ key: bKey, name: bName }) => (
                                <Space.Compact key={bKey} align='baseline' className='flex mb-2'>
                                  <Form.Item
                                    className='flex-1'
                                    name={bName}
                                    label={bName === 0 ? 'Kegiatan Kemahasiswaan' : ' '}
                                  >
                                    <Input.TextArea
                                      rows={3}
                                      className='bg-transparent text-white placeholder:text-white'
                                    />
                                  </Form.Item>
                                  <Button
                                    danger
                                    type='primary'
                                    className='m-auto'
                                    onClick={() => removeBullet(bName)}
                                    size='small'
                                    icon={<DeleteOutlined />}
                                  />
                                </Space.Compact>
                              ))}
                              <Button type='primary' className='bg-[#5D688A]' onClick={() => addBullet()} size='small'>
                                + Add bullet
                              </Button>
                            </>
                          )}
                        </Form.List>
                        <div className='mt-2 text-right'>
                          <Button
                            className='p-2'
                            type='primary'
                            danger
                            size='small'
                            onClick={() => remove(name)}
                            icon={<DeleteOutlined />}
                          >
                            Remove education
                          </Button>
                        </div>
                      </Card>
                    ))}
                    <Button type='primary' block onClick={() => add()}>
                      + Add education
                    </Button>
                  </>
                )}
              </Form.List>

              <Divider />
              <Title className='text-white' level={5}>
                PENGALAMAN ORGANISASI
              </Title>
              <Form.List name='cocurricular'>
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name }) => (
                      <Card key={key} size='small' className='mb-3 bg-transparent text-white'>
                        <Form.Item name={[name, 'org']} label='Nama Organisasi'>
                          <Input className='bg-transparent text-white placeholder:text-white' />
                        </Form.Item>
                        <Row gutter={8}>
                          <Col span={12}>
                            <Form.Item name={[name, 'role']} label='Jabatan'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item name={[name, 'location']} label='Lokasi'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                        </Row>
                        <Row gutter={8}>
                          <Col span={12}>
                            <Form.Item name={[name, 'start']} label='Mulai'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item name={[name, 'end']} label='Selesai'>
                              <Input className='bg-transparent text-white placeholder:text-white' />
                            </Form.Item>
                          </Col>
                        </Row>
                        <Form.List name={[name, 'bullets']}>
                          {(bulletFields, { add: addBullet, remove: removeBullet }) => (
                            <>
                              {bulletFields.map(({ key: bKey, name: bName }) => (
                                <Space.Compact key={bKey} align='baseline' className='flex mb-2'>
                                  <Form.Item
                                    className='flex-1'
                                    name={bName}
                                    label={bName === 0 ? 'Tanggung Jawab' : ' '}
                                  >
                                    <Input.TextArea
                                      rows={4}
                                      className='bg-transparent text-white placeholder:text-white w-[100%]'
                                    />
                                  </Form.Item>
                                  <Button
                                    danger
                                    type='primary'
                                    className='m-auto'
                                    onClick={() => removeBullet(bName)}
                                    size='small'
                                    icon={<DeleteOutlined />}
                                  />
                                </Space.Compact>
                              ))}
                              <Button type='primary' className='bg-[#5D688A]' onClick={() => addBullet()} size='small'>
                                + Add bullet
                              </Button>
                            </>
                          )}
                        </Form.List>
                        <div className='mt-2 text-right'>
                          <Button
                            className='p-2'
                            type='primary'
                            danger
                            size='small'
                            onClick={() => remove(name)}
                            icon={<DeleteOutlined />}
                          >
                            Remove Activity
                          </Button>
                        </div>
                      </Card>
                    ))}
                    <Button type='primary' block onClick={() => add()}>
                      + Add activity
                    </Button>
                  </>
                )}
              </Form.List>

              <Divider />
              <Title className='text-white' level={5}>
                PRESTASI, KEAHLIAN, & PENGALAMAN LAINNYA
              </Title>
              <Form.Item name={['extras', 'achievements']} label='Prestasi'>
                <Input.TextArea
                  className='bg-transparent text-white placeholder:text-white'
                  rows={3}
                  placeholder='Pisahkan dengan koma atau titik-koma'
                />
              </Form.Item>
              <Form.Item name={['extras', 'skills']} label='Keahlian'>
                <Input.TextArea className='bg-transparent text-white placeholder:text-white' rows={3} />
              </Form.Item>
              <Form.Item name={['extras', 'interests']} label='Bidang yang diminati'>
                <Input.TextArea className='bg-transparent text-white placeholder:text-white' rows={2} />
              </Form.Item>

              <Space className='mt-2'>
                <Button onClick={() => form.resetFields()}>Reset</Button>
                <Button type='primary' onClick={handlePrint}>
                  Print / Save as PDF
                </Button>
              </Space>
            </Form>
          </Card>
        </Col>

        {/* ===== Right: Preview ===== */}
        <Col xs={24} lg={14}>
          <Card className='shadow-md'>
            <div id='cv-preview' className='px-6 py-4 text-black'>
              {/* Header */}
              <div className='text-center'>
                <Title level={3} className='!mb-0 !font-semibold tracking-wide'>
                  {values?.header?.name || initialValues.header.name}
                </Title>
                <Text>
                  {values?.header?.phone || initialValues.header.phone} |{' '}
                  {values?.header?.email || initialValues.header.email} |{' '}
                  {values?.header?.website || initialValues.header.website}
                </Text>
              </div>

              <Section title={<span className='text-[18px] uppercase'>Pengalaman Kerja</span>}>
                {(values?.experiences || initialValues.experiences).map((exp, idx) => (
                  <Entry
                    key={idx}
                    left={
                      <>
                        <strong>{exp?.company}</strong> – {exp?.location}
                        <div className='italic text-black'>{exp?.title}</div>
                      </>
                    }
                    right={`${exp?.start} - ${exp?.end}`}
                    bullets={exp?.bullets}
                  />
                ))}
              </Section>

              <Section title={<span className='text-[18px] uppercase'>Riwayat Pendidikan</span>}>
                {(values?.education || initialValues.education).map((ed, idx) => (
                  <Entry
                    key={idx}
                    left={
                      <>
                        <strong>{ed?.school}</strong> – {ed?.location}
                        <div className='italic text-black'>{ed?.degree}</div>
                      </>
                    }
                    right={`${ed?.start} - ${ed?.end}`}
                    bullets={ed?.bullets}
                  />
                ))}
              </Section>

              <Section title={<span className='text-[18px] uppercase'>Pengalaman Organisasi</span>}>
                {(values?.cocurricular || initialValues.cocurricular).map((cc, idx) => (
                  <Entry
                    key={idx}
                    left={
                      <>
                        <strong>{cc?.org}</strong> – {cc?.location}
                        <div className='italic text-black'>{cc?.role}</div>
                      </>
                    }
                    right={`${cc?.start} - ${cc?.end}`}
                    bullets={cc?.bullets}
                  />
                ))}
              </Section>

              <Section title={<span className='text-[18px] uppercase'>Prestasi, Keahlian, & Bidang diminati</span>}>
                <ul className='list-disc pl-6'>
                  {values?.extras?.achievements && (
                    <li>
                      <strong>Achievements:</strong> {values.extras.achievements}
                    </li>
                  )}
                  {values?.extras?.skills && (
                    <li className='mt-4'>
                      <strong>Skills:</strong> {values.extras.skills}
                    </li>
                  )}
                  {values?.extras?.interests && (
                    <li className='mt-4'>
                      <strong>Interest:</strong> {values.extras.interests}
                    </li>
                  )}
                </ul>
              </Section>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          * {
            color: #000 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .ant-layout,
          .ant-card {
            box-shadow: none !important;
          }
          .ant-card,
          .ant-card-body {
            border: none !important;
          }
          /* Sembunyikan form saat print */
          .ant-col-10 {
            display: none !important;
          }
          .ant-col-14 {
            width: 100% !important;
          }
          #cv-preview,
          #cv-preview * {
            color: #000 !important;
          }
        }
      `}</style>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className='mt-6'>
      <Divider orientation='left' className='!mb-3'>
        <span className='font-semibold tracking-wide'>{title}</span>
      </Divider>
      <div className='space-y-4'>{children}</div>
    </div>
  )
}

function Entry({ left, right, bullets = [] }) {
  return (
    <div>
      <div className='flex justify-between'>
        <div>{left}</div>
        <div className='text-black'>{right}</div>
      </div>
      {bullets?.length > 0 && (
        <ul className='list-disc pl-6 mt-1'>
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
