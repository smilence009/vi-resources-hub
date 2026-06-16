import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: resourceId } = await params
    const { action } = await request.json()

    // 获取用户ID（简化版本，后续添加认证）
    const userId = 'user-1' // 待实现：从session获取真实用户ID

    // 检查资源是否存在
    const resource = await prisma.resource.findUnique({
      where: { id: resourceId }
    })

    if (!resource) {
      return NextResponse.json(
        { message: '资源不存在' },
        { status: 404 }
      )
    }

    if (action === 'add') {
      // 添加收藏
      await prisma.userFavorite.create({
        data: {
          userId,
          resourceId
        }
      }).catch(() => {
        // 忽略重复收藏的错误
      })

      return NextResponse.json({
        success: true,
        message: '已收藏'
      })
    } else if (action === 'remove') {
      // 移除收藏
      await prisma.userFavorite.deleteMany({
        where: {
          userId,
          resourceId
        }
      })

      return NextResponse.json({
        success: true,
        message: '已取消收藏'
      })
    }

    return NextResponse.json(
      { message: '参数错误' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Favorite error:', error)
    return NextResponse.json(
      { message: '操作失败' },
      { status: 500 }
    )
  }
}
