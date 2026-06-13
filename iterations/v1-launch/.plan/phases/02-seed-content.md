# Phase 02 — Seed Content

**Status**: `completed`
**目标**: 写入 v1 所需的 AI 学习领域、真实学习路径、资源节点和贡献者样例内容。
**前置**: Phase 01 完成。

## 验收判据

- `src/content/domains/ai-learning.md` 存在且能被 schema 校验。
- 至少 3 条 AI 学习路径存在，其中 1 条明确标注“非专家但认真实践者”的经验边界。
- 至少 8 个资源节点存在，并关联到学习路径。
- 至少 1 个 contributor 存在，并能被路径引用。
- 内容不把 Open Learning 表达成资源库或课程平台。

## Tasks

- [x] 创建 AI 学习领域内容。(src/content/domains/ai-learning.md:3, src/content/domains/ai-learning.md:6, src/content/domains/ai-learning.md:20)
- [x] 创建贡献者内容。(src/content/contributors/founder.md:3, src/content/contributors/founder.md:12)
- [x] 创建 3 条真实学习路径 MDX。(src/content/learning-paths/ai-learning-from-zero.mdx:4, src/content/learning-paths/ai-creator-workflow.mdx:4, src/content/learning-paths/ai-product-builder.mdx:4)
- [x] 创建资源节点内容并关联路径。(src/content/resources/chatgpt.md:1, src/content/resources/openai-docs.md:1, src/content/resources/anthropic-prompt-library.md:1, src/content/resources/cursor.md:1)
- [x] 运行内容 schema 校验或构建并记录结果。(`corepack pnpm build` passed 2026-06-13 after removing reserved `slug` fields from schema)

## Notes

- 2026-06-13：Astro 5 将 content entry `slug` 作为保留字段处理，因此 schema 使用 entry id 作为稳定 slug，frontmatter 中的 `slug` 仅保留为人工可读信息。
