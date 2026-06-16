import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Download, ArrowLeft } from 'lucide-react'

export const metadata = {
  title: '下载历史 - VI资源库',
  description: '我的资源下载历史',
}

async function getDownloadHistory() {
  // TODO: 从session获取真实用户ID
  const userId = 'cmqahexts0000w67430wt6em5'

  return await prisma.downloadLog.findMany({
    where: { userId },
    include: {
      resource: {
        include: { category: true }
      }
    },
    orderBy: { downloadedAt: 'desc' }
  })
}

export default async function DownloadsPage() {
  const downloads = await getDownloadHistory()

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* 返回链接 */}
        <Link
          href="/resources"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} className="mr-2" />
          返回资源库
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">下载历史</h1>

        {downloads.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Download size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 text-lg">暂无下载记录</p>
            <Link
              href="/resources"
              className="inline-block mt-6 text-blue-600 hover:text-blue-700 font-medium"
            >
              浏览资源
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">资源名称</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">分类</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">下载时间</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {downloads.map((download) => (
                  <tr key={download.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <Link
                        href={`/resources/${download.resource.id}`}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {download.resource.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{download.resource.category.name}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {formatDate(download.downloadedAt)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <a
                        href={download.resource.fileUrl}
                        download
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        重新下载
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
