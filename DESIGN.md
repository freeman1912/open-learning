---
name: "Open Learning"
description: "Open Field Index: a bright, high-contrast, open-resource index with field-map structure, collector-index flavor, and action-first learning guidance."

colors:
  primary: "#101113"
  secondary: "#195F42"
  tertiary: "#355CFF"
  accent: "#D7FF38"
  highlight: "#FF6138"
  neutral: "#F6F5ED"
  surface: "#FFFEF8"
  border: "#101113"
  muted: "#646667"
  on-primary: "#FFFFFF"
  on-neutral: "#101113"
  success: "#195F42"
  warning: "#B7791F"
  error: "#C2410C"

typography:
  h1:
    fontFamily: "SF Pro Display, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 850
    lineHeight: "0.9"
    letterSpacing: "0"
  h2:
    fontFamily: "SF Pro Display, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: "1.12"
    letterSpacing: "0"
  h3:
    fontFamily: "SF Pro Display, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 760
    lineHeight: "1.2"
    letterSpacing: "0"
  body:
    fontFamily: "SF Pro Text, PingFang SC, Noto Sans SC, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.7"
    letterSpacing: "0"
  caption:
    fontFamily: "SFMono-Regular, Cascadia Mono, JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: "1.4"
    letterSpacing: "0.08em"

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px

rounded:
  none: 0
  sm: 8px
  md: 16px
  lg: 20px
  full: 9999px

elevation:
  none: "none"
  hard-sm: "4px 4px 0 #101113"
  hard-md: "8px 8px 0 #101113"
  soft: "0 18px 54px rgba(16,17,19,0.08)"

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    borderColor: "{colors.border}"
    rounded: "{rounded.full}"
    padding: "10px 18px"
    typography: "{typography.body}"
    shadow: "{elevation.hard-sm}"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    shadow: "2px 2px 0 #D7FF38"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    borderColor: "{colors.border}"
    rounded: "{rounded.full}"
    padding: "10px 18px"
    typography: "{typography.body}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-neutral}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
    shadow: "{elevation.hard-md}"
  resource-card:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.on-neutral}"
    borderColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  field-node:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-neutral}"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
    shadow: "{elevation.hard-sm}"
  input-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-neutral}"
    borderColor: "{colors.border}"
    rounded: "{rounded.full}"
    padding: "{spacing.sm} {spacing.md}"
  badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    borderColor: "{colors.border}"
    rounded: "{rounded.full}"
    padding: "4px 8px"
    typography: "{typography.caption}"
---

## Overview

Open Learning 的设计方向定为 **Open Field Index**：一个明亮、高对比、有开放资料地图感的资源聚合站。它结合“开放资料地图”的探索感和“收藏家索引”的视觉记忆点，既要清新亮丽，也要保留一点硬朗的开源气质。

这个网站不是普通知识库、不是课程售卖页，也不是紫蓝渐变的 AI 产品。它看起来应该像一个正在被认真维护的公共学习基础设施：有领域、有节点、有索引、有行动指南，也有可被贡献和修订的开放精神。

**核心视觉关键词：** 亮色网格 / 开放索引 / 酸绿色强调 / 硬朗边框 / 领域地图 / 行动导向。

## Colors

- **Primary `#101113`** —— 主文字、粗边框、主按钮、品牌标识。用于建立清晰、硬朗、可信的骨架。
- **Secondary `#195F42`** —— 辅助绿色，用于成功状态、贡献、学习生长感，不作为大面积背景。
- **Tertiary `#355CFF`** —— 少量蓝色，用于未来领域区分或链接状态，避免过量使用。
- **Accent `#D7FF38`** —— 关键记忆色。用于重点划线、品牌圆点、行动状态、AI 学习领域强调。
- **Highlight `#FF6138`** —— 少量警示或活动强调色，只用于重要提示，不和 accent 同时抢视觉中心。
- **Neutral `#F6F5ED`** —— 全站主背景。不是纯白，带轻微纸感和清新感。
- **Surface `#FFFEF8`** —— 卡片、节点和信息面板背景。
- **Border `#101113`** —— 关键组件使用深色硬边框，形成收藏索引的图形感。
- **Muted `#646667`** —— 辅助说明、元信息、弱文本。

