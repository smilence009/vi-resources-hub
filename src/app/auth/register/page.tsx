import RegisterForm from '@/components/auth/RegisterForm'

export const metadata = {
  title: '员工注册 - VI资源库',
  description: '豪思生物品牌VI资源库注册',
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 px-4">
      <div className="w-full max-w-md">
        {/* 品牌头部 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            豪思生物 VI 资源库
          </h1>
          <p className="text-gray-600">
            创建员工账号
          </p>
        </div>

        {/* 注册表单 */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  )
}
