# Phase 05 — Polish and Verify

**Status**: `completed`
**目标**: 完成视觉 polish、响应式、可访问性和本地验收，给用户一个可运行的首版网站。
**前置**: Phase 04 完成。

## 验收判据

- `pnpm build` 成功。
- 本地 dev server 可打开，核心页面无明显 console error。
- 桌面和移动视口下核心页面没有明显布局重叠。
- 页面视觉符合 Open Field Index：明亮、高对比、硬边框、酸绿色强调。
- 最终回复包含本地预览 URL、已完成内容和未接入的外部事项。

## Tasks

- [x] 完成响应式和视觉 polish。
- [x] 检查主要页面可访问性基础：语义标题、链接、焦点状态、颜色对比。
- [x] 跑生产构建。
- [x] 启动本地 dev server。
- [x] 使用浏览器检查核心页面。
- [x] 更新 phase 和 plan 状态。

## Notes

- 新增 `SiteFooter`，补齐全站页脚导航和项目定位说明。
- 修复全局 `a { color: inherit; }` 覆盖 Tailwind 文本色的问题，避免黑色主按钮出现黑字黑底。
- 将领域衍生页面标题从 `AI 学习 的真实学习路径` / `AI 学习 资源节点` 调整为 `AI 学习：真实学习路径` / `AI 学习：资源节点`。
- `corepack pnpm build` 通过：Astro check 0 errors / 0 warnings，生成 18 个静态页面。
- 本地 dev server 已启动并验证可访问：`http://localhost:4324/`。
- 浏览器检查覆盖 `/`、`/domains/ai-learning/`、`/domains/ai-learning/paths/`、`/domains/ai-learning/paths/ai-learning-from-zero/`、`/domains/ai-learning/resources/`、`/contribute/`、`/about/`：每页 1 个 `main`、无横向溢出、console error 为 0。
- 路径列表交互已验证：搜索“产品”收敛到 1 条路径，难度筛选 `intermediate` 收敛到 1 条路径。
- 验收截图保存于 `iterations/v1-launch/.plan/artifacts/home-desktop.png` 和 `iterations/v1-launch/.plan/artifacts/path-detail-desktop.png`。
