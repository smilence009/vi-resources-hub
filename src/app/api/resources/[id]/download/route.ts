import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const resource = await prisma.resource.findUnique({
      where: { id },
      include: { category: true }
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

    await prisma.downloadLog.create({
      data: {
        resourceId: id,
        userId: 'cmqahexts0000w67430wt6em5',
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown'
      }
    })

    return NextResponse.json({
      success: true,
      resource: {
        id: resource.id,
        name: resource.name,
        fileName: resource.fileName,
        fileSize: resource.fileSize,
        fileUrl: resource.fileUrl,
        category: resource.category.name
      },
      downloadUrl: resource.fileUrl,
      message: '下载已记录'
    })
  } catch (error) {
    console.error('Download error:', error)
    return NextResponse.json(
      { message: '下载失败', error: String(error) },
      { status: 500 }
    )
  }
}
