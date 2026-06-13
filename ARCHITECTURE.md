# Open Learning ARCHITECTURE

> 文件位置：项目根目录 `ARCHITECTURE.md`
> 配合 `README.md`、`RESEARCH.md`、`DESIGN.md` 和 `iterations/v1-launch/PRD.md` 阅读。

## 1. 技术栈一句话

Open Learning 使用 Astro 5 + TypeScript + Tailwind CSS v4 + Astro Content Collections + Pagefind + Cloudflare Pages 构建，首版作为静态内容站运行，但内容模型按未来可迁移到用户系统、评论、评分和路径投稿系统来设计。

## 2. 决策原因

Open Learning v1 的核心不是实时互动，而是高质量内容结构：领域、真实学习路径、路径步骤、资源节点、行动任务和贡献者说明。

因此首版不需要一开始就上完整数据库和用户系统。Astro 静态站更适合：

- 内容开源放在仓库里，方便 GitHub PR 贡献。
- 每条学习路径都可以用 MDX 写得像一篇可执行手册。
- Content Collections 可以给内容加 schema，避免后期内容散掉。
- Pagefind 可以做静态搜索，不需要后端。
- Cloudflare Pages 适合静态部署，后期可升级 Pages Functions / Workers / D1。

关键原则：

**v1 静态优先，但 schema 必须像未来数据库一样设计。**

## 3. 核心技术栈

### Framework

- Astro 5
- 渲染模式：SSG 为主
- 路由：文件路由
- 交互：只在搜索、筛选、展开面板等地方使用少量 client island

### Language

- TypeScript
- Node.js 22 LTS
- 包管理器：pnpm

### UI 与样式

- Tailwind CSS v4
- Radix Primitives 用于必要的可访问交互组件
- lucide 图标用于按钮和状态图标
- 不使用默认 shadcn 视觉，但可参考其组件组织方式

设计 token 来自 `DESIGN.md`。后续可通过：

```bash
npx @google/design.md export --format css-tailwind DESIGN.md > src/styles/theme.css
```

导出为 Tailwind theme。

## 4. 内容模型

v1 不以 `Resource` 为中心，而以 `LearningPath` 为中心。

### Domain

学习领域。

字段预留：

- `slug`
- `name`
- `summary`
- `status`
- `featuredPathSlugs`
- `featuredResourceSlugs`
- `tags`
- `curators`
- `updatedAt`

### LearningPath

真实学习路径。Open Learning 的一级核心内容。

字段预留：

- `slug`
- `domainSlug`
- `title`
- `subtitle`
- `authorSlug`
- `authorRole`
- `authorCredibility`
- `targetLearner`
- `startingPoint`
- `goal`
- `estimatedTime`
- `difficulty`
- `copyability`
- `prerequisites`
- `outcomes`
- `steps`
- `resources`
- `reflection`
- `adaptationAdvice`
- `createdAt`
- `updatedAt`

`copyability` 用来标记这条路径是否适合直接照搬，例如：

- `copy-directly`：可以直接跟做。
- `copy-with-adjustment`：需要按个人目标调整。
- `reference-only`：更适合作为思路参考。

### PathStep

学习路径中的步骤。

字段预留：

- `title`
- `purpose`
- `instructions`
- `resourceSlugs`
- `task`
- `deliverable`
- `checkpoints`
- `estimatedTime`
- `commonMistakes`
- `nextStepHint`

每一步都必须回答：

- 这一步为什么做？
- 具体怎么做？
- 用哪些资源？
- 做完应该产出什么？
- 怎么判断自己做得还可以？

### Resource

资源只是路径节点，不是网站核心。

字段预留：

- `slug`
- `domainSlug`
- `title`
- `url`
- `format`
- `language`
- `cost`
- `stage`
- `summary`
- `trustReason`
- `bestUsedFor`
- `notGoodFor`
- `relatedPathSlugs`
- `curatorNote`
- `addedAt`
- `updatedAt`

### Contributor

贡献者 / 策展者 / 路径作者。

字段预留：

- `slug`
- `name`
- `role`
- `bio`
- `links`
- `domains`
- `contributionType`
- `featuredPathSlugs`

### PathSubmissionGuide

后期给厉害的人投稿用的“学习路径沉淀模板”。

这个不是普通表单，而是帮助贡献者把自己的经验讲清楚的结构。

模板问题包括：

- 你要帮助谁学习这个领域？
- 这个人起点是什么？
- 你当时为什么这样学？
- 如果让别人照搬，你建议按什么顺序做？
- 每一步要用什么资源？
- 每一步要完成什么任务？
- 做完以后应该产出什么东西？
- 哪些坑你踩过？
- 哪些地方可以自由调整？
- 哪些地方最好不要跳过？
- 如果只给新手 7 天，你会让他先做什么？

