<!--
  动态工作流文档 — 由 dynamic-workflow 技能生成
  这是一份「活文档」：边做边更新，不是写完就放着的计划书。
  下一个 agent 接手时的纪律：
    ① 先读「📍当前状态」和「🔁交接日志」，不要从头通读全文件再动手
    ② 文档是上一个 agent 的「声明」，可能已过期 —— 凡涉及 path:line 的，用代码核对后再信任
    ③ 「🧠决策日志」「🔁交接日志」只追加，永不删历史
-->

# 个人博客网站 — 全栈实现

| 字段 | 值 |
|---|---|
| 类型 | feature |
| slug | personal-blog |
| 创建 | 2026-06-07 |
| 状态 | in-progress（Phase 1 已完成并验证，进行至 Phase 2） |
| 复杂度 | **中(standard)**（评分 7/12，2026-06-07 由 11 重评下调；保留阶段/风险段，见决策日志） |

## 评分明细
> 评分决定了本文档保留了哪些段落。下一个 agent 若发现实际比这复杂，应重新评分并补段落。
> ⚠️ 2026-06-07 选定「MDX+Git 纯前端 SSG」路线后重评：砍掉 DB/认证/后台/图床，分值由 11→7。

| 维度 | 取值 | 分(0-2) | 依据 |
|---|---|---|---|
| 影响文件数（1 / 2–5 / 6+） | 6+ | 2 | 全新项目，数十个文件 |
| 架构改动（局部 / 新模块或接口 / 跨层重构） | 新模块 | 1 | 纯前端单层 SSG + 内容管线，无后端/DB 层 |
| 数据/迁移（无 / 仅配置 / DB schema 或迁移） | 无 | 0 | 无数据库；内容为仓库内 .mdx + frontmatter |
| 影响半径（孤立 / 共享工具 / 核心路径） | 核心路径 | 2 | 整站皆为新建核心 |
| 不确定性（根因/方案已知 / 需调查 / 未知） | 需调查 | 1 | 方案已定，余 MDX/RSC 渲染与阅读量统计待 spike |
| 对外契约（仅内部 / UI / API 或协议） | UI/公开URL | 1 | 公开页面 URL + RSS，无 API Routes |
| **合计** | | **7** | → **中(standard)** |

<!-- 档位映射：0–3 轻(light) ｜ 4–7 中(standard) ｜ 8–12 重(heavy) -->

---

## 🎯 意图（为什么 + 做什么）
**为什么**：搭建一个以个人为中心的博客网站，用于展示个人成果（项目/作品/技能）、收藏整理（文章/资源/读书笔记）、记录成长（博客/日志）、对外打造个人品牌。两类用户：**访客**（浏览）与**博主**（写作者，唯一）。

**做什么**：基于已有 `design-doc.md` (v1.0) 与 `mockups.html`（5 张效果图：首页/博客列表/文章详情/作品集/关于我），落地一个 **Next.js 14 纯前端 SSG 站点**。内容以仓库内 `.mdx` / 数据文件承载，git push → Vercel 重建。前台 7 个页面，无后端、无数据库、无认证、无 `/admin`。

> **架构基调（2026-06-07 定）**：MDX + Git 内容管理 · Giscus 评论 · 构建期本地搜索索引 · 图片放仓库 `/public`。这是一套一致的「零后端」方案。

## 📍 当前状态  ← 接手先看这里
- **已完成**：① 需求探查；② 4 项选型拍板；③ 架构瘦身为 MDX+Git SSG + 重评分；④ Phase 0 spec 收口（design-doc v1.1）；⑤ **Phase 1 基础架构落地并验证通过**——Next 14.2.35 脚手架 + Tailwind/shadcn 主题约定 + next-themes 亮暗 + MDX 管线（gray-matter+Zod）+ Navbar/Footer + 首页/关于/联系页 + 三个占位页。`npm run build` 全绿（10 路由静态生成），`npm run dev` 6 路由全 200。
- **进行中**：—（Phase 1 已收口）
- **下一步立即要做**：**启动 Phase 2 博客核心** —— (a) 文章详情页 `src/app/(site)/blog/[slug]/page.tsx`（注意：当前页面在 `src/app/` 下，**未用 `(site)` 路由组**，按现状放 `src/app/blog/[slug]/page.tsx` 即可）：安装 `next-mdx-remote` + `shiki`/`rehype-pretty-code` 渲染 MDX 正文 + 代码高亮 + 目录；(b) 把 `src/app/blog/page.tsx` 占位替换为真实列表（分类/标签/分页）；(c) 构建期搜索索引（FlexSearch/Fuse.js）。内容读取已就绪：`src/lib/posts.ts` 的 `getAllPosts()`/`getPostBySlug()`。
- **阻塞**：无。

