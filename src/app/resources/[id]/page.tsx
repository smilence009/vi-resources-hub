import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import DownloadButton from '@/components/resources/DownloadButton'
import FavoriteButton from '@/components/resources/FavoriteButton'

interface ResourceDetailPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: ResourceDetailPageProps) {
  const { id } = await params
  const resource = await prisma.resource.findUnique({
    where: { id }
  })

  if (!resource) {
    return { title: '资源不存在' }
  }

  return {
    title: `${resource.name} - VI资源库`,
    description: resource.description
  }
}

export default async function ResourceDetailPage({ params }: ResourceDetailPageProps) {
  const { id } = await params
  const resource = await prisma.resource.findUnique({
    where: { id },
    include: {
      category: true,
      tags: { include: { tag: true } },
      versionHistory: { orderBy: { createdAt: 'desc' } },
      _count: { select: { downloads: true, favorites: true } }
    }
  })

  if (!resource) {
    notFound()
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B'
    const k = 1024
    const sizes = ['B', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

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
        {/* 返回按钮 */}
        <Link
          href="/resources"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} className="mr-2" />
          返回资源列表
        </Link>

        {/* 主容器 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* 标题和分类 */}
          <div className="mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {resource.category.name}
                </span>
                <h1 className="text-4xl font-bold text-gray-900">{resource.name}</h1>
              </div>
              <div className="scale-150 origin-top-right">
                <FavoriteButton resourceId={resource.id} />
              </div>
            </div>
          </div>

          {/* 描述 */}
          {resource.description && (
            <div className="mb-8 pb-8 border-b">
              <p className="text-gray-600 text-lg leading-relaxed">{resource.description}</p>
            </div>
          )}

          {/* 文件信息 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 pb-8 border-b">
            <div>
              <p className="text-sm text-gray-500 mb-1">文件格式</p>
              <p className="text-lg font-semibold text-gray-900">{resource.fileFormat?.toUpperCase()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">文件大小</p>
              <p className="text-lg font-semibold text-gray-900">{formatFileSize(resource.fileSize)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">下载次数</p>
              <p className="text-lg font-semibold text-gray-900">{resource._count.downloads}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">收藏次数</p>
              <p className="text-lg font-semibold text-gray-900">{resource._count.favorites}</p>
            </div>
          </div>

          {/* 标签 */}
          {resource.tags.length > 0 && (
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">标签</h2>
              <div className="flex flex-wrap gap-2">
                {resource.tags.map((rt) => (
                  <span
                    key={rt.tagId}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {rt.tag.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 版本历史 */}
          {resource.versionHistory.length > 0 && (
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">版本历史</h2>
              <div className="space-y-4">
                {resource.versionHistory.map((version) => (
                  <div key={version.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">v{version.version}</h3>
                      <span className="text-sm text-gray-500">{formatDate(version.createdAt)}</span>
                    </div>
                    <p className="text-gray-600">{version.changes}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 下载按钮 */}
          <div className="pt-4">
            <DownloadButton resourceId={resource.id} fileName={resource.fileName} />
            <p className="text-xs text-gray-500 text-center mt-4">
              最后更新: {formatDate(resource.updatedAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
