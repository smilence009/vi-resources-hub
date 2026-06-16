# 豪思生物 VI 资源库

一个为员工和供应商提供品牌资源管理和下载的在线平台。

## 项目状态

**当前阶段**: Day 3-5 完成 (认证系统 + 资源列表)

### 已完成
- ✅ Next.js 16 + TypeScript 项目初始化
- ✅ Prisma ORM + SQLite 开发数据库配置
- ✅ 用户认证 (登录、注册、Session 管理)
- ✅ 资源列表页面 (分类导航、搜索、过滤)
- ✅ 导航栏和用户菜单
- ✅ 种子数据初始化 (5 个测试资源)
- ✅ API 路由架构

### 待完成
- Day 6: 资源详情页、收藏功能、下载日志
- Day 7: 文件下载、批量 ZIP 下载
- Day 8-11: 管理员面板 (CRUD 操作、文件上传)
- Day 12-14: 用户中心、功能完善、性能优化

## 技术栈

| 层级 | 技术 |
|---|---|
| 前端框架 | Next.js 16 (App Router) |
| UI 框架 | Tailwind CSS + 自定义组件 |
| 数据库 | SQLite (开发) / PostgreSQL (生产) |
| ORM | Prisma 6 |
| 认证 | NextAuth.js v4 |
| 表单验证 | React Hook Form + Zod |
| 图标库 | Lucide React |
| 部署 | Vercel / Alibaba Cloud |

## 项目结构

```
vi-resources-hub/
├── prisma/
│   ├── schema.prisma       # 数据库 Schema
│   └── seed.ts            # 初始数据脚本
├── src/
│   ├── app/
│   │   ├── auth/
│   │   │   ├── login/     # 登录页面
│   │   │   └── register/  # 注册页面
│   │   ├── resources/     # 资源列表
│   │   ├── user/          # 用户中心
│   │   └── api/
│   │       ├── auth/      # 认证 API
│   │       ├── resources/ # 资源 API
│   │       └── categories/# 分类 API
│   ├── components/
│   │   ├── auth/          # 认证表单组件
│   │   ├── ui/            # 基础 UI 组件
│   │   └── Navbar.tsx     # 导航栏
│   └── lib/
│       ├── prisma.ts      # Prisma 客户端
│       └── auth.ts        # 认证工具函数
├── .env.local             # 环境变量
├── prisma.config.ts       # Prisma 配置（可选）
├── tailwind.config.ts     # Tailwind 配置
├── tsconfig.json          # TypeScript 配置
└── package.json           # 项目依赖
```

## 数据库模型

8 个核心模型支持功能：
- **User** - 用户账户、角色、状态
- **Session** - 用户会话、Token 管理
- **Category** - 资源分类（Logo、字体、色彩规范等）
- **Resource** - 资源文件、元数据、可见性控制
- **ResourceTag** - 资源标签（多对多关系）
- **VersionHistory** - 版本控制
- **DownloadLog** - 下载追踪
- **UserFavorite** - 用户收藏

### 权限模型

**用户角色**:
- `EMPLOYEE` - 员工（默认）
- `SUPPLIER` - 供应商
- `ADMIN` - 管理员

**资源可见性**:
- `PUBLIC` - 所有人可访问
- `INTERNAL` - 仅员工可访问
- `RESTRICTED` - 特定用户可访问

## 快速开始

### 前置要求
- Node.js 18+
- npm 或 yarn

### 本地开发

1. **克隆项目并安装依赖**
```bash
cd vi-resources-hub
npm install
```

2. **初始化数据库**
```bash
npm run db:push        # 同步 Schema
npm run db:seed        # 插入测试数据
```

3. **启动开发服务器**
```bash
npm run dev
```

访问 [http://localhost:3000/auth/login](http://localhost:3000/auth/login)

**测试账户**:
- 邮箱: `test@haossi.com`
- 密码: `password123`

### 数据库管理

```bash
npm run db:studio      # 打开 Prisma Studio（Web UI）
npm run db:push        # 同步 Schema 变更
npm run db:seed        # 重新初始化数据
npm run db:migrate     # 创建迁移文件
```

## API 路由

### 认证
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/register` - 新用户注册
- `GET /api/auth/logout` - 用户登出

### 资源
- `GET /api/resources?categoryId=x&search=y` - 获取资源列表（分页、搜索、过滤）
- `GET /api/resources/:id` - 获取资源详情（待实现）
- `GET /api/categories` - 获取所有分类

### 用户
- `GET /api/user/favorites` - 获取收藏列表（待实现）
- `GET /api/user/downloads` - 获取下载历史（待实现）

## 页面路由

| 路径 | 描述 | 状态 |
|---|---|---|
| `/auth/login` | 登录页面 | ✅ 完成 |
| `/auth/register` | 注册页面 | ✅ 完成 |
| `/resources` | 资源列表 | ✅ 完成 |
| `/user/favorites` | 我的收藏 | 🔄 建设中 |
| `/user/downloads` | 下载历史 | 🔄 建设中 |
| `/admin/resources` | 资源管理 | ❌ 未开始 |
| `/admin/users` | 用户管理 | ❌ 未开始 |

## 环境变量

在 `.env.local` 中配置：

```env
# 数据库
DATABASE_URL="file:./prisma/dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# 应用
NEXT_PUBLIC_MAX_FILE_SIZE=104857600
NEXT_PUBLIC_API_BASE_URL="http://localhost:3000"
```

## 开发计划

### Day 6-7: 下载功能
- 资源详情页面
- 收藏/取消收藏
- 文件下载
- 下载日志记录

### Day 8-11: 管理员功能
- 资源 CRUD
- 文件上传处理
- 分类和标签管理
- 用户管理界面
- 权限管理

### Day 12-14: 生产就绪
- 密码加密 (bcrypt)
- 邮箱验证
- 错误处理和日志
- CSRF 保护
- 性能优化
- 部署配置

## 常见问题

**Q: 如何更改数据库？**
A: 修改 `prisma/schema.prisma` 的 `datasource`，然后运行 `npm run db:push`

**Q: 测试数据在哪里？**
A: 运行 `npm run db:seed` 插入 seed.ts 中定义的数据

**Q: 如何添加新的资源分类？**
A: 在管理员面板中添加（待实现），或直接修改数据库

## 部署

### Vercel（推荐）
```bash
npm install -g vercel
vercel
```

### Alibaba Cloud
参考 `vercel.json` 配置

## 贡献指南

1. 基于 feature 创建分支
2. 提交有意义的 commit 信息
3. 推送到远程仓库
4. 创建 Pull Request

## 许可证

MIT License

## 联系方式

- 项目负责人: 李东
- 邮箱: EarleDuffybun@net-shopping.com
