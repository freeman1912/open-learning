# Phase 04 — Support Pages and Search

**Status**: `completed`
**目标**: 实现资源节点、贡献页、关于页，以及基础搜索/筛选。
**前置**: Phase 03 完成。

## 验收判据

- `/domains/ai-learning/resources` 和资源详情页可访问，并把资源表达为“路径节点”。
- `/contribute` 展示学习路径投稿模板。
- `/about` 解释为什么不是资源库。
- 路径列表至少支持基本筛选或搜索体验。
- GitHub 链接无真实仓库时使用清晰占位说明。

## Tasks

- [x] 实现资源节点列表页。(src/pages/domains/[domain]/resources/index.astro:18, src/pages/domains/[domain]/resources/index.astro:22)
- [x] 实现资源详情页。(src/pages/domains/[domain]/resources/[resource].astro:33, src/pages/domains/[domain]/resources/[resource].astro:39, src/pages/domains/[domain]/resources/[resource].astro:51)
- [x] 实现贡献页和路径投稿模板。(src/pages/contribute.astro:23, src/pages/contribute.astro:53)
- [x] 实现关于页。(src/pages/about.astro:5, src/pages/about.astro:9, src/pages/about.astro:31)
- [x] 实现基础搜索/筛选。(src/pages/domains/[domain]/paths/index.astro:31, src/pages/domains/[domain]/paths/index.astro:55, src/pages/domains/[domain]/paths/index.astro:85)
- [x] 运行构建并记录结果。(`corepack pnpm build` passed 2026-06-13; generated 18 static pages)

## Notes

-
