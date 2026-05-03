## 1. Phase 1 - Hero 结构与内容占位

- [x] 1.1 清理首页默认脚手架内容，保留适合个人品牌站首屏的页面骨架
- [x] 1.2 新建 `HeroSection` 组件，接入姓名、职业、一句话介绍的占位文案
- [x] 1.3 在 Hero 中加入主要 CTA Button，并将目标指向首页 `#projects`
- [x] 1.4 在首页补充 `#projects` 占位锚点，确保 CTA 可达
- [x] 1.5 自查 Hero 首屏布局在桌面端和移动端是否无横向滚动
- [x] 1.6 停止实现并等待用户 review Phase 1 结果

## 2. Phase 2 - 主题切换与视觉样式

- [x] 2.1 新建 `ThemeToggle` 组件，提供亮色/暗色模式切换入口
- [x] 2.2 为首页和 Hero 提取亮色/暗色主题所需的 Tailwind class 或样式 token
- [x] 2.3 实现主题偏好持久化，并在首次访问时回退到 `prefers-color-scheme`
- [x] 2.4 验证 Hero 文本、CTA 在亮色和暗色模式下的对比度与可读性
- [x] 2.5 停止实现并等待用户 review Phase 2 结果

## 3. Phase 3 - 粒子背景与降级策略

- [x] 3.1 新建 `ParticleBackground` 组件，实现轻量 `Canvas` 粒子漂浮背景
- [x] 3.2 将 `CSS gradient` 底层与 `Canvas` 粒子层叠加到 Hero 背景中
- [x] 3.3 为 `prefers-reduced-motion` 场景实现关闭或弱化粒子效果的降级逻辑
- [x] 3.4 为 `Canvas` 不可用场景验证静态 `gradient` 背景仍可正常显示
- [x] 3.5 检查移动端粒子数量与渲染开销，避免明显影响首屏体验
- [x] 3.6 停止实现并等待用户 review Phase 3 结果

## 4. Phase 4 - 文案替换与最终验证

- [x] 4.1 将占位姓名、职业和一句话介绍替换为用户提供的正式文案
- [x] 4.2 检查 `#projects` 锚点跳转、主题切换和粒子背景在本地联动是否正常
- [x] 4.3 运行构建与必要验证，确认首屏实现未破坏现有项目启动与打包
- [x] 4.4 总结最终变更并等待用户确认是否进入后续归档或扩展需求
