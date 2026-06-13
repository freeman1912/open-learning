# Phase 01 — Scaffold and Schema

**Status**: `completed`
**目标**: 创建 Astro 工程、基础样式系统和 Content Collections schema，让后续内容和页面有稳定骨架。
**前置**: First Flight spec 已完成。

## 验收判据

- 项目包含可运行的 Astro + TypeScript 基础工程。
- Tailwind v4 或等效 CSS token 基础已接入，能表达 Open Field Index 风格。
- `src/content/config.ts` 定义 `domains`、`learningPaths`、`resources`、`contributors` collections。
- `pnpm build` 至少能跑到无 schema 阻塞，若依赖安装失败则在 Notes 中记录 blocker。

## Tasks

- [x] 初始化 Astro 5 + TypeScript 项目结构。(package.json:6, astro.config.mjs:5, src/pages/index.astro:1)
- [x] 配置 package scripts、Astro config 和基础 TypeScript 配置。(package.json:6, astro.config.mjs:1, tsconfig.json:1)
- [x] 建立全局样式和设计 token 基础。(src/styles/global.css:3, src/styles/global.css:29, src/styles/global.css:54)
- [x] 定义 Astro Content Collections schema。(src/content/config.ts:20, src/content/config.ts:35, src/content/config.ts:49, src/content/config.ts:71, src/content/config.ts:99)
- [x] 运行初次构建或类型检查并记录结果。(`corepack pnpm build` passed 2026-06-13; only warned that empty content directories do not exist yet, to be resolved in Phase 02)

## Notes

- 用户已授权自动推进；本 phase 完成后不等待人工验收，使用自测 evidence 推进下一 phase。
- 2026-06-13：pnpm 11 需要显式允许 `esbuild` / `sharp` build scripts，已在 `pnpm-workspace.yaml` 配置并 `corepack pnpm rebuild` 通过。
