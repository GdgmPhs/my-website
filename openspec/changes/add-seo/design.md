## Context

当前站点已经具备 `Hero Section`、项目展示区、固定顶部导航和联系区占位，但 SEO 相关基础设施仍然比较薄弱。当前 `index.html` 只保留了默认 `title`，缺少 `meta description`，`html` 语言属性也仍然是 `en`；同时，虽然页面已经使用了 `main`、`section`、`header`、`nav` 等语义元素，但还没有经过一轮系统化审查，无法确认标题层级、区域标识和索引入口是否足够清晰。

本次变更只覆盖基础 SEO、语义化 HTML 审查和基础索引支持，不扩展到 `Open Graph`、`Twitter Card`、`sitemap.xml`、结构化数据或站长平台接入。

## Goals / Non-Goals

**Goals:**
- 为首页补齐站点级 `title`、`meta description` 和基础身份元信息。
- 将 `html lang` 调整为符合当前中文站点内容的语言设置。
- 审查并按需修正首页现有语义标签和标题层级。
- 新增 `robots.txt`，允许 Google 等常规搜索引擎索引公开页面。
- 为后续社交身份 metadata 扩展保留稳定接入位置。

**Non-Goals:**
- 不做 `sitemap.xml`
- 不做 `Open Graph`、`Twitter Card` 或分享图
- 不做 `JSON-LD`
- 不做 Search Console / Bing Webmaster 接入

## Decisions

### 1. 站点 metadata 使用 Vite env 统一管理
基础 SEO 文案通过 `.env` 中的 `VITE_` 变量集中管理，并在 `index.html` 中通过 Vite HTML 替换语法注入。

原因：
- `title`、`description`、`author` 这类站点级信息不应散落在多个文件中。
- 方便后续在运行时代码中复用同一组 metadata，而不必再次硬编码。
- 与当前 Vite 项目结构兼容，不需要引入额外 head 管理库。

备选方案：
- 直接把文案硬编码到 `index.html`

未选原因：
- 可维护性较差，后续继续扩展 metadata 时容易重复。

### 2. 语义化修复采用“最小改动”策略
在不改变当前视觉布局和交互结构的前提下，只修复真正影响语义理解的节点，例如：
- `html lang`
- 各内容区 `aria-labelledby`
- section 标题与可读名称的明确绑定

原因：
- 当前页面已经具备较好的基础语义骨架，没必要做大范围结构重写。
- 保持最小改动可以减少对既有布局和 OpenSpec 已归档能力的扰动。

备选方案：
- 对整个首页进行更大规模的标签重构

未选原因：
- 超出这次“基础 SEO”优化的必要范围，且更容易引发布局回归。

### 3. 基础社交身份支持限定为站点身份元信息
本次“社交身份支持”只落地到站点身份表达层面，包括：
- `author`
- `application-name`

同时为后续扩展更完整的社交分享 metadata 保留清晰位置。

原因：
- 用户当前没有提供 GitHub、X、LinkedIn 等明确的社交账号链接，不能擅自猜测。
- 这能满足“身份可表达”的基础诉求，同时不超出本次范围。

备选方案：
- 直接补全 `Open Graph`、`Twitter Card` 或 `rel="me"`

未选原因：
- 缺少可靠的社交资料输入，且 proposal 已明确不做这一层扩展。

### 4. robots.txt 通过 `public/` 提供静态索引策略
新增 `public/robots.txt`，明确允许常规搜索引擎访问站点内容。

原因：
- `public/` 是当前 Vite 项目放置静态根资源的标准位置。
- 该方案部署到 GitHub Pages 后最稳定，不依赖运行时逻辑。

备选方案：
- 不提供 `robots.txt`，只依赖默认抓取行为

未选原因：
- 不利于显式表达索引意图，也不满足本次变更要求。

## Risks / Trade-offs

- [Risk] `title` 或 `description` 文案过于通用，SEO 表达力度不足
  Mitigation：基于当前站点已存在的人物信息和定位，提供一组简洁且可替换的默认文案。

- [Risk] 语义化修复误伤现有布局
  Mitigation：只做最小语义增强，不改变现有视觉结构和交互逻辑。

- [Risk] `robots.txt` 与 GitHub Pages 路径理解混淆
  Mitigation：只声明允许抓取规则，不在本次引入依赖绝对生产域名的 sitemap 配置。

- [Risk] 当前仍存在另一个活跃 change `add-about-section`
  Mitigation：本次只调整全站级 metadata 和已有 section 语义，不提前实现“关于我”区块。

## Migration Plan

1. 在 `.env` 中新增站点基础 metadata 文案。
2. 更新 `index.html`，接入 `title`、`description`、`author`、`application-name`、`robots` 和正确的 `lang`。
3. 对首页现有语义结构进行最小修复，例如 `aria-labelledby` 与 section 可读名称绑定。
4. 新增 `public/robots.txt`。
5. 运行构建与 lint，确认语义修复和 SEO 文件没有破坏现有站点。

回滚策略：
- 若 metadata 或语义增强引发布局/构建问题，可先保留 `robots.txt`，回退 `index.html` 和 section 语义绑定修改。