领域扩展时保持同一套颜色系统。每个领域最多拥有一个小范围 accent 变体，但导航、布局、边框、按钮和资源详情结构必须保持一致。

## Typography

字体以系统 sans 为主，中文优先适配 `PingFang SC` / `Noto Sans SC`。Open Learning 的阅读内容多，正文必须清楚、稳定、可长时间阅读。

H1 使用极大、紧凑、强存在感的标题样式，建立第一屏的设计记忆点。正文不追求小字密度，中文行距保持在 1.7 左右。标签、路径、资源状态使用等宽字体，传达索引、协议和开源感。

不要使用花哨 display font，也不要依赖英文字体制造高级感。中文页面必须天然成立。

## Layout

整体布局使用 **bright grid + field map + index panel** 三种模式：

- **首页**：大标题 + 领域地图视觉锚。第一屏必须让用户感到这是一个有明确审美的开放资源索引，而不是普通导航页。
- **领域入口页**：使用领域卡片和节点结构。当前只上线 AI 学习，但预留其他领域。
- **领域首页**：保留统一品牌骨架，展示该领域的资源数量、阶段、精选资源和行动入口。
- **资源库页**：列表要清晰可扫读。筛选和标签服务于寻找资源，不做复杂 dashboard。
- **资源详情页**：行动指南是页面重点，位置和视觉层级高于普通元信息。

桌面端最大内容宽度约 1440px。移动端保留大标题、核心 CTA、领域入口、资源列表和行动指南；复杂地图节点可重排为纵向卡片。

## Elevation & Depth

阴影策略采用 **hard shadow + minimal soft shadow**。主要组件使用硬朗的 4px 或 8px offset shadow，形成收藏索引、开源贴纸和资料卡片的图形感。不要使用大面积柔和 SaaS 阴影，也不要使用 glow。

- `elevation.none` —— 正文、普通列表、导航。
- `elevation.hard-sm` —— 按钮、轻量节点、重点 badge。
- `elevation.hard-md` —— 领域地图节点、关键卡片、首页视觉模块。
- `elevation.soft` —— 仅用于需要轻微漂浮的地图节点，不作为主要风格。

## Shapes

整体圆角是中等圆角：按钮和 badge 使用 pill，卡片和节点使用 16-20px 圆角。边框必须明确，通常为 1.5-2px 深色边框。形状语言要清新、硬朗、有一点玩味，但不能变成幼稚可爱。

页面可以使用网格线、轨道线、节点圆、连接线作为结构图形。不要使用装饰性渐变球、玻璃拟态、赛博朋克光效或通用 AI 抽象图案。

## Components

### button-primary
用于每页最主要行动，比如“进入 AI 学习”“查看行动指南”。一个区块最多一个 primary button。按钮使用黑底、白字、酸绿色硬阴影。

### button-secondary
用于次级行动，比如“查看资源标准”“贡献资源”。白底、深色描边，不使用阴影或只使用很轻的 hover 反馈。

### field-node
用于首页地图、领域入口、贡献节点。节点必须包含短标题、说明和可选标签。节点是品牌视觉的一部分，不只是普通卡片。

### resource-card
用于资源列表。必须支持快速扫读：资源名、简短点评、阶段、形式、是否有行动指南。不要把资源卡片做成营销卡。

### action-guide
资源详情页的关键组件。必须突出“第一步做什么 / 练习任务 / 可交付产出 / 检查标准 / 搭配资源”。它是 Open Learning 区别于普通资源站的核心组件。

### badge
用于阶段、形式、语言、资源状态和领域状态。badge 可使用 accent，但一个卡片内不要堆太多。

### input-text
用于搜索和反馈表单。输入框保持 pill 或中圆角，边框清晰，focus 状态使用 accent outline。

## Do's and Don'ts

### Do's
- 使用统一的 Open Field Index 视觉系统贯穿所有领域。
- 让首页第一屏有强烈审美记忆点：大标题、网格、领域地图、酸绿色强调。
- 每个资源详情页都把行动指南做成高层级模块。
- 资源卡片优先可扫读，标签帮助用户判断阶段、形式、目标和行动状态。
- 保留开源气质：路径、版本、贡献、修订、协议感可以用等宽字体和结构化标签表达。
- 领域可以有小范围强调色，但不能换整体布局和品牌语言。

