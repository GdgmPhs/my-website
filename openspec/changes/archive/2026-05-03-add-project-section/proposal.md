## Why

当前个人品牌站虽然已经有 `Hero Section`、固定顶部导航和 `#projects` 锚点，但项目区仍然只是占位内容，无法真正承载个人作品展示，也不足以支撑用户通过 `Hero CTA` 或顶部导航深入了解代表性项目。现在补齐正式的项目展示区，可以让首页从“有结构”升级为“有内容”，进一步强化个人品牌表达和作品可见性。

## What Changes

- 在 `Hero Section` 下方实现正式的项目展示区，并继续使用 `#projects` 作为锚点。
- 使用卡片式布局展示项目内容，单个项目卡片包含：
  - 项目截图
  - 项目名称
  - 项目见解
  - GitHub 链接
- 首页最少展示 `4` 个项目卡片。
- 为项目卡片增加轻微的 hover 微交互效果，用于增强可浏览性和科技感。
- 将 `Hero Section` 的主要 `CTA Button` 继续指向 `#projects`，但目标从“占位区”升级为“正式项目展示区”。
- 为项目截图补齐符合项目约束的加载策略，例如 `lazy loading` 和适度的占位布局。

### Out-of-scope

- 不做项目详情页。
- 不做项目搜索功能。

## Capabilities

### New Capabilities

- `project-showcase`: 定义首页项目展示区的布局结构、项目卡片信息字段、项目数量下限、截图展示和 GitHub 外链入口。

### Modified Capabilities

- `hero-section`: 更新 Hero 主 CTA 的落点语义，使其指向正式项目展示区而不是临时占位内容。

## Impact

- 受影响代码：`src/App.tsx`、现有 `#projects` section、`Hero Section` CTA 接线，以及可能新增的 `ProjectSection` / `ProjectCard` 组件和项目内容配置文件。
- 受影响行为：顶部导航中的 `项目` 和 Hero 主 CTA 会继续跳到 `#projects`，但用户看到的目标内容会从简单占位升级为可浏览的项目卡片列表。
- 对现有功能的影响：需要确保新增项目区不会破坏当前的固定导航滚动偏移、亮色/暗色模式、粒子背景首屏表现和小屏布局稳定性。
- 资源与性能影响：项目截图会引入额外静态资源，需要控制图片尺寸、使用 `lazy loading`，并避免因为项目卡片和 hover 效果导致首页性能明显下降。
