# Open Learning AGENTS

> 这是 Codex / Claude 进入本项目时的入口文档。开始开发前，请先读完本文件，再按文档地图读取其他 spec。

## 项目一句话

Open Learning 是一个由真实学习者共同维护的开放学习路径地图。它不追求收录最多资源，而是展示可靠的人如何学习一个领域：他们怎么开始、用了什么资源、做了哪些任务、产出了什么结果，以及后来者如何照着走并改造成自己的路径。

## 文档地图

长期文档：

| 文件 | 用途 |
|---|---|
| `README.md` | 项目 BRIEF 和原始项目种子 |
| `RESEARCH.md` | 参照系、差异化判断、为什么不能只做资源聚合 |
| `DESIGN.md` | Open Field Index 视觉与 UX 规范 |
| `ARCHITECTURE.md` | 技术栈、内容模型、路由、部署与后期迁移 |
| `AGENTS.md` | AI 入口文档和协作规则 |
| `CLAUDE.md` | 指向 AGENTS.md 的 Claude 入口 |

首版迭代文档：

| 文件 | 用途 |
|---|---|
| `iterations/v1-launch/PRD.md` | v1 功能、页面和信息架构 |
| `iterations/v1-launch/CONTENT.md` | v1 每个内容槽的来源和写法 |

注意：README 里早期仍有“资源探索网站”的表述；当前最新产品判断以 `RESEARCH.md`、`ARCHITECTURE.md`、`CONTENT.md` 为准：LearningPath first, Resource second。

## 当前核心判断

必须遵守：

1. Open Learning 不是资源库、导航站、课程平台。
2. 核心内容是 `LearningPath`，资源只是路径中的节点。
3. 每条学习路径都要说明作者是谁、经验边界是什么、适合谁照着做。
4. 路径作者不一定必须是专家，但必须诚实说明自己的起点、实践经验和适用对象。
5. 不要把“学习者案例”做成故事墙；它应该落成可执行、可复制、可改造的学习路径。
6. 首页、领域页、详情页都要优先展示路径，而不是资源数量。
7. 如果实现过程中发现页面又变成链接墙，必须停下来调整。

## 技术栈

使用 `ARCHITECTURE.md` 中定义的栈：

- Astro 5
- TypeScript
- Tailwind CSS v4
- Astro Content Collections
- Pagefind
- Cloudflare Pages
- Radix Primitives 用于必要的可访问交互
- lucide 用于图标

不要擅自引入未在 `ARCHITECTURE.md` 中列出的新框架、UI 库、数据库或认证系统。确实需要时，先更新 architecture 再实现。

## 内容模型优先级

实现时优先围绕这些实体：

1. `LearningPath`
2. `PathStep`
3. `Domain`
4. `Contributor`
5. `Resource`

`Resource` 不能成为核心入口。资源列表页可以存在，但应被命名和表达为“资源节点”。

## 页面实现优先级

v1 推荐顺序：

1. 内容 schema：`Domain`、`LearningPath`、`PathStep`、`Resource`、`Contributor`
2. 首页 `/`
3. AI 学习领域页 `/domains/ai-learning`
4. 学习路径列表 `/domains/[domain]/paths`
5. 学习路径详情 `/domains/[domain]/paths/[path]`
6. 资源节点列表和详情
7. 贡献页 `/contribute`
8. 关于页 `/about`
9. 搜索和筛选

## 设计规则

必须遵守 `DESIGN.md`：

- 使用 Open Field Index 风格。
- 明亮、清新、高对比、硬边框、酸绿色强调。
- 不要紫蓝 AI 渐变。
- 不要深色终端风。
- 不要普通 SaaS 卡片库。
- 不要 stock 学习照片、虚假人物插画或通用 3D AI 图标。
- 不同领域保持统一网站风格。

组件要服务于扫描和行动：路径卡片、步骤块、资源节点、贡献入口，都要清楚告诉用户下一步做什么。

## 内容规则

遵守 `iterations/v1-launch/CONTENT.md`：

- `[COPY]` 原样使用。
- `[PROMPT]` 按要求生成，但不得偏离 DESIGN voice 和产品边界。
- `[DATA]` 从指定 Content Collections 读取。

文案禁忌：

- 不要把项目写成“资源库”“导航站”“课程大全”。
- 少用“赋能”“颠覆”“全领域最全”等空泛词。
- 强调人的经验，但不要神化专家。
- 强调可复现路径，而不是成功故事。

## 贡献机制

v1 使用 GitHub Issue / PR。最重要的模板是“提交学习路径”。

投稿模板必须引导贡献者回答：

- 你要帮助谁学习这个领域？
- 这个人的起点是什么？
- 你当时为什么这样学？
- 如果让别人照搬，你建议按什么顺序做？
- 每一步要用什么资源？
- 每一步要完成什么任务？
- 做完以后应该产出什么？
- 哪些坑你踩过？
- 哪些地方可以自由调整？
- 哪些地方最好不要跳过？

## 开发前检查

开始写代码前确认：

- 已创建 Astro 5 + TypeScript 项目。
- 已配置 Tailwind CSS v4。
- 已从 `DESIGN.md` 导出 theme tokens。
- 已创建 Astro Content Collections schema。
- 已准备 AI 学习领域的第一条真实学习路径样例。
- 已规划 GitHub Issue 模板，尤其是“提交学习路径”。

## 常用命令

```bash
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
npx @google/design.md export --format css-tailwind DESIGN.md > src/styles/theme.css
npx @google/design.md lint DESIGN.md
```

## Spec Sync

这些文档是 source of truth。实现中发现方向变化时：

- 产品定位变化：更新 `README.md` / `RESEARCH.md`
- 页面结构变化：更新当前迭代 `PRD.md`
- 视觉变化：更新 `DESIGN.md`
- 技术栈变化：更新 `ARCHITECTURE.md`
- 内容槽变化：更新 `CONTENT.md`

新功能或新一轮大改动，不要直接改 v1 PRD；新建下一轮 `iterations/v{N}-{slug}/PRD.md`。

## 协作姿态

如果需求会让项目退回普通资源导航站，请停下来提醒用户。Open Learning 的核心是：真实学习路径、可执行步骤、人的经验、资源节点。
