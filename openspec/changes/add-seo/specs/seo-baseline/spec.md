## ADDED Requirements

### Requirement: 站点必须提供基础 SEO metadata
系统 MUST 为首页提供基础 SEO metadata，包括可读的 `title`、`meta description`、`author` 和 `application-name`。

#### Scenario: 首页加载时可读 metadata 已存在
- **GIVEN** 用户或搜索引擎访问首页文档
- **WHEN** 浏览器解析 `head`
- **THEN** 文档 MUST 包含非默认的 `title`
- **THEN** 文档 MUST 包含非空的 `meta description`
- **THEN** 文档 MUST 包含 `author` 和 `application-name`

#### Scenario: metadata 文案需要后续替换
- **GIVEN** 站点品牌文案未来需要调整
- **WHEN** 维护者更新站点基础 metadata 配置
- **THEN** 维护者 SHOULD 能在集中位置完成修改

### Requirement: 页面必须通过语义化 HTML 审查
系统 MUST 对首页现有结构进行语义化 HTML 审查，并保证主内容区域、标题层级和 section 标识对搜索引擎与辅助技术保持清晰。

#### Scenario: 首页主内容结构保持清晰
- **GIVEN** 首页已经渲染完成
- **WHEN** 搜索引擎或辅助技术解析页面结构
- **THEN** 页面 MUST 保持单一主内容入口
- **THEN** 各主要内容区 SHOULD 拥有清晰的 section 语义和可读名称

#### Scenario: 现有布局不因语义增强被破坏
- **GIVEN** 站点已经存在 Hero、项目区和联系区
- **WHEN** 语义化增强完成
- **THEN** 页面 MUST 不因语义调整出现结构性布局回归

### Requirement: 站点必须允许常规搜索引擎索引
系统 MUST 提供 `robots.txt`，明确允许 Google 等常规搜索引擎爬虫索引公开页面。

#### Scenario: 搜索引擎请求 robots 规则
- **GIVEN** 搜索引擎访问站点的 `robots.txt`
- **WHEN** 文件被返回
- **THEN** 文件 MUST 明确允许公开页面被抓取

#### Scenario: 基础索引规则不依赖生产域名
- **GIVEN** 站点当前部署在 GitHub Pages
- **WHEN** `robots.txt` 被维护
- **THEN** 规则 MUST 不依赖尚未明确配置的生产域名信息