### Don'ts
- 不要做紫蓝渐变、发光、赛博朋克式 AI 风格。
- 不要做深色终端站，除非是某个小型模块或示例区域。
- 不要做普通 SaaS 卡片库，也不要把首页堆满圆角白卡。
- 不要使用 stock 学习照片、虚假人物插画或通用 3D AI 图标。
- 不要让不同领域看起来像不同网站。
- 不要把资源详情停留在“推荐理由”，必须落到行动指南。
- 不要使用 carousel、弹窗、自动播放视频或过度滚动动画。

---

## Motion & Animation

**Level:** 微到适度。

动效用于强化“索引被打开、节点被发现、行动被确认”的感觉，不做炫技。按钮 hover 可以有 150-180ms 的硬阴影位移；节点 hover 可以轻微上移或改变 accent；页面切换使用短 fade。地图节点可以有非常轻的初始错位进入，但必须支持 reduced motion。

**Typical scenes:**
- **Button hover:** hard shadow 从 4px 收到 2px，模拟按下感。
- **Field node hover:** 节点轻微 translateY(-2px)，边框或标签 accent 增强。
- **Filter changes:** 资源列表快速 fade/position transition。
- **Hero animation:** 可做节点依次出现，不做连续漂浮或循环光效。

## Responsiveness

**Approach:** mobile-first。

移动端规则：
- 首页大标题保持强识别，但字号按容器缩放到 44-56px。
- 领域地图改成纵向节点列表，保留中心领域标识。
- 导航 pills 可换行，不做复杂抽屉，除非页面空间不足。
- 资源库筛选折叠为顶部筛选区或底部抽屉。
- 资源详情页单栏展示，行动指南紧跟资源概览之后。

桌面端规则：
- 首页使用左右结构：左侧大标题和 CTA，右侧领域地图视觉。
- 资源库可使用筛选栏 + 列表结构，但不做过重后台感。
- 详情页可使用主内容 + 侧栏，但行动指南必须在主阅读流里。

## Accessibility

**WCAG target:** AA。

颜色对比必须优先于装饰效果。`primary #101113` 与 `on-primary #FFFFFF` 对比充足；`accent #D7FF38` 不直接承载小号白字。所有链接、按钮、筛选、反馈入口支持键盘访问。

关键要求：
- 所有图形节点有对应文本内容，不依赖视觉图形传达唯一信息。
- 资源标签不能只靠颜色区分，必须有文字。
- 支持 `prefers-reduced-motion`，关闭节点进入和 hover transform。
- 中文正文行距保持可读，避免密集小字。

## UI Framework Considerations

**Requirements:**
- 能高度自定义视觉 token，不被默认组件库审美绑住。
- 支持 accessible primitives，特别是按钮、表单、筛选、弹出层。
- 易于实现硬边框、hard shadow、field node、badge 和资源列表。
- 不依赖复杂动效库也能完成 v1。

**Candidate libraries:**
- **Radix Primitives + Tailwind CSS** —— 最适合保留自定义视觉，同时获得基础 a11y。
- **shadcn/ui** —— 可作为组件源码起点，但必须重写主题，避免默认 shadcn 卡片感。
- **Park UI** —— 可作为备选，如果希望 token 化更强。

最终技术选择留给 `ARCHITECTURE.md`。

## References & Inspiration

**Internal visual prototypes:**
- `designs/open-learning-directions/refined.html` —— 第二轮高级方向画廊。
- `designs/open-learning-directions/combined-open-field-index.html` —— 当前选定方向：01 Open Field + 04 Collector Index。

**Reference mood:**
- Are.na-like collection network: 知识收藏、连接、开放索引。
- Observable-like notebook: 资源详情页可以像公开学习 notebook 一样解释行动。
- Open-source protocol feel: 贡献、版本、修订和规则感。

**Selected direction:** Open Field Index. Use the combined prototype as the source of truth for visual mood, not the earlier knowledge-base mock.
