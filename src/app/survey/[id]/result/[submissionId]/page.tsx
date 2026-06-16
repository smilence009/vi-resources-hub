'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function SurveyResultPage() {
  const params = useParams()
  const surveyId = params.id as string

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">提交成功！</h1>
          <p className="text-gray-600 mb-8">感谢你的参与，你的答卷已保存</p>

          <div className="space-y-3">
            <Link href={`/survey/${surveyId}/stats`}>
              <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                查看统计结果
              </button>
            </Link>
            <Link href="/survey">
              <button className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors">
                返回问卷列表
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
