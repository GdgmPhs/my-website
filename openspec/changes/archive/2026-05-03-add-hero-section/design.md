## Context

当前首页仍是脚手架默认内容，尚未建立个人品牌站需要的首屏信息层级，也未体现“科技感 + 亮/暗模式”的视觉方向。此次变更只覆盖首页 Hero Section、背景表现和主题切换，不涉及导航栏、后端 API 或额外交互动效。

项目当前技术栈为 React 19 + Vite 8 + TypeScript + Tailwind CSS v4，部署目标为 GitHub Pages，base path 为 `/my-website/`。现有实现较轻，适合优先采用低依赖、低复杂度的前端方案，以降低首屏性能风险。

## Goals / Non-Goals

**Goals:**
- 提供一个全屏高度的 Hero Section，集中展示姓名、职业和一句话介绍。
- 提供一个主要 CTA Button，将用户引导到项目展示区域。
- 使用 `CSS gradient + Canvas` 粒子层建立科技感背景。
- 支持亮色/暗色模式切换，并记住用户主题偏好。
- 控制首屏实现复杂度，尽量不引入额外重量级依赖。

**Non-Goals:**
- 不实现导航栏。
- 不实现后端 API。
- 不实现入场动画、滚动联动动画、鼠标跟随动画等额外动态效果。
- 不扩展到 Hero 之外的整站信息架构重构。

## Decisions

### 1. 使用拆分组件的结构组织 Hero
采用 `HeroSection`、`ThemeToggle`、`ParticleBackground` 三个独立组件来分离职责。

原因：
- `HeroSection` 聚焦文本与 CTA。
- `ThemeToggle` 聚焦主题状态与切换。
- `ParticleBackground` 聚焦 Canvas 绘制与降级逻辑。
- 这种结构更符合当前项目的 TypeScript 函数式组件约束，也便于后续按 Phase 渐进实现。

备选方案：
- 将所有逻辑写进 `App.tsx`。
未选原因：
- 会让主题、背景、Hero 文案耦合过深，不利于后续维护和扩展。

### 2. 使用 class-based theme，而不是运行时替换大量样式
主题切换采用根节点挂载主题 class 的方式，例如 `dark` class 配合 Tailwind 的 `dark:` 变体。

原因：
- 与 Tailwind CSS v4 的使用方式天然兼容。
- 主题切换范围清晰，避免在组件内部写过多条件样式。
- 更容易在首屏初始化时提前决定主题，降低闪烁风险。

备选方案：
- 使用 React state 在组件树内部层层传递主题。
未选原因：
- 会让主题样式判断分散在多个组件中，增加维护成本。

### 3. 背景底层使用 CSS gradient，粒子层使用轻量 Canvas
背景采用双层实现：底层由 CSS gradient 提供稳定视觉基底，上层由 `canvas` 提供少量粒子漂浮。

原因：
- CSS gradient 成本低、可控性高，即使 Canvas 失败也能保证 Hero 可用。
- 自实现轻量 Canvas 比引入重量级粒子库更有利于控制 bundle 体积和首屏性能。
- 该方案符合“允许轻微粒子漂浮，但不做额外交互动画”的边界。

备选方案：
- 引入第三方粒子库，例如 `tsParticles`。
未选原因：
- 依赖体积和配置复杂度更高，对当前简单首页不划算。

### 4. 为 reduced motion 和 Canvas 失败准备降级路径
当检测到 `prefers-reduced-motion` 或 Canvas 不可用时，粒子层直接关闭或显著弱化，只保留静态 gradient 背景。

原因：
- 满足可访问性和性能稳态要求。
- 避免在低性能设备或受限环境下影响首屏加载与阅读体验。

备选方案：
- 无条件启用粒子层。
未选原因：
- 会增加移动端性能波动，也不利于 reduced motion 用户体验。

### 5. CTA 第一阶段使用锚点跳转
CTA 优先使用页面内锚点跳转到项目展示区域，例如 `#projects`。

原因：
- 实现轻量，不需要额外路由逻辑。
- 与单页个人品牌站的第一阶段目标一致。

备选方案：
- 提前引入 router 或单独项目页。
未选原因：
- 会扩大本次变更范围，偏离当前 proposal。

## Risks / Trade-offs

- [Risk] Canvas 粒子在移动端带来额外渲染开销 → Mitigation：限制粒子数量、降低刷新复杂度、在 reduced motion 或低能力环境下降级。
- [Risk] 亮色模式下科技感背景容易影响文字对比度 → Mitigation：为亮/暗两套主题分别定义背景和前景 token，优先保证可读性。
- [Risk] 首屏主题初始化出现闪烁 → Mitigation：尽量在应用挂载早期确定主题，并将默认主题与系统偏好回退逻辑写清楚。
- [Risk] 项目展示区域尚未实现，CTA 目标可能暂时为空 → Mitigation：保留安全退化行为，避免点击时报错。

## Migration Plan

1. 先替换默认首页占位内容，引入 Hero 的基础结构与文案区域。
2. 增加主题切换逻辑与主题样式 token。
3. 接入 Canvas 粒子背景，并实现 reduced motion / Canvas 失败时的降级。
4. 将 CTA 与项目展示锚点对接。
5. 本地验证亮/暗模式、响应式显示和首屏稳定性后再发布。

回滚策略：
- 如果粒子层或主题切换引发可用性问题，可先回退到纯静态 gradient Hero，保留文本与 CTA 主流程。

## Open Questions

- 已确认正式文案为“张三 / Frontend Engineer / 我专注于构建高性能、注重体验的现代 Web 产品。”。
