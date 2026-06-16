'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'

interface Option {
  id: string
  text: string
  value: string
}

interface Question {
  id: string
  order: number
  text: string
  options: Option[]
}

interface Survey {
  id: string
  title: string
  description?: string
  questions: Question[]
}

export default function SurveyDetailPage() {
  const params = useParams()
  const router = useRouter()
  const surveyId = params.id as string

  const [survey, setSurvey] = useState<Survey | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const response = await fetch(`/api/survey/${surveyId}`)
        if (!response.ok) throw new Error('Failed to fetch survey')
        const data = await response.json()
        setSurvey(data)
      } catch (error) {
        setError('无法加载问卷')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchSurvey()
  }, [surveyId])

  const handleOptionChange = (questionId: string, optionValue: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionValue
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/survey/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          surveyId,
          name: name || '匿名用户',
          email: email || undefined,
          answers
        })
      })

      if (!response.ok) throw new Error('提交失败')

      const result = await response.json()
      router.push(`/survey/${surveyId}/result/${result.submissionId}`)
    } catch (err) {
      setError('提交失败，请稍后重试')
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="flex justify-center items-center min-h-screen">加载中...</div>
  if (!survey) return <div className="flex justify-center items-center min-h-screen">{error || '问卷不存在'}</div>

  const allAnswered = survey.questions.every(q => answers[q.id])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{survey.title}</h1>
          {survey.description && (
            <p className="text-gray-600 mb-8">{survey.description}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 基本信息 */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">基本信息</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    姓名（可选）
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="输入你的名字"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    邮箱（可选）
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="输入你的邮箱"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>

            {/* 问卷问题 */}
            <div className="space-y-8">
              {survey.questions.map((question, index) => (
                <div key={question.id} className="pb-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    {index + 1}. {question.text}
                  </h3>
                  <div className="space-y-3">
                    {question.options.map(option => (
                      <label key={option.id} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-indigo-50 cursor-pointer transition-colors">
                        <input
                          type="radio"
                          name={question.id}
                          value={option.value}
                          checked={answers[question.id] === option.value}
                          onChange={() => handleOptionChange(question.id, option.value)}
                          className="w-4 h-4 text-indigo-600 cursor-pointer"
                        />
                        <span className="ml-3 text-gray-700">{option.text}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={!allAnswered || submitting}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? '提交中...' : '提交答卷'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
