import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const resource = await prisma.resource.findUnique({
      where: { id },
      include: {
        category: true,
        tags: { include: { tag: true } },
        versionHistory: { orderBy: { createdAt: 'desc' } }
      }
    })

    if (!resource) {
      return NextResponse.json(
        { message: '资源不存在' },
        { status: 404 }
      )
    }

    if (resource.visibility === 'RESTRICTED') {
      return NextResponse.json(
        { message: '无权限访问此资源' },
        { status: 403 }
      )
    }

    return NextResponse.json({ data: resource })
  } catch (error) {
    console.error('Get resource error:', error)
    return NextResponse.json(
      { message: '获取资源失败', error: String(error) },
      { status: 500 }
    )
  }
}