v1 可以先把它写在 `/contribute` 页面里，作为 GitHub Issue 模板。后期再变成正式投稿表单。

## 5. 内容目录建议

```txt
src/
  content/
    config.ts
    domains/
      ai-learning.md
    learning-paths/
      ai-learning-from-zero.mdx
      ai-product-builder-path.mdx
    resources/
      openai-docs.md
      fastai.md
    contributors/
      founder.md
    reference-sites/
      roadmap-sh.md
      class-central.md
```

## 6. 页面与路由

- `/`：首页，强调 Open Learning 是真实学习路径地图，不是资源库。
- `/domains`：领域入口。
- `/domains/[domain]`：领域页，优先展示学习路径，其次展示资源。
- `/domains/[domain]/paths`：该领域所有学习路径。
- `/domains/[domain]/paths/[path]`：学习路径详情页，v1 最核心页面。
- `/domains/[domain]/resources`：资源列表，作为辅助索引。
- `/domains/[domain]/resources/[resource]`：资源详情。
- `/contribute`：贡献说明 + 路径投稿模板 + GitHub Issue/PR 入口。
- `/about`：项目愿景与原则。
- `/research`：可选，展示部分参照系和项目判断。

## 7. 搜索与筛选

v1 使用 Pagefind 做静态搜索。

搜索范围包括：

- 学习路径标题
- 路径目标
- 路径步骤
- 资源标题
- 策展说明
- 贡献者名称

筛选维度：

- 领域
- 阶段
- 预计时间
- 适合起点
- 路径可复制程度
- 资源形式
- 语言
- 免费 / 付费

## 8. 贡献机制

v1 使用 GitHub Issue / PR。

建议准备这些 Issue 模板：

- 推荐资源
- 修正资源信息
- 提交学习路径
- 改进学习路径
- 提交领域建议
- 反馈页面问题

其中“提交学习路径”是最重要的模板，不要只问链接，而要引导贡献者沉淀路径。

后期可以升级为：

- GitHub Discussions + Giscus 评论
- Cloudflare D1 / Supabase 存储路径投稿
- 用户登录
- 路径收藏
- 路径评分
- 路径 fork / remix

## 9. 第三方服务

| 类型 | v1 选择 | 用途 |
|---|---|---|
| 搜索 | Pagefind | 静态站内搜索 |
| 分析 | Plausible 或 Umami | 观察路径浏览、资源点击、贡献入口点击 |
| 贡献 | GitHub Issues / PR | 收集资源、路径、修正建议 |
| 评论 | 暂不启用，预留 Giscus | 后期讨论路径 |
| 部署 | Cloudflare Pages | 静态部署与预览环境 |

## 10. 部署

- 平台：Cloudflare Pages
- DNS：Cloudflare
- CI/CD：GitHub 连接 Cloudflare Pages
- 分支策略：
  - `main` 自动部署 production
  - PR 自动生成 preview deploy

## 11. 性能目标

- Lighthouse Performance >= 95
- Lighthouse Accessibility >= 95
- LCP < 1.8s
- CLS < 0.05
- 首屏 JS < 40KB
- 搜索脚本只在需要搜索的页面加载

## 12. 后期动态化路径

v1 不做数据库，但预留迁移路径：

第一阶段：

- Astro 静态内容
- GitHub PR 贡献
- MDX + Content Collections

第二阶段：

- Giscus / GitHub Discussions
- 路径页面评论讨论
- 贡献者可围绕路径补充建议

第三阶段：

- Astro hybrid / SSR
- Cloudflare Pages Functions 或 Workers
- Cloudflare D1 / Supabase
- 用户系统、评分、收藏、路径投稿表单

关键迁移原则：

- `domainSlug`、`pathSlug`、`resourceSlug` 永久稳定。
- MDX frontmatter 字段要尽量接近未来数据库字段。
- 页面 URL 不因后期动态化而变化。

## 13. 开始写代码前的 checklist

- [ ] 创建 Astro 5 + TypeScript 项目。
- [ ] 配置 Tailwind CSS v4。
- [ ] 从 `DESIGN.md` 导出 theme tokens。
- [ ] 创建 Astro Content Collections schema。
- [ ] 先实现 `Domain`、`LearningPath`、`Resource`、`Contributor` 四类内容。
- [ ] 创建 v1 AI 学习领域的第一条真实学习路径。
- [ ] 配置 Pagefind 静态搜索。
- [ ] 配置 GitHub Issue 模板，尤其是“提交学习路径”模板。
- [ ] 连接 Cloudflare Pages。
