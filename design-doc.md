# 个人博客网站设计文档

**版本：** v1.1
**日期：** 2026-06-07（v1.0：2026-03-31）

> **v1.1 变更说明（架构定型）**：经选型评审，内容管理由「数据库后台 CMS」改为 **MDX + Git 纯前端 SSG**，相应**移除**后端数据库、Prisma、NextAuth、`/admin` 后台、媒体管理与 Cloudinary。新增：内容 frontmatter 契约、收藏夹/联系我页规格。执行追踪见 `.workflow/personal-blog.md`。
>
> 已定选型：内容=MDX+Git ｜ 评论=Giscus ｜ 搜索=构建期本地索引(FlexSearch/Fuse.js) ｜ 图片=仓库 `/public` ｜ 联系表单=Formspree ｜ 阅读量=首版不做。

---

## 一、项目概述

### 目标
搭建一个以个人为中心的博客网站，用于：
- 展示个人成果（项目、作品、技能）
- 收藏整理（文章、资源、读书笔记）
- 记录成长（博客文章、日志）
- 对外展示个人品牌

### 核心用户
- **访客（游客）**：浏览博客文章、了解个人信息
- **博主（管理员）**：发布内容、管理收藏、更新个人资料

---

## 二、功能模块

### 2.1 前台页面

| 模块 | 功能描述 |
|------|----------|
| **首页** | Hero 区域 + 精选文章 + 个人简介摘要 |
| **关于我** | 个人介绍、技能展示、工作/教育经历时间线 |
| **博客** | 文章列表、分类、标签、搜索、分页 |
| **文章详情** | Markdown 渲染、目录导航、代码高亮、评论 |
| **作品集** | 项目卡片展示、技术栈标签、GitHub/Demo 链接 |
| **收藏夹** | 书签收藏、书单、工具推荐（按分类展示） |
| **联系我** | 联系表单、社交媒体链接 |

> **效果图覆盖**：mockups.html 已含 首页 / 博客列表 / 文章详情 / 作品集 / 关于我 5 页。**收藏夹、联系我尚无视觉稿**，字段级规格补充如下（v1.1）。

#### 收藏夹（`/collections`、`/collections/:category`）
- **数据源**：`content/collections.ts`（见第五节 Collection 契约）。
- **布局**：顶部分类筛选（Tab/Chips，按 `category` 聚合）；下方按类型 `type`（link/book/tool/video）分组的卡片网格。
- **卡片**：标题（链接到 `url`，新标签页打开）+ 描述 + type 角标 + tags。书籍类可额外展示封面（取 `/public` 图）。
- **空态 / 排序**：无收藏时显示占位文案；默认按 `addedAt` 倒序。
- **验收**：改 `collections.ts` 增删一条 → 重建后页面对应增删；按分类点筛选只显示该类。

#### 联系我（`/contact`）
- **联系表单**：字段 = 姓名(必填) / 邮箱(必填，格式校验) / 主题(选填) / 留言(必填)。提交走 **Formspree**（`POST` 到 Formspree endpoint，env 配置 `NEXT_PUBLIC_FORMSPREE_ID`）。
- **反馈态**：提交中禁用按钮；成功/失败 toast；前端做必填与邮箱格式校验。
- **社交链接**：GitHub / 邮箱(mailto) / 其他（图标 + 链接，集中配在站点配置）。
- **无后端**：不落库、不自建 API；防滥用依赖 Formspree（含其验证码选项）。
- **验收**：填表提交后 Formspree 收到并转发到博主邮箱；必填缺失时阻止提交并提示。

### 2.2 内容工作流（取代后台管理）

> v1.1：MDX+Git 路线下**无后台、无认证**。内容即仓库文件，编辑后 `git push` 触发 Vercel 重建发布。

| 内容 | 维护方式 |
|------|----------|
| **文章** | 在 `content/posts/` 新增/编辑 `.mdx` 文件（含 frontmatter，见第五节） |
| **分类/标签** | 写在文章 frontmatter 里，构建期聚合，无需单独 CRUD |
| **作品** | 维护 `content/projects` 数据文件 |
| **收藏** | 维护 `content/collections` 数据文件 |
| **图片** | 放入 `/public`（提交前自行压缩），用 `next/image` 引用 |
| **评论** | Giscus 托管于 GitHub Discussions，无需自行管理 |

---

## 三、页面结构（信息架构）

```
/                    首页
├── /about           关于我
├── /blog            博客列表
│   ├── /blog/:slug  文章详情
│   ├── /blog/category/:name  分类页
│   └── /blog/tag/:name       标签页
├── /projects        作品集
│   └── /projects/:id 项目详情
├── /collections     收藏夹
│   └── /collections/:category 分类收藏
└── /contact         联系我

（v1.1：无 /admin 后台；附加路由 /sitemap.xml、/robots.txt、/feed.xml）
```

---

## 四、技术选型

### 前端

