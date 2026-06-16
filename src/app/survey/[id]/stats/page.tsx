'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

interface QuestionStats {
  questionId: string
  questionText: string
  totalResponses: number
  options: Array<{
    text: string
    value: string
    count: number
    percentage: number
  }>
}

interface SurveyStats {
  surveyId: string
  title: string
  totalSubmissions: number
  questions: QuestionStats[]
}

export default function SurveyStatsPage() {
  const params = useParams()
  const surveyId = params.id as string

  const [stats, setStats] = useState<SurveyStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`/api/survey/${surveyId}/stats`)
        const data = await response.json()
        setStats(data)
      } catch (error) {
        console.error('Failed to fetch stats:', error)
      } finally {
        setLoading(false)
      }
    }

    // 每5秒刷新一次统计数据
    fetchStats()
    const interval = setInterval(fetchStats, 5000)
    return () => clearInterval(interval)
  }, [surveyId])

  if (loading) return <div className="flex justify-center items-center min-h-screen">加载中...</div>
  if (!stats) return <div className="flex justify-center items-center min-h-screen">无法加载统计数据</div>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link href="/survey" className="text-indigo-600 hover:text-indigo-700 font-medium">
            ← 返回问卷列表
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{stats.title}</h1>
          <div className="flex items-center gap-4">
            <div className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-lg font-semibold">
              总计 {stats.totalSubmissions} 人填写
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {stats.questions.map((question, index) => (
            <div key={question.questionId} className="bg-white rounded-lg shadow p-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                问题 {index + 1}: {question.questionText}
              </h2>

              <div className="space-y-4">
                {question.options.map(option => (
                  <div key={option.value}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 font-medium">{option.text}</span>
                      <span className="text-gray-600">
                        {option.count} 人 ({option.percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-indigo-400 to-indigo-600 h-full flex items-center justify-center text-white font-semibold transition-all duration-500"
                        style={{ width: `${option.percentage}%` }}
                      >
                        {option.percentage > 5 && `${option.percentage.toFixed(0)}%`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
