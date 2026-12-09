# Backlog

## 工具与编辑器

- [ ] Biome LSP 是否安装（2026-12-10 决定：暂不安装）
  - 现象：写入 `tsconfig.json` 时提示缺少 Biome LSP 服务器，IDE 诊断不可用。
  - 当前方案：类型检查使用 `astro check`（TypeScript 6.0.3），2026-12-10 结果为 0 errors / 0 warnings / 0 hints。
  - 决定：不为静态站引入 `@biomejs/biome`，避免额外依赖与配置。
  - 重新评估条件：需要 Biome 的格式化/规则检查，或 LSP 诊断成为日常开发瓶颈时。
  - 相关：`package.json` 当前无 Biome 依赖；`docs/execution-plan.md` P2。