| 技术 | 选择 | 理由 |
|------|------|------|
| 框架 | **Next.js 14** (App Router) | SSR/SSG 支持，SEO 友好，生态成熟 |
| 语言 | **TypeScript** | 类型安全，维护性好 |
| 样式 | **Tailwind CSS** | 快速开发，响应式方便 |
| UI 组件 | **shadcn/ui** | 可定制，无样式绑定 |
| 动画 | **Framer Motion** | 流畅交互动画 |
| Markdown | **MDX + next-mdx-remote** | 支持在 Markdown 中使用组件 |
| 代码高亮 | **Shiki** | 高质量代码主题 |

### 内容与服务（v1.1：无自建后端）

| 环节 | 选择 | 理由 |
|------|------|------|
| 内容源 | **MDX 文件 + Git**（`content/`） | 零后端，与 SSG/Shiki 契合，单作者最优 |
| 内容读取 | **构建期文件系统读取**（gray-matter 解析 frontmatter） | 静态生成，无运行时数据库 |
| 搜索 | **FlexSearch / Fuse.js（构建期索引）** | 纯前端，零额外服务 |
| 图片 | **仓库 `/public` + `next/image`** | 零第三方，零额度顾虑 |
| 评论 | **Giscus（GitHub Discussions）** | 零维护、零数据库、自带防滥用 |
| 联系表单 | **Formspree（第三方）** | 无后端即可收件转邮箱 |
| ~~认证 / 数据库 / ORM~~ | **已移除** | MDX+Git 路线无写入入口，无需 |

### 部署

| 环节 | 方案 |
|------|------|
| 托管 | **Vercel**（免费，自动 CI/CD） |
| 域名 | 自定义域名 |
| CDN | Vercel Edge Network（自带） |

---

## 五、内容契约（v1.1：取代数据库模型）

> 无数据库。内容为仓库内文件，构建期读取并校验。文章用 MDX frontmatter，作品/收藏用 TS/JSON 数据文件。下列即字段级 spec，实现时建议用 Zod 在构建期校验，缺必填字段则构建失败。

### Post — `content/posts/<slug>.mdx`（frontmatter + 正文）
```yaml
---
title: string            # 必填：文章标题
slug: string             # 选填：默认取文件名；一旦上线不可改（URL 契约）
summary: string          # 必填：列表页/OG 摘要
publishedAt: string      # 必填：ISO 日期 "2026-06-07"
updatedAt: string        # 选填：ISO 日期
coverImage: string       # 选填：/public 下路径，如 "/images/posts/foo.jpg"
category: string         # 必填：单一分类名（构建期聚合 → /blog/category/:name）
tags: string[]           # 选填：标签数组（→ /blog/tag/:name）
draft: boolean           # 选填：默认 false；true 则不发布（取代原 published）
---
（正文 MDX：Shiki 高亮，可内嵌组件）
```
> 移除：`id`（用 slug）、`content`（即文件正文）、`views`（首版不做阅读量）。

### Project — `content/projects.ts`（或 .json，数组）
```typescript
{
  slug: string           // 必填：唯一标识 + /projects/:slug
  title: string          // 必填
  description: string    // 必填
  coverImage?: string    // 选填：/public 路径
  techStack: string[]    // 必填：技术栈标签
  githubUrl?: string     // 选填
  demoUrl?: string       // 选填
  featured?: boolean     // 选填：默认 false，首页精选
  order?: number         // 选填：展示排序，越小越前
}
```

### Collection — `content/collections.ts`（或 .json，数组）
```typescript
{
  title: string          // 必填
  url: string            // 必填：收藏链接
  description?: string    // 选填
  type: 'link' | 'book' | 'tool' | 'video'  // 必填
  category: string       // 必填：分类名（→ /collections/:category）
  tags?: string[]        // 选填
  addedAt?: string       // 选填：ISO 日期，用于排序
}
```

### 分类 / 标签（无独立实体）
- 不再是独立模型；由文章/收藏的 `category`、`tags` 字段在构建期聚合得出。
- 标签颜色（原 `color`）若需要，集中放一张映射表 `content/tag-colors.ts`（`{ [tag]: hex }`），缺省走主题默认色。

---

## 六、UI/UX 设计规范

### 6.1 视觉风格
- **基调**：简洁、专业、现代感
- **颜色方案**：支持亮色/暗色模式切换
  - 主色：`#3B82F6`（蓝色）
  - 强调色：`#8B5CF6`（紫色）
  - 中性色：灰色系
- **字体**：
  - 中文：系统字体栈（思源黑体优先）
  - 英文/代码：`Inter` + `JetBrains Mono`

### 6.2 响应式断点
| 断点 | 宽度 | 适配设备 |
|------|------|----------|
| sm | 640px | 手机横屏 |
| md | 768px | 平板 |
| lg | 1024px | 桌面 |
| xl | 1280px | 宽屏桌面 |

### 6.3 交互规范
- 页面切换：淡入淡出过渡
- 卡片悬停：轻微上移 + 阴影加深
- 按钮反馈：缩放动画
- 图片：懒加载 + 模糊占位

