'use client'

import { useState } from 'react'
import { Modal, Button, Upload, message, Space, Table } from 'antd'
import { UploadOutlined } from '@ant-design/icons'

export default function UploadCSV() {
  const [file, setFile] = useState(null)
  const [parsedData, setParsedData] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [aiResult, setAiResult] = useState('')
  const [columns, setColumns] = useState([])
  const [cachedAnalysis, setCachedAnalysis] = useState(null)

  const handleUpload = ({ file }) => {
    setFile(file)
  }

  const handleParse = async () => {
    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch('/api/parse-insight', {
      method: 'POST',
      body: formData
    })

    const result = await res.json()
    if (result?.data) {
      setParsedData(result.data)
      if (Array.isArray(result.data) && result.data.length > 0) {
        const dynamicColumns = Object.keys(result.data[0]).map(key => ({
          title: key.toUpperCase(),
          dataIndex: key,
          key
        }))
        setColumns(dynamicColumns)
      }
      message.success('File parsed successfully')
    } else {
      message.error('Failed to parse file')
    }
  }

  const handleAnalyze = async () => {
    if (cachedAnalysis) {
      setAiResult(cachedAnalysis)
      setModalOpen(true)
      return
    }
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: parsedData })
    })

    const result = await res.json()
    setAiResult(result.analysis)
    setCachedAnalysis(result.analysis)
    setModalOpen(true)
  }

  const handleReset = () => {
    setFile(null)
    setParsedData(null)
    setAiResult('')
    setCachedAnalysis(null)
    setColumns([])
  }

  return (
    <div className='space-y-4 mt-4'>
      <Upload
        beforeUpload={() => false}
        onChange={handleUpload}
        maxCount={1}
        listType='picture'
        className='text-white w-full h-50'
        accept='.csv'
      >
        <Space>
          <Button icon={<UploadOutlined />}>Upload Data CSV</Button>
          {file && (
            <Button variant='solid' color='danger' onClick={handleReset}>
              Reset
            </Button>
          )}
        </Space>
      </Upload>

      <Space>
        {file && (
          <Button type='primary' onClick={handleParse}>
            Submit
          </Button>
        )}

        {parsedData && (
          <Button type='dashed' onClick={handleAnalyze}>
            Anayze Data
          </Button>
        )}
      </Space>

      {parsedData?.length > 0 && (
        <div className='mt-6'>
          <h2>Preview Data</h2>
          <Table
            className='mt-2 bg-transparent'
            dataSource={parsedData}
            columns={columns}
            rowKey={(record, index) => index}
            pagination={{ pageSize: 10 }}
            bordered
            style={{ backgroundColor: 'transparent' }}
          />
        </div>
      )}

      <Modal width={1100} title='Hasil Analisa AI' open={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
        <div dangerouslySetInnerHTML={{ __html: aiResult }} />
      </Modal>
    </div>
  )
}
