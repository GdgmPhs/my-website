# hero-section Specification

## Purpose
定义首页首屏 Hero Section 的布局、核心文案、项目入口 CTA 以及科技感背景表现要求。
## Requirements
### Requirement: 首页必须提供全屏 Hero Section
系统 MUST 在首页首屏提供一个全屏高度的 Hero Section，并在视觉中心区域展示个人姓名、职业和一句话个人介绍。

#### Scenario: 首屏正常展示核心信息
- **GIVEN** 用户首次访问首页
- **WHEN** 首页完成首屏渲染
- **THEN** 用户 MUST 在首屏可见区域内看到姓名、职业和一句话个人介绍
- **THEN** Hero Section MUST 占据至少一个视口高度

#### Scenario: 小屏设备上的信息仍可见
- **GIVEN** 用户使用窄屏移动设备访问首页
- **WHEN** Hero Section 渲染完成
- **THEN** 文本内容 MUST 保持在视口内可读，且不得出现横向滚动

### Requirement: Hero 必须提供项目入口 CTA
系统 MUST 在 `Hero Section` 中提供一个主要 `CTA Button`，并将用户引导到正式项目展示区。

#### Scenario: CTA 跳转到正式项目区
- **GIVEN** 首页已经提供正式的 `#projects` 项目展示区
- **WHEN** 用户点击 Hero 中的主要 `CTA Button`
- **THEN** 页面 MUST 跳转或平滑滚动到正式项目展示区

#### Scenario: 项目区暂时缺失时保持安全退化
- **GIVEN** 正式项目展示区暂时未完成渲染或目标锚点缺失
- **WHEN** 用户点击 Hero 中的主要 `CTA Button`
- **THEN** 系统 MUST 不发生报错或白屏
- **THEN** CTA 行为 MUST 保持可控的安全退化

### Requirement: Hero 必须使用科技感背景层
系统 MUST 为 Hero Section 提供“CSS gradient 底色 + Canvas 粒子层”的背景表现，以支持科技感视觉风格。

#### Scenario: 背景层按预期叠加
- **GIVEN** 首页加载 Hero Section
- **WHEN** 背景层完成渲染
- **THEN** Hero MUST 同时包含 CSS gradient 底层和 Canvas 粒子层
- **THEN** 文本和 CTA MUST 保持在背景之上且可读

#### Scenario: Canvas 不可用时降级
- **GIVEN** 用户设备或运行环境无法正常渲染 Canvas
- **WHEN** Hero Section 加载背景层
- **THEN** 系统 MUST 至少保留 CSS gradient 背景
- **THEN** Hero 的文字内容和 CTA MUST 继续可用

### Requirement: 粒子效果必须保持轻量
系统 MUST 将粒子效果限制为轻微漂浮背景效果，且不得引入额外的入场动画、滚动联动动画或交互驱动动画。

#### Scenario: 粒子效果仅表现为轻微漂浮
- **GIVEN** Hero 背景启用了 Canvas 粒子层
- **WHEN** 用户停留在首页首屏
- **THEN** 粒子层 MAY 进行轻微漂浮
- **THEN** 粒子层 MUST 不包含入场动画、滚动联动动画或鼠标跟随动画

#### Scenario: 用户偏好减少动态时自动降级
- **GIVEN** 用户系统启用了 reduced motion 偏好
- **WHEN** Hero 背景初始化粒子层
- **THEN** 系统 MUST 关闭或显著弱化粒子漂浮效果
- **THEN** Hero 的静态视觉层级 MUST 保持完整

