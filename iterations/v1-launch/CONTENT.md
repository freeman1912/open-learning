# Open Learning CONTENT v1-launch

> 文件位置：`iterations/v1-launch/CONTENT.md`
> 配合 `README.md`、`RESEARCH.md`、`DESIGN.md`、`ARCHITECTURE.md` 和 `PRD.md` 阅读。
> 本文件定义首版每个页面的内容来源：哪些直接写死，哪些让 AI 按要求生成，哪些来自结构化数据。

## 模式说明

- `[COPY]`：直接文案，AI 原样使用。
- `[PROMPT]`：生成要求，AI 在实现页面时按要求生成。
- `[DATA]`：来自结构化内容，如 `src/content/learning-paths/*.mdx`。

## 全局内容

### 站点元信息

- **站点标题** `[COPY]`
  > Open Learning

- **SEO title 模板** `[COPY]`
  > `{页面标题} - Open Learning`

- **默认 meta description** `[PROMPT]`
  - 生成 70-100 字中文描述。
  - 必须强调：真实学习路径、可执行步骤、可靠资源、前人经验。
  - 避免写成“资源导航”“课程大全”“AI 学习平台”。

- **默认一句话定位** `[COPY]`
  > Open Learning 是一个由真实学习者共同维护的开放学习路径地图。

- **核心说明** `[COPY]`
  > 这里不追求收录最多资源，而是展示可靠的人如何学习一个领域：他们怎么开始、用了什么资源、做了哪些任务、产出了什么结果，以及后来者如何照着走并改造成自己的路径。

### 全局按钮文案

- **进入 AI 学习** `[COPY]`
  > 进入 AI 学习

- **查看学习路径** `[COPY]`
  > 查看学习路径

- **贡献你的路径** `[COPY]`
  > 贡献你的学习路径

- **查看资源节点** `[COPY]`
  > 查看资源节点

### 全局空状态

- **无路径结果** `[COPY]`
  > 还没有匹配的学习路径。你可以调整筛选条件，或提交一条你认为值得参考的路径。

- **无资源结果** `[COPY]`
  > 没找到对应资源。这里的资源只作为路径节点存在，不追求链接数量。

## 页面 1：首页 `/`

### Hero 区

- **主标题** `[COPY]`
  > 跟着真实的人，学会一个领域

- **副文案** `[COPY]`
  > Open Learning 收集的不是一堆链接，而是可照搬、可调整、可复现的学习路径。先看前人怎么学，再走出自己的路线。

- **主 CTA** `[COPY]`
  > 进入 AI 学习

- **次 CTA** `[COPY]`
  > 了解如何贡献

### 核心价值区

- **价值点 1** `[COPY]`
  > 真实路径，而不是链接墙

- **价值点 1 说明** `[COPY]`
  > 每条路径都要说明目标、起点、步骤、资源、任务和产出。

- **价值点 2** `[COPY]`
  > 可以照搬，也可以改造

- **价值点 2 说明** `[COPY]`
  > 好的学习路径不是标准答案，而是一个可靠的人留下的走法。

- **价值点 3** `[COPY]`
  > 资源服务于行动

- **价值点 3 说明** `[COPY]`
  > 资源不是终点。每个资源都应该回答：什么时候用、怎么用、用完要做什么。

### 领域入口区

- **领域卡片数据** `[DATA]`
  - 数据源：`src/content/domains/`
  - v1 至少包含：`ai-learning`
  - 显示字段：`name`、`summary`、`status`、`featuredPathSlugs`、`featuredResourceSlugs`

### 最新学习路径区

- **学习路径卡片** `[DATA]`
  - 数据源：`src/content/learning-paths/`
  - 默认显示 AI 学习领域下 3-5 条路径。
  - 每张卡片显示：标题、作者、适合起点、预计时间、可复制程度、目标产出。

## 页面 2：领域入口 `/domains`

### 页面标题

- **标题** `[COPY]`
  > 选择一个学习领域

- **说明** `[COPY]`
  > 每个领域都从少量真实学习路径开始，而不是一次性铺满资源。路径成熟后，再逐步补充资源节点和贡献者经验。

### 领域列表

- **领域数据** `[DATA]`
  - 数据源：`src/content/domains/`
  - v1 显示 AI 学习。
  - 未来领域可以包括：个人知识管理、中国古典与文献阅读、写作、编程等。

