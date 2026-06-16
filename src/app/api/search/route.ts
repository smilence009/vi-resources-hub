import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q')

    if (!query || query.trim().length < 2) {
      return NextResponse.json(
        { message: '搜索关键词至少2个字符' },
        { status: 400 }
      )
    }

    const resources = await prisma.resource.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } }
        ],
        visibility: { in: ['PUBLIC', 'INTERNAL'] }
      },
      include: {
        category: true,
        tags: { include: { tag: true } }
      },
      take: 20
    })

    return NextResponse.json({
      data: resources,
      count: resources.length
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { message: '搜索失败' },
      { status: 500 }
    )
  }
}
