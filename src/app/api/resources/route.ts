import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const categoryId = searchParams.get('categoryId')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = 12

    // 构建查询条件
    const where: any = {
      visibility: { in: ['PUBLIC', 'INTERNAL'] }
    }

    if (categoryId) {
      where.categoryId = categoryId
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ]
    }

    // 获取资源列表
    const resources = await prisma.resource.findMany({
      where,
      include: {
        category: true,
        tags: { include: { tag: true } },
        versionHistory: { orderBy: { createdAt: 'desc' }, take: 1 }
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit
    })

    // 获取总数
    const total = await prisma.resource.count({ where })

    return NextResponse.json({
      data: resources,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Get resources error:', error)
    return NextResponse.json(
      { message: '获取资源失败' },
      { status: 500 }
    )
  }
}
