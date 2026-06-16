import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // 验证输入
    if (!email || !password) {
      return NextResponse.json(
        { message: '邮箱和密码不能为空' },
        { status: 400 }
      )
    }

    // 查找用户
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return NextResponse.json(
        { message: '邮箱或密码错误' },
        { status: 401 }
      )
    }

    // 检查用户状态
    if (user.status === 'INACTIVE') {
      return NextResponse.json(
        { message: '该账号已被停用' },
        { status: 403 }
      )
    }

    // TODO: 实现真正的密码验证
    // 现在跳过密码检查（开发环境）
    // 生产环境需要使用 bcrypt 或类似的库

    // 创建 session token
    const sessionToken = Math.random().toString(36).substring(7)
    const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7天

    await prisma.session.create({
      data: {
        sessionToken,
        userId: user.id,
        expires
      }
    })

    // 返回用户信息和 session token
    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      sessionToken,
      expires
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { message: '登录失败，请稍后重试' },
      { status: 500 }
    )
  }
}