<!-- ↓↓↓ 以下段落按复杂度档位增删 ↓↓↓ -->

## 🧭 背景与约束
- **关键文件 / 入口**：
  - `design-doc.md:1` — 设计文档 v1.0（设计来源；**注意**：其第四节技术选型、第五节数据模型、第十节安全里关于 DB/Prisma/NextAuth/后台/Cloudinary 的部分**已被 2026-06-07 决策推翻**，以本工作流文档为准。建议后续把 design-doc 升 v1.1 同步。）
  - `design-doc.md:50` — IA / URL 结构（前台部分仍有效；`/admin/*` 整块作废）
  - `design-doc.md:108` — 原数据模型 → 现转译为**内容文件 frontmatter 契约**（Phase 0 产出）
  - `design-doc.md:169` — UI/UX 规范（亮暗双色、断点、交互）仍全部有效
  - `design-doc.md:197` — SEO/性能要求仍全部有效，且 SSG 路线更易达标
  - `mockups.html:1` — 5 张效果图（首页/博客列表/文章详情/作品集/关于我）；**收藏夹/联系我无效果图**，后台已不需要
- **已发现的约定 / 坑**：
  - 技术栈（更新后）：Next.js 14 App Router + TS + Tailwind + shadcn/ui + **MDX（next-mdx-remote 或 @next/mdx）+ Shiki** + **Giscus** + **FlexSearch/Fuse.js 构建期索引** + 图片 `/public` + Vercel。
  - 亮/暗双主题是一等需求，初始即做。
  - MDX 在 App Router(RSC) 下渲染 + Shiki 高亮有已知兼容坑，Phase 2 先做最小 spike。
  - 图片放 `/public`：注意大图会撑大仓库，建议约定尺寸/压缩。
- **不可破坏的约束**：
  - 公开 URL / slug 上线后即为对外契约，需冻结、改动加 301。
  - SEO 硬指标：动态 title/meta、OG、JSON-LD、sitemap.xml、robots.txt。
  - 性能目标：LCP < 2.5s / FID < 100ms / CLS < 0.1（next/image + next/font）。
  - 评论走 Giscus，需配置 GitHub 仓库 Discussions；无需自建 XSS 过滤（无自建评论入库）。

## ✅ 计划
> 高层步骤；细节见「🪜 阶段拆解」。完成一项勾一项；计划变了改这里并在决策日志记一笔。
- [x] 0a. 拍板 4 项选型（CMS=MDX+Git / 评论=Giscus / 搜索=构建期索引 / 图片=/public）
- [x] 0b. **Phase 0 spec 收口**：内容 frontmatter 契约 + 补「收藏夹/联系我」页规格 + 联系=Formspree + 阅读量=首版不做 → 全部写入 `design-doc.md` v1.1
- [x] 1. Phase 1 基础架构：create-next-app、Tailwind/shadcn、MDX 管线、Navbar/Footer、首页/关于/联系静态页、亮暗模式 ✅ build+dev 验证通过
- [ ] 2. Phase 2 博客核心：列表（分类/标签/构建期搜索/分页）+ 详情（MDX/Shiki/目录）
- [ ] 3. Phase 3 作品集 + 收藏夹（读 `/content` 数据文件渲染）
- [ ] 4. Phase 4 完善：Giscus 评论 / RSS Feed / 阅读量统计（无 DB 方案）
- [ ] 5. Phase 5 上线：SEO / 性能调优 / Vercel 部署 / 域名 + HTTPS

## 📂 受影响文件
> 当前目录仅有 design-doc.md + mockups.html，几乎全为新增。已据 MDX+Git 路线移除 prisma/admin/api/auth。
| 文件 | 改动性质 | 状态 |
|---|---|---|
| `package.json` / `next.config.mjs` / `tsconfig.json` | 新增 | 待办 |
| `content/posts/*.mdx`（文章，带 frontmatter） | 新增 | 待办 |
| `content/projects.ts|json`（作品集数据） | 新增 | 待办 |
| `content/collections.ts|json`（收藏数据） | 新增 | 待办 |
| `src/app/(site)/page.tsx` 首页 | 新增 | 待办 |
| `src/app/(site)/{about,blog,projects,collections,contact}/...` | 新增 | 待办 |
| `src/app/(site)/blog/[slug]/page.tsx` 文章详情 | 新增 | 待办 |
| `src/lib/{mdx,posts,search,utils}.ts`（读内容/建索引） | 新增 | 待办 |
| `src/components/{ui,layout,blog,projects,shared}/**` | 新增 | 待办 |
| `app/sitemap.ts` / `app/robots.ts` / `app/feed.xml`(RSS) | 新增 | 待办 |
| ~~`prisma/` `src/app/admin/**` `src/app/api/**` `src/lib/auth.ts`~~ | **已作废** | — |