## 页面 3：AI 学习领域页 `/domains/ai-learning`

### 领域概览

- **标题** `[DATA]`
  - 来自 `src/content/domains/ai-learning.md` 的 `name`

- **领域说明** `[PROMPT]`
  - 生成 100-150 字。
  - 说明 AI 学习为什么容易迷路：课程多、工具多、概念变化快。
  - 强调本页优先提供真实学习路径，而不是资源堆叠。

### 推荐路径区

- **路径列表** `[DATA]`
  - 数据源：`src/content/learning-paths/`
  - 过滤：`domainSlug: ai-learning`
  - 排序：`featured` 优先，其次按 `updatedAt` 倒序。
  - 首版至少准备 3 条：
    - 从零开始使用 AI 完成真实任务
    - 面向创作者的 AI 学习路径
    - 面向产品/开发实践者的 AI 学习路径

### 资源节点区

- **资源列表** `[DATA]`
  - 数据源：`src/content/resources/`
  - 只展示与推荐路径关联的资源。
  - 页面文案要明确：资源是路径节点，不是独立资源库。

## 页面 4：学习路径列表 `/domains/[domain]/paths`

### 页面标题

- **标题** `[PROMPT]`
  - 格式：`{领域名} 的真实学习路径`
  - 例如：`AI 学习的真实学习路径`

### 筛选项

- **筛选数据** `[DATA]`
  - 字段来源：`LearningPath`
  - 筛选维度：适合起点、预计时间、难度、可复制程度、作者身份。

### 路径卡片

- **卡片数据** `[DATA]`
  - 数据源：`src/content/learning-paths/`
  - 显示字段：
    - `title`
    - `subtitle`
    - `authorSlug`
    - `targetLearner`
    - `startingPoint`
    - `goal`
    - `estimatedTime`
    - `copyability`
    - `outcomes`

## 页面 5：学习路径详情 `/domains/[domain]/paths/[path]`

### 路径头部

- **标题、副标题、作者、目标用户** `[DATA]`
  - 来自对应 `LearningPath` frontmatter。

- **路径可信说明** `[DATA]`
  - 字段：`authorCredibility`
  - 说明这条路径来自谁，基于什么经验，不要匿名权威感。

### 路径摘要

- **适合谁** `[DATA]`
  - 字段：`targetLearner`

- **起点要求** `[DATA]`
  - 字段：`startingPoint`、`prerequisites`

- **最终目标** `[DATA]`
  - 字段：`goal`

- **预计产出** `[DATA]`
  - 字段：`outcomes`

### 步骤区

- **路径步骤** `[DATA]`
  - 数据源：`steps`
  - 每一步必须显示：
    - 为什么做
    - 具体怎么做
    - 使用资源
    - 实践任务
    - 交付产出
    - 检查标准
    - 常见坑

### 改造建议区

- **如何变成自己的路径** `[DATA]`
  - 字段：`adaptationAdvice`
  - 说明哪些步骤可以替换，哪些最好不要跳过。

### 关联资源区

- **资源节点** `[DATA]`
  - 数据源：`resources`
  - 只展示此路径用到的资源。
  - 强调资源服务于路径。

## 页面 6：资源列表 `/domains/[domain]/resources`

### 页面说明

- **标题** `[COPY]`
  > 资源节点

- **说明** `[COPY]`
  > 这些资源不是为了收录而收录。它们被放在这里，是因为至少出现在一条真实学习路径中。

### 资源数据

- **资源卡片** `[DATA]`
  - 数据源：`src/content/resources/`
  - 显示字段：标题、形式、语言、费用、可信理由、关联路径。

## 页面 7：资源详情 `/domains/[domain]/resources/[resource]`

### 资源概览

- **基础信息** `[DATA]`
  - 字段：`title`、`url`、`format`、`language`、`cost`、`stage`

### 为什么收录

- **可信理由** `[DATA]`
  - 字段：`trustReason`

### 如何使用

- **使用建议** `[DATA]`
  - 字段：`bestUsedFor`、`notGoodFor`、`curatorNote`

### 出现在哪些路径里

- **关联路径** `[DATA]`
  - 字段：`relatedPathSlugs`
  - 这是资源详情页最重要的部分之一。

