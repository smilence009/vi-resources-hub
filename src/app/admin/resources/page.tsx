import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Plus, Edit, Trash2, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: '资源管理 - VI资源库',
  description: '管理VI资源',
}

async function getResources() {
  return await prisma.resource.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' }
  })
}

export default async function AdminResourcesPage() {
  const resources = await getResources()

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('zh-CN')
  }

  const formatSize = (bytes: number) => {
    const mb = (bytes / 1024 / 1024).toFixed(2)
    return `${mb} MB`
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* 返回链接 */}
        <Link
          href="/resources"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} className="mr-2" />
          返回资源库
        </Link>

        {/* 页面头部 */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">资源管理</h1>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus size={18} className="mr-2" />
            新增资源
          </Button>
        </div>

        {/* 资源表格 */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {resources.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              暂无资源
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">资源名称</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">分类</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">大小</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">可见性</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">创建时间</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {resources.map((resource) => (
                  <tr key={resource.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {resource.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {resource.category.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {formatSize(resource.fileSize)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        resource.visibility === 'PUBLIC'
                          ? 'bg-green-100 text-green-700'
                          : resource.visibility === 'INTERNAL'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {resource.visibility}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {formatDate(resource.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button className="text-blue-600 hover:text-blue-700">
                          <Edit size={18} />
                        </button>
                        <button className="text-red-600 hover:text-red-700">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">总资源数</p>
            <p className="text-3xl font-bold text-gray-900">{resources.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">公开资源</p>
            <p className="text-3xl font-bold text-gray-900">
              {resources.filter(r => r.visibility === 'PUBLIC').length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm mb-2">内部资源</p>
            <p className="text-3xl font-bold text-gray-900">
              {resources.filter(r => r.visibility === 'INTERNAL').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
