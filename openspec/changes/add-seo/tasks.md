## 1. Phase 1 - Metadata 基线

- [x] 1.1 盘点当前站点已有人物文案与品牌信息，确定可复用的 SEO 文案来源
- [x] 1.2 新增集中管理的站点级 metadata 配置
- [x] 1.3 更新 `index.html`，补齐 `title`、`description`、`author`、`application-name`、`robots` 和正确的 `lang`

## 2. Phase 2 - 语义化 HTML 审查与修复

- [x] 2.1 审查首页现有 `main`、`section`、标题层级和区域命名是否清晰
- [x] 2.2 对现有 section 做最小语义增强，例如 `aria-labelledby` 和标题绑定
- [x] 2.3 确认语义增强没有破坏 Hero、项目区和联系区的既有结构

## 3. Phase 3 - 索引支持与验证

- [x] 3.1 新增 `public/robots.txt`，允许常规搜索引擎抓取
- [x] 3.2 运行构建与 lint，确认 SEO 和语义化修改未破坏现有项目
- [x] 3.3 对照 proposal / design / spec 做三维验证，确认完整性、正确性和一致性
