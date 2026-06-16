'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* 品牌 */}
        <Link href="/resources" className="font-bold text-lg text-gray-900">
          豪思生物 VI 资源库
        </Link>

        {/* 导航链接 */}
        <div className="flex gap-6 items-center">
          <Link
            href="/resources"
            className={`${
              isActive('/resources')
                ? 'text-blue-600 font-medium'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            资源库
          </Link>

          <Link
            href="/user/favorites"
            className={`${
              isActive('/user/favorites')
                ? 'text-blue-600 font-medium'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            我的收藏
          </Link>

          <Link
            href="/user/downloads"
            className={`${
              isActive('/user/downloads')
                ? 'text-blue-600 font-medium'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            下载历史
          </Link>

          <div className="border-l pl-6">
            <Button variant="outline" size="sm" asChild>
              <Link href="/api/auth/logout">登出</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
