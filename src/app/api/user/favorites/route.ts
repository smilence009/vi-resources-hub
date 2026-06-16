import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // TODO: 从session获取真实用户ID
    const userId = 'cmqahexts0000w67430wt6em5'

    const favorites = await prisma.userFavorite.findMany({
      where: { userId },
      include: {
        resource: {
          include: { category: true }
        }
      },
      orderBy: { id: 'desc' }
    })

    return NextResponse.json({ data: favorites })
  } catch (error) {
    console.error('Get favorites error:', error)
    return NextResponse.json(
      { message: '获取收藏列表失败' },
      { status: 500 }
    )
  }
}
