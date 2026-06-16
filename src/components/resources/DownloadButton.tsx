'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

interface DownloadButtonProps {
  resourceId: string
  fileName: string
}

export default function DownloadButton({ resourceId, fileName }: DownloadButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleDownload() {
    try {
      setIsLoading(true)
      setError('')

      // 调用下载API
      const response = await fetch(`/api/resources/${resourceId}/download`)

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || '下载失败')
      }

      const data = await response.json()

      // 创建下载链接
      const downloadUrl = data.downloadUrl
      const a = document.createElement('a')
      a.href = downloadUrl
      a.download = fileName || 'download'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)

      console.log('✅ 下载已记录:', data.resource.name)
    } catch (err) {
      const message = err instanceof Error ? err.message : '下载失败'
      setError(message)
      console.error('❌ 下载错误:', message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Button
        onClick={handleDownload}
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Download size={16} className="mr-2" />
        {isLoading ? '下载中...' : '下载'}
      </Button>
      {error && (
        <div className="text-red-600 text-xs mt-2 text-center">
          {error}
        </div>
      )}
    </>
  )
}
