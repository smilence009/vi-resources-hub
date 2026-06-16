import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET() {
  const cookieStore = cookies()

  // 删除session cookie
  cookieStore.delete('sessionToken')

  return NextResponse.redirect(new URL('/auth/login', process.env.NEXTAUTH_URL))
}