## 页面 8：贡献页 `/contribute`

### 页面定位

- **标题** `[COPY]`
  > 把你的学习路径留给后来者

- **副文案** `[COPY]`
  > 如果你真的学过一个领域，你的经验可能比一串资源链接更有价值。Open Learning 希望帮你把隐性的学习过程沉淀成别人可以照着做的路径。

### 贡献类型

- **贡献类型列表** `[COPY]`
  > 提交学习路径 / 改进已有路径 / 推荐资源节点 / 修正错误 / 提名新领域

### 学习路径投稿模板

- **模板问题** `[COPY]`
  > 你要帮助谁学习这个领域？
  > 这个人的起点是什么？
  > 你当时为什么这样学？
  > 如果让别人照搬，你建议按什么顺序做？
  > 每一步要用什么资源？
  > 每一步要完成什么任务？
  > 做完以后应该产出什么东西？
  > 哪些坑你踩过？
  > 哪些地方可以自由调整？
  > 哪些地方最好不要跳过？
  > 如果只给新手 7 天，你会让他先做什么？

### GitHub 入口

- **Issue 模板链接** `[DATA]`
  - 数据源：GitHub issue template URL，后续实现时配置。
  - v1 可以先用占位链接。

## 页面 9：关于页 `/about`

### 愿景说明

- **标题** `[COPY]`
  > 为什么做 Open Learning

- **正文** `[PROMPT]`
  - 生成 300-500 字。
  - 必须包含：
    - 资源聚合已经很多。
    - 真正稀缺的是人的学习过程。
    - Open Learning 希望让认真学习过的人把路径留下来。
    - 路径不一定只来自专家；只要诚实说明起点、经验边界和适用对象，就可能对更早阶段的人有价值。
    - 后来者可以照搬、调整、创造自己的学习计划。
  - 语气克制、真诚，不要创业口号。

### 边界说明

- **会做什么** `[COPY]`
  > 真实学习路径、可靠资源节点、行动任务、贡献者经验、可复现的学习方法。

- **不做什么** `[COPY]`
  > 不做课程售卖，不做广告流量站，不做泛泛资源大全，不把 AI 生成内容当作核心卖点。

## 样例数据骨架

### `src/content/domains/ai-learning.md`

```md
---
slug: ai-learning
name: AI 学习
summary: 从真实任务出发学习 AI，而不是先陷入概念、课程和工具列表。
status: active
featuredPathSlugs:
  - ai-learning-from-zero
featuredResourceSlugs: []
tags:
  - AI
  - 实战
  - 自学
curators:
  - founder
updatedAt: 2026-06-13
---
```

### `src/content/learning-paths/ai-learning-from-zero.mdx`

```mdx
---
slug: ai-learning-from-zero
domainSlug: ai-learning
title: 从零开始，用 AI 完成一个真实任务
subtitle: 先不要系统学完所有概念，先用 AI 做出一个具体东西。
authorSlug: founder
authorRole: 项目创建者 / AI 学习实践者
authorCredibility: 作者不是 AI 领域专家，而是一个持续使用 AI 工具学习和实践的自学者。此路径的价值不在于权威结论，而在于记录一个非专家如何从真实任务出发逐步建立 AI 使用能力。
targetLearner: 完全不知道如何开始学习 AI，或只零散用过 AI 工具、但还没有形成稳定实践方法的人。
startingPoint: 会使用电脑和浏览器，不需要编程基础。
goal: 用 AI 完成一个真实的小项目，并理解如何向 AI 提问、验证和迭代。
estimatedTime: 7 天
difficulty: beginner
copyability: copy-with-adjustment
prerequisites: []
outcomes:
  - 一个完成度可展示的小项目
  - 一套自己的 prompt 记录
  - 一份复盘笔记
createdAt: 2026-06-13
updatedAt: 2026-06-13
---
```

## 文案写作规则

- 不要把 Open Learning 写成“资源库”“导航站”“课程平台”。
- 优先使用“学习路径”“真实路径”“可以照着做”“资源节点”。
- 少用宏大词，避免“赋能”“颠覆”“全领域最全”。
- 强调人的经验，但不要神化专家。
- 学习路径不是标准答案，而是可复现的参考路线。
- 路径作者不一定必须是专家，但必须诚实说明自己的起点、经验边界和路径适用对象。
