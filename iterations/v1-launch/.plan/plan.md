# Build Open Learning v1 into a usable static site

> 文件位置：`iterations/v1-launch/.plan/plan.md`
> 配套 skill：first-flight-phases
> 本 plan 文档是稳定航图，状态跟踪在各 phase 文档（同目录的 `phases/NN-*.md`）里。

## 背景

Open Learning 的 First Flight spec 已完成，当前要从文档进入首版实现。v1 的重点不是资源库，而是把“真实学习路径”作为产品主轴落到页面、内容模型和交互中。用户已明确授权自动推进，不逐 phase 等待人工验收；本计划将以 AI 自测和 evidence 作为推进依据。

## 范围

**做：**

- 搭建 Astro 5 + TypeScript + Tailwind CSS v4 静态站。
- 实现 `Domain`、`LearningPath`、`Resource`、`Contributor` 内容模型和样例内容。
- 实现首页、AI 学习领域页、学习路径列表、学习路径详情、资源节点、贡献页、关于页。
- 实现基础搜索/筛选能力，并保证页面围绕 LearningPath first。
- 完成本地构建、基础可访问性和响应式自测。

**不做：**

- 不做用户系统、登录、收藏、评分、评论。
- 不接真实数据库、CMS、邮箱服务或 Cloudflare 账号。
- 不做多领域完整内容填充。
- 不把页面做成普通资源导航站或课程列表。

## 阶段总览

| #  | 阶段 slug | 一句话目标 | 状态 |
|----|---|---|---|
| 01 | scaffold-and-schema | 创建项目工程、基础样式和 Content Collections schema | completed |
| 02 | seed-content | 写入 AI 学习领域、真实学习路径、资源节点和贡献者样例内容 | completed |
| 03 | core-pages | 实现首页、领域页、路径列表和路径详情等核心页面 | completed |
| 04 | support-pages-and-search | 实现资源节点页、贡献页、关于页和搜索/筛选 | completed |
| 05 | polish-and-verify | 响应式、可访问性、视觉 polish、本地构建和浏览器验收 | completed |

## 关键决策

- **2026-06-13**：采用自验收推进，因为用户明确要求“丢下不管”，不逐 phase 等待人工验收。
- **2026-06-13**：页面和 schema 均以 `LearningPath` 为优先，避免 v1 退回普通资源库。
- **2026-06-13**：v1 先用静态内容和 GitHub 贡献入口，不引入账号、评论或数据库。
- **2026-06-13**：首版实现已完成并通过本地构建与浏览器验收；预览地址为 `http://localhost:4324/`。

## Open Questions

- [ ] 真实部署域名和 Cloudflare Pages 项目名暂未确定，phase 05 只做本地构建与部署准备说明。
- [ ] GitHub 仓库 URL 暂未确定，贡献页先使用占位链接和 Issue 模板结构。

## 关联

- 长期文档（项目根）：[README.md](../../../README.md) / [RESEARCH.md](../../../RESEARCH.md) / [DESIGN.md](../../../DESIGN.md) / [ARCHITECTURE.md](../../../ARCHITECTURE.md) / [AGENTS.md](../../../AGENTS.md)
- 当前迭代 PRD：[PRD.md](../PRD.md)
- 首版 CONTENT：[CONTENT.md](../CONTENT.md)
