## Why

当前个人品牌站已经完成了 `Hero`、项目展示和顶部导航等核心页面结构，但站点在搜索可发现性和基础索引支持方面仍然比较薄弱。首页目前只有默认 `title`，缺少清晰的 `description`，也还没有为爬虫提供明确的 `robots.txt` 规则；同时，页面的语义化结构还没有经过系统审查，不利于搜索引擎理解页面内容层次。

这次变更的目标是先补齐一轮“基础 SEO”能力，让站点在不引入复杂营销系统的前提下，具备更好的可索引性、基础可读性和后续扩展社交身份元信息的空间。

## What Changes

- 为首页补齐基础 HTML metadata，包括：
  - `title`
  - `meta description`
- 对当前页面结构进行语义化 HTML 审查，并按需要调整基础语义标签与层级，例如：
  - `lang`
  - `main`
  - `section`
  - 标题层级
- 新增 `robots.txt`，明确允许 Google 等常规搜索引擎爬虫索引站点公开页面
- 为后续扩展站点级社交身份 metadata 预留清晰接入位置，但本次只落地基础 SEO 和索引支持

### Out-of-scope

- 不做联系我的表单
- 不做 `sitemap.xml`
- 不做 Search Console、Bing Webmaster 等站长平台接入
- 不做 `Open Graph` / `Twitter Card` 分享图生成
- 不做结构化数据（例如 `JSON-LD`）扩展

## Capabilities

### New Capabilities

- `seo-baseline`: 定义站点基础 metadata、语义化结构审查和基础爬虫索引规则。

## Impact

- 受影响代码：预计包括 [index.html](/e:/学习的一些事/ai coding/fg2/my-website/index.html:1)、首页主结构组件、可能涉及的 section 语义标签，以及新增的 `public/robots.txt`。
- 对现有功能的影响：不会改变现有页面功能路径，但可能会调整部分标签语义、标题层级或页面描述文案，以提升可读性与可索引性。
- 与现有变更的关系：需要与当前活跃的 `add-about-section` 保持兼容，避免因为后续新增 section 而再次打破语义层级。
- 部署影响：由于站点部署在 GitHub Pages `/my-website/`，`robots.txt` 和 metadata 需要与当前部署路径保持一致，避免索引配置和静态资源引用冲突。
