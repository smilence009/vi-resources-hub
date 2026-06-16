import { prisma } from '@/lib/prisma'
import { Button } from '@/components/ui/button'
import { Search } from 'lucide-react'
import DownloadButton from '@/components/resources/DownloadButton'
import FavoriteButton from '@/components/resources/FavoriteButton'
import Link from 'next/link'

export const metadata = {
  title: '资源库 - VI资源库',
  description: '浏览豪思生物品牌VI资源',
}

async function getCategories() {
  return await prisma.category.findMany({
    orderBy: { order: 'asc' }
  })
}

async function getResources(categoryId?: string) {
  const where = categoryId ? { categoryId } : {}
  return await prisma.resource.findMany({
    where,
    include: {
      category: true,
      tags: { include: { tag: true } }
    },
    orderBy: { createdAt: 'desc' },
    take: 12
  })
}

export default async function ResourcesPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string; search?: string }>
}) {
  const params = await searchParams
  const categories = await getCategories()
  const resources = await getResources(params.category)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            VI 资源库
          </h1>

          {/* 搜索栏 */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="搜索资源..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">搜索</Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 侧边栏 - 分类 */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">分类</h2>
              <nav className="space-y-2">
                <a
                  href="/resources"
                  className="block px-4 py-2 rounded hover:bg-blue-50 text-gray-700 font-medium"
                >
                  全部资源
                </a>
                {categories.map((cat) => (
                  <a
                    key={cat.id}
                    href={`/resources?category=${cat.id}`}
                    className={`block px-4 py-2 rounded hover:bg-blue-50 ${
                      params.category === cat.id
                        ? 'bg-blue-100 text-blue-600 font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {cat.icon} {cat.name}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* 主内容区 - 资源网格 */}
          <main className="lg:col-span-3">
            {resources.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">暂无资源</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resources.map((resource) => (
                  <Link
                    key={resource.id}
                    href={`/resources/${resource.id}`}
                    className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 block"
                  >
                    {/* 资源头部 */}
                    <div className="mb-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {resource.category.name}
                        </span>
                        <FavoriteButton resourceId={resource.id} />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {resource.name}
                      </h3>
                    </div>

                    {/* 描述 */}
                    {resource.description && (
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {resource.description}
                      </p>
                    )}

                    {/* 标签 */}
                    {resource.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {resource.tags.slice(0, 3).map((rt) => (
                          <span
                            key={rt.tagId}
                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                          >
                            {rt.tag.name}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* 底部信息 */}
                    <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                      <span>{resource.fileFormat?.toUpperCase()}</span>
                      <span>{(resource.fileSize / 1024 / 1024).toFixed(2)} MB</span>
                    </div>

                    {/* 下载按钮 */}
                    <DownloadButton resourceId={resource.id} fileName={resource.fileName} />
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