## 🧠 决策日志（只追加）
- `2026-06-07` — **决策**：复杂度初评 heavy(11/12)，生成完整重型文档 ｜ **理由**：从零搭全栈站，跨前端/API/DB/认证/部署 ｜ **否决**：standard（对原方案规模不够）。
- `2026-06-07` — **决策**：把 design-doc 第十一节 4 项待决策提为「Phase 0 前置」 ｜ **理由**：CMS 方式决定是否需后台+认证+媒体，错序返工大 ｜ **否决**：边做边定。
- `2026-06-07` — **决策**：**内容管理选 MDX + Git，不建 DB 后台** ｜ **理由**：单作者博客，后台+认证+媒体+评论审核是最大且最易烂尾的工作量；MDX+Git 与既定 MDX/Shiki/SSG 栈天然契合，零后端 ｜ **否决**：DB 后台 CMS（灵活但工作量数倍）、混合方案（仍需认证，收益有限）。
- `2026-06-07` — **决策**：**评论用 Giscus** ｜ **理由**：零维护、零数据库、自带防滥用，与无后端一致 ｜ **否决**：自建 DB 评论（需 Comment 模型+审核+XSS，与无 DB 路线冲突）。
- `2026-06-07` — **决策**：**搜索用构建期本地索引（FlexSearch/Fuse.js）** ｜ **理由**：纯前端、零额外服务，与 SSG 契合，文章量级足够 ｜ **否决**：PostgreSQL FTS（无 DB 了）、Algolia（个人规模用不上、引第三方）。
- `2026-06-07` — **决策**：**图片放仓库 `/public`，走 next/image** ｜ **理由**：零第三方、零额度顾虑，与 MDX+Git 一致 ｜ **否决**：Cloudinary/Supabase Storage（引第三方，单人博客非必需）。
- `2026-06-07` — **决策**：shadcn/ui 采用「CSS 变量主题约定 + 手写组件」而非跑交互式 `shadcn init` ｜ **理由**：CLI 交互式提示在自动化环境不可控；手动建 `components/ui/*`（button 等）+ globals.css token 等价且确定性高 ｜ **否决**：`npx shadcn init`（交互式、易卡）。
- `2026-06-07` — **决策**：GitHub 图标用内联 SVG（`src/components/icons.tsx`）｜ **理由**：装到的 `lucide-react@1.17.0` 已移除品牌图标，`Github` 不再导出，构建报错 ｜ **否决**：降级 lucide 版本（牵连其它图标）。
- `2026-06-07` — **决策**：项目脚手架先建到临时子目录再上移 ｜ **理由**：`create-next-app` 拒绝在含 design-doc.md/mockups.html/.workflow 的非空目录初始化 ｜ **否决**：删既有文件后初始化（有丢失风险）。
- `2026-06-07` — **决策**：选型落定后重评分 11→7（standard），但**保留**阶段拆解/风险/对抗验证段 ｜ **理由**：仍是数十文件、跨 5 阶段、约 7 周的长周期建站，阶段与风险结构仍有交接价值；对抗验证段保留作「为何选 MDX」的审计 ｜ **否决**：机械裁成 standard 删掉这些段（会丢失长周期所需结构）。

## 🪜 阶段拆解
0. **Phase 0 — spec 收口**：产出 = 内容 frontmatter 契约（Post/Project/Collection 字段） + 补「收藏夹/联系我」页规格 + 阅读量方案定稿。判据：spec 无 TBD，可据此建目录。
1. **Phase 1 — 基础架构**（≈Week 1-2）：产出 = create-next-app 骨架 + Tailwind/shadcn + MDX 管线 + Navbar/Footer + 首页/关于/联系静态页 + 亮暗模式。判据：`npm run dev` 起站，三页可访问，能渲染一个示例 .mdx。
2. **Phase 2 — 博客核心**（≈Week 3-4）：产出 = 列表（分类/标签/构建期搜索/分页）+ 详情（MDX/Shiki/目录）。判据：放一篇 .mdx 即在前台正确列出并渲染，搜索能命中。
3. **Phase 3 — 作品集 + 收藏夹**（≈Week 5）：产出 = 两页读 `/content` 数据渲染。判据：改数据文件即更新展示。
4. **Phase 4 — 完善**（≈Week 6）：Giscus 评论 / RSS Feed / 阅读量统计。判据：评论可发、RSS 可订阅、阅读量可见。
5. **Phase 5 — 上线**（≈Week 7）：SEO 元数据 + 性能达标 + Vercel 部署 + 域名/HTTPS。判据：Lighthouse 达 Core Web Vitals 目标，线上可访问。

