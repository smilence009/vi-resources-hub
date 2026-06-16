import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // TODO: 从session获取真实用户ID
    const userId = 'cmqahexts0000w67430wt6em5'

    const downloads = await prisma.downloadLog.findMany({
      where: { userId },
      include: {
        resource: {
          include: { category: true }
        }
      },
      orderBy: { downloadedAt: 'desc' }
    })

    return NextResponse.json({ data: downloads })
  } catch (error) {
    console.error('Get downloads error:', error)
    return NextResponse.json(
      { message: '获取下载历史失败' },
      { status: 500 }
    )
  }
}