---

## 七、SEO 与性能优化

### SEO
- 每页 `<title>` 和 `<meta description>` 动态生成
- Open Graph 和 Twitter Card 元数据
- JSON-LD 结构化数据（博客文章、个人信息）
- XML Sitemap 自动生成
- robots.txt 配置

### 性能
- 图片使用 `next/image`（自动 WebP 转换 + 懒加载）
- 字体使用 `next/font`（消除布局偏移）
- 静态生成（SSG）优先，动态内容使用 ISR
- 代码分割（Next.js 自动处理）
- Core Web Vitals 目标：LCP < 2.5s，FID < 100ms，CLS < 0.1

---

## 八、开发阶段规划

### Phase 1：基础架构（Week 1-2）
- [ ] 初始化 Next.js + TypeScript + Tailwind 项目
- [ ] 配置 Prisma + 数据库连接
- [ ] 实现导航栏、页脚组件
- [ ] 首页、关于我、联系我静态页面

### Phase 2：博客核心（Week 3-4）
- [ ] 文章列表页（分类、标签、构建期搜索、分页）
- [ ] 文章详情页（MDX 渲染、Shiki 代码高亮、目录）
- [ ] MDX 内容管线（gray-matter 解析 + frontmatter 校验）
- [ ] 亮/暗色模式

### Phase 3：作品集与收藏（Week 5）
- [ ] 作品集展示页（读 `content/projects`）
- [ ] 收藏夹页面（读 `content/collections`，按分类筛选）

### Phase 4：功能完善（Week 6）
- [ ] 评论系统（Giscus）
- [ ] RSS Feed
- [ ] 构建期全文搜索（FlexSearch/Fuse.js）
- [ ] 联系表单接 Formspree
- [ ] ~~阅读量统计~~（首版不做）

### Phase 5：上线优化（Week 7）
- [ ] SEO 优化
- [ ] 性能调优
- [ ] Vercel 部署配置
- [ ] 域名绑定与 HTTPS

---

## 九、目录结构（前端）

```
content/                    # 内容源（v1.1，仓库内）
├── posts/                  # 文章 .mdx（frontmatter + 正文）
├── projects.ts             # 作品集数据
├── collections.ts          # 收藏数据
└── tag-colors.ts           # 标签颜色映射（可选）

public/                     # 静态资源 + 图片
└── images/

src/
├── app/                    # Next.js App Router
│   ├── (site)/             # 前台路由组
│   │   ├── page.tsx        # 首页
│   │   ├── about/  blog/  projects/  collections/  contact/
│   ├── sitemap.ts          # 自动 sitemap
│   ├── robots.ts           # robots
│   └── feed.xml/route.ts   # RSS（唯一的 route handler）
├── components/
│   ├── ui/                 # shadcn/ui 基础组件
│   ├── layout/             # Navbar, Footer
│   ├── blog/  projects/  shared/
├── lib/
│   ├── posts.ts            # 读取/解析 content/posts（gray-matter）
│   ├── search.ts           # 构建期搜索索引
│   └── utils.ts            # 工具函数
├── hooks/                  # 自定义 React Hooks
├── types/                  # TypeScript 类型定义
└── styles/
    └── globals.css
# 移除：app/admin、app/api（业务）、lib/db.ts、lib/auth.ts
```

---

## 十、安全考虑

> v1.1：无后端/数据库/认证，攻击面大幅收窄。

- 无 `/admin`、无登录态 → 无需 NextAuth/会话保护，无数据库 → 无 SQL 注入面
- 联系表单交由 Formspree 处理（含其垃圾防护/验证码选项），不自建收件端点
- 评论交由 Giscus（GitHub）托管，无自建评论入库 → 无需自行 XSS 过滤评论
- MDX 正文由博主本人撰写（可信源），如启用用户内容渲染再加 sanitize
- 图片入 `/public` 前自行控制类型与体积
- 环境变量（如 Formspree ID、Giscus 配置）通过 `.env.local` / Vercel 环境变量管理，不提交版本控制

---

## 十一、已决策项（v1.1 定型，2026-06-07）

| 问题 | 决定 | 取代的选项 |
|------|------|-----------|
| 内容管理方式 | **MDX 文件 + Git** | 数据库后台管理（砍掉后台/认证/媒体管理） |
| 评论系统 | **Giscus（GitHub Discussions）** | 自建数据库评论 |
| 搜索方案 | **构建期本地索引（FlexSearch/Fuse.js）** | PostgreSQL FTS / Algolia |
| 图片存储 | **仓库 `/public` + next/image** | Cloudinary / Supabase Storage |
| 联系表单收件 | **Formspree** | 自建 API / 纯 mailto |
| 阅读量统计 | **首版不做**（后续可接第三方分析或 Vercel KV） | 数据库自增 |

> 完整决策理由与对抗验证记录见 `.workflow/personal-blog.md` 的「决策日志」与「假设与对抗验证」。