## ⚠️ 风险与回滚
- **风险**：MDX 远程渲染 + Shiki 与 App Router RSC 兼容坑 ｜ 概率·影响：中·中 ｜ 缓解：Phase 1 末做最小渲染 spike ｜ 回滚：退化为 react-markdown + rehype-pretty-code。
- **风险**：阅读量统计在无 DB 下无现成方案 ｜ 概率·影响：中·中 ｜ 缓解：用 Vercel KV / 第三方分析(Plausible/Umami) / 或砍掉该功能 ｜ 回滚：列为可选，不阻塞上线（见待解问题 2）。
- **风险**：图片入 `/public` 撑大仓库、拖慢 clone/构建 ｜ 概率·影响：中·低 ｜ 缓解：约定上传前压缩与尺寸上限 ｜ 回滚：超阈值再迁 Cloudinary（只动图片封装）。
- **风险**：URL/slug 上线后更改致死链与 SEO 掉权 ｜ 概率·影响：中·高 ｜ 缓解：上线前冻结 IA 与 slug 规则 ｜ 回滚：加 301 重定向。
- **风险**：Giscus 依赖访客有 GitHub 账号，评论门槛偏高 ｜ 概率·影响：中·低 ｜ 缓解：接受现状（技术博客受众匹配）｜ 回滚：后续可换 Utterances 或自建。

## 🔬 假设与对抗验证
> 保留作选型审计。

- **假设**：design-doc 默认的「DB 后台 CMS」是单作者个人博客的正确内容管理方式。
  - **如何反驳**：审视用户画像（唯一作者，design-doc:17）与 design-doc 自身把 CMS 方式列为「未决」（design-doc:291）。
  - **反例或证据**：DB 路线引入 `/admin` 6 模块 + NextAuth + 媒体 + 评论审核（design-doc:37-46,280-287），是最大且最易烂尾的工作量；MDX+Git 则文章即 `.mdx`、git push 触发重建，零后端，与既定 MDX/Shiki/SSG 栈契合。
  - **结论**：~~存疑 ❓~~ → **已推翻 DB 方案，2026-06-07 选定 MDX+Git** ✅。这是全项目最高杠杆决策，省掉数周后台工作量。
- **假设**：原数据模型足以支撑全部页面。
  - **反例或证据**：① 无 DB 后 `Comment` 模型作废（Giscus 接管）；② `views` 阅读量（design-doc:124）失去 DB 自增载体，需另寻无 DB 方案。
  - **结论**：模型其余字段成立 ✅；`views` → 移入待解问题 2。

## ❓ 待解问题
> Phase 0 已全部解决，留作记录：
1. ✅ **缺失页面规格** → 已补入 `design-doc.md` v1.1 第 2.1 节（收藏夹/联系我字段级规格）。联系表单收件 = **Formspree**。
2. ✅ **阅读量统计** → **首版不做**（后续可接 Plausible/Umami 或 Vercel KV）。
3. ✅ **内容 frontmatter 契约** → 已定义于 `design-doc.md` v1.1 第五节（Post/Project/Collection 字段、必填/选填、slug 规则）。
> 实现期新增的未决项请在此追加。当前无开放项。

---

