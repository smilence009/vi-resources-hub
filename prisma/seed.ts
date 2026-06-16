import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // 创建测试用户
  const user = await prisma.user.upsert({
    where: { email: 'test@haossi.com' },
    update: {},
    create: {
      email: 'test@haossi.com',
      name: '测试用户',
      password: 'password123', // TODO: 使用bcrypt加密
      role: 'EMPLOYEE',
      status: 'ACTIVE'
    }
  })

  console.log('Created user:', user)

  // 创建分类
  const categories = [
    { name: 'Logo', slug: 'logo', icon: '🎨', order: 1 },
    { name: '色彩规范', slug: 'color-guidelines', icon: '🎨', order: 2 },
    { name: '字体', slug: 'fonts', icon: '✍️', order: 3 },
    { name: '应用示例', slug: 'applications', icon: '📱', order: 4 },
    { name: '名片卡片', slug: 'business-cards', icon: '🏷️', order: 5 },
    { name: '展示物料', slug: 'materials', icon: '📋', order: 6 }
  ]

  const createdCategories = []

  for (const cat of categories) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: {
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon,
        order: cat.order,
        description: `${cat.name}相关资源`
      }
    })
    createdCategories.push(category)
    console.log('Created category:', category)
  }

  // 创建标签
  const tags = [
    { name: '横版' },
    { name: '竖版' },
    { name: '单色' },
    { name: '全色' },
    { name: '高清' },
    { name: '模板' }
  ]

  const createdTags = []

  for (const tag of tags) {
    const t = await prisma.tag.upsert({
      where: { name: tag.name },
      update: {},
      create: {
        name: tag.name
      }
    })
    createdTags.push(t)
    console.log('Created tag:', t)
  }

  // Slug 生成函数
  const generateSlug = (name: string) => {
    const timestamp = Date.now()
    const random = Math.random().toString(36).substring(7)
    return `${name.substring(0, 10)}-${timestamp}-${random}`
  }

  // 创建资源
  const resources = [
    {
      name: '豪思生物标志（彩色）',
      description: '品牌主标志，彩色版本，用于常规场景',
      categoryId: createdCategories[0].id,
      fileUrl: '/files/logo-color.pdf',
      fileName: 'logo-color.pdf',
      fileType: 'application/pdf',
      fileFormat: 'pdf',
      fileSize: 2048576,
      visibility: 'PUBLIC' as const,
      tags: [createdTags[0].id, createdTags[4].id]
    },
    {
      name: '豪思生物标志（黑白）',
      description: '品牌主标志，黑白版本，用于单色应用',
      categoryId: createdCategories[0].id,
      fileUrl: '/files/logo-bw.pdf',
      fileName: 'logo-bw.pdf',
      fileType: 'application/pdf',
      fileFormat: 'pdf',
      fileSize: 1024576,
      visibility: 'PUBLIC' as const,
      tags: [createdTags[1].id, createdTags[2].id]
    },
    {
      name: '品牌色彩库',
      description: '完整的品牌色彩规范，包括CMYK、RGB等规格',
      categoryId: createdCategories[1].id,
      fileUrl: '/files/color-guidelines.pdf',
      fileName: 'color-guidelines.pdf',
      fileType: 'application/pdf',
      fileFormat: 'pdf',
      fileSize: 5242880,
      visibility: 'PUBLIC' as const,
      tags: [createdTags[4].id]
    },
    {
      name: '英文字体包',
      description: 'Montserrat、Open Sans等英文字体',
      categoryId: createdCategories[2].id,
      fileUrl: '/files/en-fonts.zip',
      fileName: 'en-fonts.zip',
      fileType: 'application/zip',
      fileFormat: 'zip',
      fileSize: 52428800,
      visibility: 'INTERNAL' as const,
      tags: [createdTags[4].id]
    },
    {
      name: '中文字体包',
      description: '思源黑体、思源宋体中文字体',
      categoryId: createdCategories[2].id,
      fileUrl: '/files/cn-fonts.zip',
      fileName: 'cn-fonts.zip',
      fileType: 'application/zip',
      fileFormat: 'zip',
      fileSize: 104857600,
      visibility: 'INTERNAL' as const,
      tags: [createdTags[4].id]
    }
  ]

  for (const resource of resources) {
    const { tags, ...rest } = resource
    const slug = generateSlug(rest.name)
    const r = await prisma.resource.create({
      data: {
        ...rest,
        slug,
        tags: {
          create: tags.map(tagId => ({ tagId }))
        },
        versionHistory: {
          create: {
            version: '1.0',
            changes: '初始版本',
            fileUrl: rest.fileUrl,
            fileName: rest.fileName
          }
        }
      }
    })
    console.log('Created resource:', r)
  }

  // 创建问卷
  const survey = await prisma.survey.upsert({
    where: { id: 'test-survey-1' },
    update: {},
    create: {
      id: 'test-survey-1',
      title: '你的性格倾向测试',
      description: '这是一个简短的心理测试，帮助了解你的性格特点。请根据你的真实想法选择答案。',
      isActive: true,
      questions: {
        create: [
          {
            order: 1,
            text: '在面对新的挑战时，你通常会：',
            type: 'single',
            options: {
              create: [
                { order: 1, text: '积极主动，迅速制定计划', value: 'proactive' },
                { order: 2, text: '谨慎考虑，权衡利弊', value: 'cautious' },
                { order: 3, text: '依赖他人的建议和指导', value: 'dependent' },
                { order: 4, text: '不确定，需要时间思考', value: 'uncertain' }
              ]
            }
          },
          {
            order: 2,
            text: '你更倾向于与哪类人交往：',
            type: 'single',
            options: {
              create: [
                { order: 1, text: '志同道合的亲密朋友', value: 'close-friends' },
                { order: 2, text: '广泛的社交圈子', value: 'broad-circle' },
                { order: 3, text: '独处比交往更舒适', value: 'solitude' },
                { order: 4, text: '取决于具体情况', value: 'situational' }
              ]
            }
          },
          {
            order: 3,
            text: '当计划被打乱时，你的反应是：',
            type: 'single',
            options: {
              create: [
                { order: 1, text: '很快适应并重新调整', value: 'flexible' },
                { order: 2, text: '感到沮丧和不安', value: 'frustrated' },
                { order: 3, text: '寻求他人帮助', value: 'seek-help' },
                { order: 4, text: '冷静分析新的情况', value: 'analytical' }
              ]
            }
          },
          {
            order: 4,
            text: '你做决定的方式通常是：',
            type: 'single',
            options: {
              create: [
                { order: 1, text: '凭直觉和感受', value: 'intuitive' },
                { order: 2, text: '基于逻辑和数据', value: 'logical' },
                { order: 3, text: '考虑周围人的意见', value: 'social' },
                { order: 4, text: '经过深思熟虑', value: 'deliberate' }
              ]
            }
          },
          {
            order: 5,
            text: '你认为自己最大的优势是：',
            type: 'single',
            options: {
              create: [
                { order: 1, text: '创新和创意思维', value: 'creative' },
                { order: 2, text: '可靠和责任心强', value: 'reliable' },
                { order: 3, text: '同理心和团队合作', value: 'empathetic' },
                { order: 4, text: '学习能力和适应力', value: 'adaptive' }
              ]
            }
          }
        ]
      }
    }
  })

  console.log('Created survey:', survey)
  console.log('Database seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
