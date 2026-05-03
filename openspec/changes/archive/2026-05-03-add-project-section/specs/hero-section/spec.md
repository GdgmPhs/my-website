## MODIFIED Requirements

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