## 🔁 交接日志（始终保留，只追加）
> 每完成一个工作单元、或一次会话结束前，追加一条。重点是写清「下一个 agent 从哪继续」。
- `2026-06-07 · Opus 4.8` — **做了**：探查目录（仅 design-doc.md + mockups.html，非 git 仓库，无代码），通读 design-doc v1.0 全 291 行，扫 mockups 确认 5 页；评分 heavy(11/12)；生成本文档；对「DB 后台 vs MDX+Git」做对抗验证，结论存疑提为最高杠杆待决策。 ｜ **验证**：行号引用实读、文件清单 `ls` 核对、页面数 grep 核对。 ｜ **续接点**：先请用户拍板 4 项待决策。
- `2026-06-07 · Opus 4.8` — **做了**：用户拍板 4 项选型——CMS=MDX+Git、评论=Giscus、搜索=构建期本地索引、图片=/public；据此把架构从 DB 后台瘦身为纯前端 SSG，砍掉 prisma/admin/api/auth/Cloudinary；重评分 11→7(standard，保留阶段/风险段)；更新计划/受影响文件/阶段/风险/对抗验证结论/待解问题。 ｜ **验证**：决策来自用户 AskUserQuestion 明确选择；design-doc 受影响段落已在背景里标注「以本文档为准」。 ｜ **续接点**：进入 Phase 0b spec 收口。
- `2026-06-07 · Opus 4.8` — **做了**：① 用户再定两项：联系表单=Formspree、阅读量=首版不做。② 完成 Phase 0 spec 收口，并把 `design-doc.md` 升级到 **v1.1**（单一事实源）：加版本变更说明；2.2 后台管理→内容工作流；技术选型后端→无后端栈；**第五节数据库模型→内容 frontmatter 契约**（Post/Project/Collection 字段级 spec + slug 规则）；2.1 补「收藏夹/联系我」字段级页规格；第八节开发阶段、第九节目录结构、第十节安全全部校准；第十一节待决策→已决策表。③ 工作流文档勾掉 Phase 0，待解问题 1-3 全部 resolved。 ｜ **验证**：所有 Edit 均成功落盘；design-doc 行号引用以编辑前实读内容为准（编辑后行号已变，下个 agent 若引用请重新核对）。design-doc 第三节 IA 的 `/admin` 子树已一并删除。 ｜ **续接点**：**开 Phase 1**——`npx create-next-app@14`（TS/Tailwind/App Router）+ shadcn/ui + MDX 管线（gray-matter + Zod 校验 frontmatter）+ Navbar/Footer + 首页/关于/联系静态页 + 亮暗模式。内容契约见 design-doc v1.1 第五节。
- `2026-06-07 · Opus 4.8` — **做了**：完成 **Phase 1 基础架构**。① `create-next-app@14`（TS/Tailwind/ESLint/App Router/src 目录/@别名），经临时子目录上移到根；② 装 next-themes/gray-matter/zod/clsx/tailwind-merge/cva/lucide-react/@radix-ui/react-slot/tailwindcss-animate；③ Tailwind 配 darkMode:class + shadcn token + 品牌色(蓝#3B82F6/紫#8B5CF6) + Inter/JetBrains Mono 字体变量；globals.css 写 shadcn 亮/暗 CSS 变量；④ 组件：theme-provider、mode-toggle、ui/button、layout/navbar（响应式+移动菜单）、layout/footer、icons(内联 Github)、coming-soon；⑤ `src/lib/{utils,site,posts}.ts`——posts.ts 用 gray-matter+Zod 校验 frontmatter；⑥ `content/`：示例 `posts/hello-world.mdx` + `projects.ts` + `collections.ts`；⑦ 页面：首页(Hero+最新文章读 getAllPosts)、about、contact(Formspree 表单 client 组件)、blog/projects/collections 占位页；⑧ layout.tsx 接 ThemeProvider+Navbar+Footer，metadata 模板。 ｜ **验证**：`npm run build` 全绿，10 路由静态预渲染（首页 ○ 证明构建期读 MDX+Zod 通过）；`npm run dev` 起站，`/ /about /contact /blog /projects /collections` 全 200，首页含 Hero/最新文章/示例文章标题。 ｜ **续接点**：开 **Phase 2 博客核心**——文章详情页(next-mdx-remote + Shiki/rehype-pretty-code 渲染正文与代码高亮 + 目录)、把 blog 占位页换成真实列表(分类/标签/分页)、构建期搜索索引。读取层 `getAllPosts/getPostBySlug` 已就绪。**注意**：当前页面在 `src/app/` 直接放，**未用 design-doc 第九节的 `(site)` 路由组**——若 Phase 2 要引入路由组需一并迁移现有页面。**待补 TODO**（散落代码内）：`src/lib/site.ts` 的真实域名/GitHub/邮箱/Formspree ID、about 真实内容。脚手架遗留 `src/app/fonts/`(Geist) 已不用，可删。 ｜ **环境坑提醒**：Bash 工具工作目录会跨调用保持——曾因先前 `cd node_modules/...` 导致 `npm run build` 跑到 lucide 目录；运行项目命令前确认在 `/d/ljm17/Desktop/aiproject/1_start`。
