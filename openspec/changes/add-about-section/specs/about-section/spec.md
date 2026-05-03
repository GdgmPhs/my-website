## ADDED Requirements

### Requirement: 首页必须提供正式 About 区域
系统 MUST 在首页提供正式的 `About Section`，用于展示个人照片、简介和品牌标签。

#### Scenario: 首页按顺序展示 About 区域
- **GIVEN** 用户访问首页
- **WHEN** 首页主内容完成渲染
- **THEN** 用户 MUST 在 `Hero Section` 之后看到正式的 `About Section`
- **THEN** `About Section` MUST 在项目展示区之前出现

#### Scenario: 小屏设备上 About 区域仍可阅读
- **GIVEN** 用户使用窄屏移动设备访问首页
- **WHEN** `About Section` 渲染完成
- **THEN** 图片与文案 MUST 保持可读且不出现横向滚动

### Requirement: About 区域必须展示个人照片与三段简介
系统 MUST 在 About 区域中展示一张个人照片和 `3` 段简介文案。

#### Scenario: About 区域完整展示核心内容
- **GIVEN** `About Section` 已完成渲染
- **WHEN** 用户查看该区域
- **THEN** 用户 MUST 看到一张个人照片
- **THEN** 用户 MUST 看到 `3` 段简介文案

#### Scenario: 照片资源不可用时安全退化
- **GIVEN** 个人照片资源暂时不可用或加载失败
- **WHEN** `About Section` 渲染
- **THEN** 页面 MUST 保持布局稳定
- **THEN** 简介文案和品牌标签 MUST 继续可读

### Requirement: About 区域必须展示品牌标签
系统 MUST 在简介内容下方展示品牌标签 `AI胶己人`。

#### Scenario: 品牌标签在文案后可见
- **GIVEN** 用户浏览 About 区域
- **WHEN** 用户查看简介内容下方
- **THEN** 用户 MUST 看到 `AI胶己人` 品牌标签

### Requirement: About 区域图片必须满足基础性能约束
系统 MUST 为 About 区域图片提供稳定显示容器，并使用 `lazy loading`。

#### Scenario: 图片按 lazy loading 加载
- **GIVEN** 首页存在 About 区域人物图
- **WHEN** 浏览器处理图片资源加载
- **THEN** 该图片 MUST 使用 `lazy loading`

#### Scenario: 图片加载前布局稳定
- **GIVEN** 图片尚未加载完成
- **WHEN** About 区域已进入文档流
- **THEN** 页面 MUST 保持稳定布局，不出现明显跳动
