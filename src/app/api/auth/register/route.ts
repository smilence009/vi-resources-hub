import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { email, name, password, role } = await request.json()

    // 验证输入
    if (!email || !name || !password) {
      return NextResponse.json(
        { message: '邮箱、姓名和密码不能为空' },
        { status: 400 }
      )
    }

    // 检查邮箱是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { message: '该邮箱已被注册' },
        { status: 409 }
      )
    }

    // 创建新用户
    const user = await prisma.user.create({
      data: {
        email,
        name,
        password, // TODO: 在生产环境使用 bcrypt 加密
        role: role || 'EMPLOYEE',
        status: 'ACTIVE'
      }
    })

    return NextResponse.json({
      message: '注册成功，请登录',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    })
  } catch (error) {
    console.error('Register error:', error)
    return NextResponse.json(
      { message: '注册失败，请稍后重试' },
      { status: 500 }
    )
  }
}
