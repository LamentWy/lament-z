# Backlog

## 部署

- [x] 更新 private-notes 的 `DEPLOY_TOKEN`（2026-12-10 已修复）
  - 原现象：run `48374553334` 推送到 `LamentWy/LamentWy.github.io` 时返回 `Invalid username or token`。
  - 处理：使用当前 gh OAuth token 更新 secret；重跑 run `48374553334` 成功，gh-pages 更新到 `cca6203`。
  - 注意：当时 secret 是 gh OAuth token；已在同日换成 deploy key（见下条）。

- [x] 部署凭据换为 deploy key（2026-12-10 已完成）
  - `LamentWy.github.io` 添加写权限 deploy key（id `172695866`）；`private-notes` 存 `DEPLOY_KEY`；workflow 改用 `ssh-key`。
  - 不再使用 gh OAuth token；`DEPLOY_TOKEN` secret 在部署验证成功后删除。

## 博客

- [ ] 文档页右侧 TOC 造成横向滚动（2026-12-10 发现，既有问题）
  - 现象：`/docs/*` 页面在 1440 宽下 `scrollWidth` 比视口多 174–184px，1920 下多 136px；页面底部出现横向滚动条。
  - 定位：主题 `toc-place-holder` 内 `aside` 使用 `position: absolute; right: -256px`，右侧预留空间不足。
  - 证据：改动前 `6c85c41` 与改动后构建在 1440/1920 的溢出数值一致，非 P4 导航改动引入。
  - 处理时机：升级 `vuepress-theme-hope` 或调整 TOC 布局时一并处理。

## 工具与编辑器

- [x] Biome LSP 是否安装（2026-12-10 决定：暂不安装，已完成）
  - 现象：写入 `tsconfig.json` 时提示缺少 Biome LSP 服务器，IDE 诊断不可用。
  - 当前方案：类型检查使用 `astro check`（TypeScript 6.0.3），2026-12-10 结果为 0 errors / 0 warnings / 0 hints。
  - 决定：不为静态站引入 `@biomejs/biome`，避免额外依赖与配置。
  - 重新评估条件：需要 Biome 的格式化/规则检查，或 LSP 诊断成为日常开发瓶颈时。
  - 相关：`package.json` 当前无 Biome 依赖；`docs/execution-plan.md` P2。
