# lament-studio

把 AI 工作流做成可交付的工程结果：存量系统 AI 化改造、MVP 快速实现、团队 AI 工作流搭建。本站自身就是一次交付记录。

- 站点：<https://lament-z.com/>
- 博客：<https://blog.lament-z.com/>
- 联系：<lament.wy@gmail.com>

## 技术栈

- Astro 7 + TypeScript
- 原生 CSS，无 UI 框架
- GitHub Pages + GitHub Actions
- 静态预渲染，无客户端框架

## 本地开发

```bash
bun install
bun run dev
bun run check
bun run build
bun run preview
```

根域部署使用 base `/`。如果要验证 GitHub Pages 项目站子路径（例如 fork 后部署到 `/<repo>/`），构建和预览都要带 `BASE_PATH`：

```bash
BASE_PATH=/lament-z/ bun run build
BASE_PATH=/lament-z/ bun run preview
```

## 部署

- 推送到 `main` 触发 `.github/workflows/deploy.yml`。
- 工作流读取仓库变量 `BASE_PATH`：根域为 `/`，项目站子路径为 `/lament-z/`。
- Pages 自定义域为 `lament-z.com`，HTTPS 强制开启。
- 产物完全静态，无运行时服务端。

## 目录

```text
src/
  components/   页面区块
  data/site.ts  站点文案与证据数据
  layouts/      BaseLayout
  lib/url.ts    base 路径工具
  pages/        index / 404
  styles/       global.css
public/         favicon / og
docs/           内容大纲、执行计划
DESIGN.md       设计系统与页面 brief
backlog.md      待办与维护项
```

## 域名与仓库

| 项目 | 源码 | 部署 | 域名 |
| --- | --- | --- | --- |
| studio | `LamentWy/lament-z` | GitHub Pages（Actions） | `lament-z.com` |
| blog | `LamentWy/private-notes` 的 `master` | `LamentWy/LamentWy.github.io` 的 `gh-pages` | `blog.lament-z.com` |
| OmniHotSpot | `LamentWy/omni-hotspot` | GitHub Pages（Actions） | `spot.lament-z.com` |

### 维护边界

`lament-z-blog` 与 OmniHotSpot 自 2026-12-11 起独立维护：代码、CI、数据与发布都在各自仓库完成；本仓库（`lament-z`）只维护 `lament-z.com` 本站，并保留入口链接与历史记录，不再把两者的待办、部署或抓取纳入 studio 的 backlog / 执行计划。

注意：

- `private-notes` 的 `main` 是私有笔记，`master` 才是 `lament-z-blog` 的 VuePress 源码与部署 CI；不要把两边混用。
- 根域旧的 `/blog/*`、`/docs/*` 路径由 studio 的 404 页跳转到博客子域对应路径。

## 设计

方向是「交付控制台 / Delivery Ledger」：浅色冷灰纸面 + 单一钴蓝强调色，深色主题同结构；用真实的阶段、日期和提交记录说明工作流，而不是装饰性数据。完整 token、组件与可访问性约定见 [`DESIGN.md`](./DESIGN.md)。

## 文档

- [`docs/content-outline.md`](./docs/content-outline.md)：定位、页面结构与文案大纲
- [`docs/execution-plan.md`](./docs/execution-plan.md)：P0–P6 执行计划、权限、DNS 与回滚步骤
- [`DESIGN.md`](./DESIGN.md)：设计系统与实现约定
- [`backlog.md`](./backlog.md)：待办与维护项

## 维护提醒

- studio 仓库只维护 `lament-z.com` 本站；`lament-z-blog` 与 OmniHotSpot 的代码、CI、数据和部署凭据都在各自仓库维护。
- 本仓库的入口链接是展示用途，不代表在 studio 内维护这两个项目。
