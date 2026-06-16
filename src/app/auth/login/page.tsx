import LoginForm from '@/components/auth/LoginForm'

export const metadata = {
  title: '员工登录 - VI资源库',
  description: '豪思生物品牌VI资源库登录',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 px-4">
      <div className="w-full max-w-md">
        {/* 品牌头部 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            豪思生物 VI 资源库
          </h1>
          <p className="text-gray-600">
            员工登录
          </p>
        </div>

        {/* 登录表单 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <LoginForm />
        </div>

        {/* 帮助链接 */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <a href="/auth/reset-password" className="hover:text-blue-600">
            忘记密码？
          </a>
          {' • '}
          <a href="/auth/supplier-login" className="hover:text-blue-600">
            供应商登录
          </a>
        </div>
      </div>
    </div>
  )
}
