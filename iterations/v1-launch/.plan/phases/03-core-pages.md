# Phase 03 — Core Pages

**Status**: `completed`
**目标**: 实现以学习路径为核心的首页、领域页、路径列表和路径详情。
**前置**: Phase 02 完成。

## 验收判据

- `/` 可访问，第一屏明确表达“真实学习路径地图”。
- `/domains` 和 `/domains/ai-learning` 可访问，并优先展示学习路径。
- `/domains/ai-learning/paths` 可访问，展示路径卡片。
- `/domains/ai-learning/paths/[path]` 可访问，展示步骤、任务、产出、检查标准和改造建议。
- 页面不以资源数量作为核心卖点。

## Tasks

- [x] 实现基础 layout、导航和页脚。(src/layouts/BaseLayout.astro:18, src/components/SiteHeader.astro:11)
- [x] 实现首页。(src/pages/index.astro:23, src/pages/index.astro:78, src/pages/index.astro:87)
- [x] 实现领域入口和 AI 学习领域页。(src/pages/domains/index.astro:13, src/pages/domains/[domain]/index.astro:36, src/pages/domains/[domain]/index.astro:55)
- [x] 实现路径列表页。(src/pages/domains/[domain]/paths/index.astro:19, src/pages/domains/[domain]/paths/index.astro:23)
- [x] 实现路径详情页。(src/pages/domains/[domain]/paths/[path].astro:63, src/pages/domains/[domain]/paths/[path].astro:97, src/pages/domains/[domain]/paths/[path].astro:102)
- [x] 运行构建并记录结果。(`corepack pnpm build` passed 2026-06-13; generated clean routes such as `/domains/ai-learning/paths/ai-learning-from-zero/`)

## Notes

- 2026-06-13：Astro entry ids include `.md` / `.mdx`; public URLs use `entrySlug()` to strip extensions.
