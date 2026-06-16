'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Survey {
  id: string
  title: string
  description?: string
}

export default function SurveyListPage() {
  const [surveys, setSurveys] = useState<Survey[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const response = await fetch('/api/survey/list')
        const data = await response.json()
        setSurveys(data)
      } catch (error) {
        console.error('Failed to fetch surveys:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSurveys()
  }, [])

  if (loading) return <div className="flex justify-center items-center min-h-screen">加载中...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">问卷调查</h1>
        <p className="text-gray-600 mb-8">参与我们的调查，帮助我们更好地了解你</p>

        {surveys.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-500">暂无可用问卷</p>
          </div>
        ) : (
          <div className="space-y-4">
            {surveys.map(survey => (
              <Link key={survey.id} href={`/survey/${survey.id}`}>
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 cursor-pointer">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-2">{survey.title}</h2>
                  {survey.description && (
                    <p className="text-gray-600 mb-4">{survey.description}</p>
                  )}
                  <div className="text-indigo-600 font-medium">开始答题 →</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
