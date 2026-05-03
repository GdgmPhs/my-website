# theme-toggle Specification

## Purpose
定义首页亮色/暗色主题切换、主题偏好持久化和首屏主题初始化体验要求。
## Requirements
### Requirement: 首页必须支持亮色与暗色模式切换
系统 MUST 提供亮色模式和暗色模式切换能力，并确保 Hero Section 在两种主题下都保持可读性和视觉一致性。

#### Scenario: 用户主动切换主题
- **GIVEN** 首页提供主题切换控件
- **WHEN** 用户切换当前主题
- **THEN** Hero Section 的背景、文字和 CTA MUST 同步切换到对应主题样式

#### Scenario: 主题切换后内容仍清晰可读
- **GIVEN** 用户已经切换到亮色模式或暗色模式
- **WHEN** Hero Section 渲染完成
- **THEN** 文字与背景 MUST 保持足够对比度
- **THEN** CTA MUST 在当前主题下保持可识别和可点击

### Requirement: 系统必须记住用户的主题偏好
系统 MUST 在用户主动切换主题后记住该偏好，并在用户后续访问时优先恢复。

#### Scenario: 已保存主题偏好时优先恢复
- **GIVEN** 用户此前已经主动选择过主题
- **WHEN** 用户重新打开首页
- **THEN** 系统 MUST 优先恢复用户上次保存的主题

#### Scenario: 未保存主题偏好时使用系统主题
- **GIVEN** 用户从未主动选择过主题
- **WHEN** 首页首次加载
- **THEN** 系统 MUST 根据 `prefers-color-scheme` 选择默认主题

### Requirement: 主题切换必须避免破坏首屏体验
系统 MUST 尽量避免因主题初始化导致的明显闪烁，并确保首屏可正常渲染。

#### Scenario: 首屏加载时主题初始化成功
- **GIVEN** 用户访问首页
- **WHEN** 页面初始化主题状态
- **THEN** Hero Section MUST 以单一确定主题完成首屏渲染

#### Scenario: 浏览器不支持主题偏好能力时安全退化
- **GIVEN** 浏览器不支持 `prefers-color-scheme` 或本地存储不可用
- **WHEN** 页面初始化主题状态
- **THEN** 系统 MUST 回退到默认主题
- **THEN** Hero Section MUST 继续正常显示
