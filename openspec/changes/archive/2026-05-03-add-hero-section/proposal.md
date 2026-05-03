## Why

当前个人品牌站首页还是脚手架默认内容，无法体现个人身份、职业定位和作品入口，也不符合“科技感、支持亮/暗切换”的项目目标。现在先补齐首屏 Hero Section，可以尽快建立站点的第一视觉层级，并为后续项目展示区提供明确入口。

## What Changes

- 在首页新增全屏高度的 Hero Section，居中展示姓名、职业和一句话个人介绍。
- 在 Hero Section 中新增一个主要 CTA Button，用于跳转到项目展示区域。
- 为 Hero Section 增加“CSS gradient 底色 + Canvas 粒子层”的科技感背景表现。
- 为首页增加亮色/暗色模式切换能力，并确保 Hero 在两种主题下都保持可读性与视觉一致性。
- 为首屏内容建立基础的响应式规则，保证桌面端与移动端都能正确显示。

### Out-of-scope

- 不做额外动画效果（如入场动画、滚动联动动画、鼠标跟随动画）；仅允许背景 Canvas 粒子层使用轻微漂浮效果来维持科技感氛围。
- 不做导航栏。
- 不做任何后端 API。

## Capabilities

### New Capabilities

- `hero-section`: 定义首页首屏 Hero 的结构、文案展示、CTA 入口和响应式展示要求。
- `theme-toggle`: 定义亮色/暗色模式切换行为，以及 Hero 在不同主题下的视觉与可用性要求。

### Modified Capabilities

- 无

## Impact

- 受影响代码：`src/App.tsx`、首页相关组件、全局样式入口，以及后续可能新增的 `HeroSection`、`ThemeToggle`、Canvas 背景组件文件。
- 受影响行为：首页默认占位内容将被真实首屏内容替换，CTA 将引导用户跳转到项目展示区域。
- 对现有功能的影响：当前站点功能较少，主要影响是首页结构和视觉表现发生变化，不涉及现有业务逻辑回归风险，也不涉及 API 或数据结构兼容问题。
- 依赖与系统影响：预计可在现有 React + Vite + TypeScript + Tailwind CSS v4 技术栈内完成，优先不引入新的重量级依赖，以降低首屏性能风险。
