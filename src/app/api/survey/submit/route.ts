import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

interface SubmitBody {
  surveyId: string
  name?: string
  email?: string
  answers: Record<string, string>
}

export async function POST(request: Request) {
  try {
    const body: SubmitBody = await request.json()
    const { surveyId, name, email, answers } = body

    // 验证问卷是否存在
    const survey = await prisma.survey.findUnique({
      where: { id: surveyId }
    })

    if (!survey) {
      return NextResponse.json(
        { error: 'Survey not found' },
        { status: 404 }
      )
    }

    // 创建提交记录
    const submission = await prisma.surveySubmission.create({
      data: {
        surveyId,
        name: name || '匿名用户',
        email: email || null,
        responses: {
          create: Object.entries(answers).map(([questionId, optionValue]) => ({
            questionId,
            optionId: optionValue // 这里应该是option的ID，但简化后存储value
          }))
        }
      }
    })

    // 获取所有选项来找到对应的ID
    const questions = await prisma.surveyQuestion.findMany({
      where: { surveyId },
      include: { options: true }
    })

    // 更新responses，用正确的optionId替换
    for (const [questionId, optionValue] of Object.entries(answers)) {
      const question = questions.find(q => q.id === questionId)
      if (question) {
        const option = question.options.find(o => o.value === optionValue)
        if (option) {
          await prisma.surveyResponse.updateMany({
            where: {
              submissionId: submission.id,
              questionId
            },
            data: {
              optionId: option.id
            }
          })
        }
      }
    }

    return NextResponse.json({
      submissionId: submission.id,
      message: 'Survey submitted successfully'
    })
  } catch (error) {
    console.error('Error submitting survey:', error)
    return NextResponse.json(
      { error: 'Failed to submit survey' },
      { status: 500 }
    )
  }
}
