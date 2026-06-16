import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Heart, ArrowLeft } from 'lucide-react'
import FavoriteButton from '@/components/resources/FavoriteButton'

export const metadata = {
  title: '我的收藏 - VI资源库',
  description: '我收藏的VI资源',
}

async function getFavorites() {
  // TODO: 从session获取真实用户ID
  const userId = 'cmqahexts0000w67430wt6em5'

  return await prisma.userFavorite.findMany({
    where: { userId },
    include: {
      resource: {
        include: { category: true }
      }
    },
    orderBy: { id: 'desc' }
  })
}

export default async function FavoritesPage() {
  const favorites = await getFavorites()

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

        <h1 className="text-3xl font-bold text-gray-900 mb-8">我的收藏</h1>

        {favorites.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Heart size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 text-lg">暂无收藏资源</p>
            <Link
              href="/resources"
              className="inline-block mt-6 text-blue-600 hover:text-blue-700 font-medium"
            >
              浏览资源
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {favorites.map((fav) => (
              <div
                key={fav.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                    {fav.resource.category.name}
                  </span>
                  <FavoriteButton resourceId={fav.resource.id} initialFavorited={true} />
                </div>

                <Link
                  href={`/resources/${fav.resource.id}`}
                  className="block hover:text-blue-600"
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {fav.resource.name}
                  </h3>
                </Link>

                {fav.resource.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {fav.resource.description}
                  </p>
                )}

                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="text-xs text-gray-500">
                    {fav.resource.fileFormat?.toUpperCase()}
                  </span>
                  <Link
                    href={`/resources/${fav.resource.id}`}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    查看详情
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
