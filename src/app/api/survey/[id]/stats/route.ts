import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const survey = await prisma.survey.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          include: {
            options: {
              orderBy: { order: 'asc' }
            },
            responses: true
          }
        },
        submissions: true
      }
    })

    if (!survey) {
      return NextResponse.json(
        { error: 'Survey not found' },
        { status: 404 }
      )
    }

    const totalSubmissions = survey.submissions.length

    const questionStats = survey.questions.map(question => {
      const optionCounts = new Map<string, number>()

      // 初始化所有选项的计数为0
      question.options.forEach(option => {
        optionCounts.set(option.id, 0)
      })

      // 计算每个选项被选择的次数
      question.responses.forEach(response => {
        if (response.optionId) {
          const current = optionCounts.get(response.optionId) || 0
          optionCounts.set(response.optionId, current + 1)
        }
      })

      return {
        questionId: question.id,
        questionText: question.text,
        totalResponses: question.responses.length,
        options: question.options.map(option => {
          const count = optionCounts.get(option.id) || 0
          const percentage = totalSubmissions > 0
            ? (count / totalSubmissions) * 100
            : 0

          return {
            text: option.text,
            value: option.value,
            count,
            percentage
          }
        })
      }
    })

    return NextResponse.json({
      surveyId: survey.id,
      title: survey.title,
      totalSubmissions,
      questions: questionStats
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
