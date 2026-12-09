# Backlog

## 部署

- [ ] 更新 private-notes 的 `DEPLOY_TOKEN`（2026-12-10 发现失效）
  - 现象：run `48374553334` 推送到 `LamentWy/LamentWy.github.io` 时返回 `Invalid username or token`。
  - 影响：博客下次发布无法自动部署；域名切换本身已通过 Pages API/CNAME 完成，线上仍是切换前构建。
  - 修复：创建对 `LamentWy/LamentWy.github.io` 有 `contents: write` 的 fine-grained PAT，更新 secret 后重跑 workflow。

## 工具与编辑器

- [ ] Biome LSP 是否安装（2026-12-10 决定：暂不安装）
  - 现象：写入 `tsconfig.json` 时提示缺少 Biome LSP 服务器，IDE 诊断不可用。
  - 当前方案：类型检查使用 `astro check`（TypeScript 6.0.3），2026-12-10 结果为 0 errors / 0 warnings / 0 hints。
  - 决定：不为静态站引入 `@biomejs/biome`，避免额外依赖与配置。
  - 重新评估条件：需要 Biome 的格式化/规则检查，或 LSP 诊断成为日常开发瓶颈时。
  - 相关：`package.json` 当前无 Biome 依赖；`docs/execution-plan.md` P2。
