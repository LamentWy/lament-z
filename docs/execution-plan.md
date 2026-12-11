# lament-studio 执行计划

> 状态：**P0–P6 完成；P5 OmniHotSpot 已上线；lament-z-blog 与 OmniHotSpot 自 2026-12-11 起独立维护**
> 日期：2026-12-09（2026-12-11 更新维护边界）
> 仓库：`LamentWy/lament-z`（本地 `~/github/lament-z`）
> 关联仓库：`LamentWy/private-notes`（博客源码，私有）、`LamentWy/LamentWy.github.io`（博客 Pages 目标，公开）
> 域名：`lament-z.com`（Cloudflare 托管，NS：`adi.ns.cloudflare.com` / `guss.ns.cloudflare.com`）
> 维护边界：自 2026-12-11 起，`lament-z-blog` 与 OmniHotSpot 的代码、CI、数据与发布在各自仓库完成；本计划只保留历史记录，不再更新其抓取/部署细节。

## 1. 目标与范围

把 `lament-z` 从只有一个 README 的空仓库，做成个人开发工作室站点，并同步完成域名拆分、博客重构和 OmniHotSpot 三个配套事项。本站的定位是：

- 展示「AI 开发工作流」的实际交付能力（多项目监控、agent 自动实现、人工随时介入），而不是罗列技术栈；
- 吸引两类客户：需要做存量系统 AI 化改造的团队，以及希望快速实现 MVP 的非技术创始人；
- 本站自身就是工作流的产物和案例。

不在本计划范围内：域名注册商迁移、ICP 备案、付费广告投放、博客内容的大规模重写。

## 2. 已确认决策

| 编号 | 决策 | 说明 |
| --- | --- | --- |
| D1 | 定位为「AI 工作流落地服务」 | 一句话：用 AI 工作流帮你把现有系统 AI 化，或把想法快速做成 MVP。证据三块：工作流演示、案例（本站 / OmniHotSpot / 博客）、过程透明 |
| D2 | studio 使用 Astro 静态站，部署到 GitHub Pages | 内容优先、默认零 JS；通过 Actions 发布到项目站 `LamentWy/lament-z` |
| D3 | 托管拓扑（全 GitHub Pages） | `lament-z.com` → GitHub Pages 项目站（studio）；`blog.lament-z.com` → GitHub Pages 用户站（现有 VuePress 博客）；`spot.lament-z.com` → GitHub Pages 项目站（OmniHotSpot） |
| D4 | 博客重构只做导航层合并 | Java / 数据库 / 消息队列在导航上合并为「技术存档」，物理 URL 保持不变，避免大批 301；博客（书评、1BRC）提到一级入口 |
| D5 | OmniHotSpot 独立仓库 | 已创建并上线 `LamentWy/omni-hotspot`；自 2026-12-11 起独立维护，studio 只保留入口链接。 |
| D6 | 域名切换放在 studio 预览验收之后 | 一次性切换博客子域和根域，缩短空窗；切换前完成预览验收 |
| D7 | 命名暂不动 | 继续用 `lament-studio` 作为工作名，正式名称在 P0 定稿后再统一改名，避免域名和 SEO 返工 |

## 3. 现状核查（2026-12-09 实测）

| 项 | 现状 |
| --- | --- |
| `lament-z` 仓库 | 仅 `readme.md`，1 个 init commit，无 remote |
| 博客源码 | `LamentWy/private-notes`，私有，默认分支 `main`，本地分支 `master`；`deploy.sh` 推送 `gh master` |
| 博客构建 | VuePress 2 + theme-hope；CI `.github/workflows/deploy-docs.yml` 在 push `master` 时构建 |
| 博客部署 | 推送到 `LamentWy/LamentWy.github.io` 的 `gh-pages`；CI 内写死 `echo 'lament-z.com' > dist/CNAME` |
| GitHub Pages | 仓库 `LamentWy/LamentWy.github.io`，自定义域 `lament-z.com`，来源 `gh-pages`，HTTPS 强制未开启 |
| 域名解析 | 根域与 `www` 均为 CNAME `lamentwy.github.io`（Cloudflare 代理/flatten），实际回源博客；另有 `battle`、`web-hook` 隧道记录与 SPF/DMARC TXT；`blog.` / `spot.` 暂无记录 |
| Cloudflare | NS 已托管；新 token 位于 `~/.config/cloudflare/cf.token`，已通过 verify，可读取 zone 与 DNS 记录；环境变量里的旧 token 仍无效 |
| 导航配置 | `src/.vuepress/navbar.ts`、`sidebar.ts` 为三个技术分类各设入口 |
| 部署密钥 | `private-notes` 已配置 `DEPLOY_TOKEN` secret |

## 4. 域名与托管拓扑

| 域名 | 托管 | 部署方式 | 证书 |
| --- | --- | --- | --- |
| `lament-z.com` | GitHub Pages（项目站 `LamentWy/lament-z`） | GitHub Actions 构建 + Pages 官方部署 | GitHub Pages 自动签发 |
| `blog.lament-z.com` | GitHub Pages（用户站 `LamentWy.github.io`） | 现有 CI 推 `gh-pages` | GitHub Pages 自动签发 |
| `spot.lament-z.com` | GitHub Pages（项目站 `LamentWy/omni-hotspot`） | Actions 定时构建 + Pages 部署 | GitHub Pages 自动签发 |

关键约束：

- GitHub Pages 每个站点只能绑定一个自定义域。把博客的自定义域改成 `blog.lament-z.com` 后，根域会立即停止由博客提供服务，所以根域必须在同一维护窗口内切到 studio。
- 根域绑定项目站后站点位于域名根路径 `/`；预览阶段站点在 `https://lament-z.com/lament-z/`（`lamentwy.github.io/lament-z/` 会 301 到它），构建必须支持 `BASE_PATH`，切换时用根路径重新构建。
- 使用自定义 Actions 工作流发布时，GitHub 不读取 `CNAME` 文件，自定义域在仓库 Settings → Pages 中设置；建议先完成域名验证，并同时配置 `www` CNAME 以获得自动跳转。

## 5. 目录规划

```
~/github/lament-z/            # studio 站点（现有仓库，之后初始化 Astro）
  docs/execution-plan.md      # 本文件
  src/ ...                    # P2 创建
  .github/workflows/deploy.yml # P2 创建（Actions 发布 Pages）

~/github/omni-hotspot/        # P5 创建（当前不存在）
  src/                        # 静态前端
  scripts/fetch.ts            # 抓取与归一化
  .github/workflows/update.yml
```

OmniHotSpot 的目录、仓库和域名都独立于 studio，不放进 `lament-z` 仓库。

## 6. 权限清单

### 6.1 GitHub

当前状态：已登录 `LamentWy`，token scopes 为 `gist, project, read:org, repo, workflow`（2026-12-09 复验，`workflow` 已生效）；两个相关仓库均为 admin。

| 能力 | 当前 | 是否阻塞 |
| --- | --- | --- |
| 读取/写入 `private-notes`、`LamentWy.github.io` | 有（admin） | 否 |
| 修改 GitHub Pages 自定义域（API） | 有（admin） | 否 |
| 新建仓库（`lament-z`、`omni-hotspot`） | 有（`repo` scope） | 否 |
| 设置 Actions secrets | 有 | 否 |
| 推送 `.github/workflows/*` 修改 | 有（`workflow` scope，已验证） | 否 |
| 用 `GITHUB_TOKEN` 部署新仓库 Pages | 无需额外权限（`pages: write` + `id-token: write`） | 否 |

GitHub 侧已无缺失权限。剩余动作只是 P1 创建 `LamentWy/lament-z` 公开仓库并推送，不需要新建 PAT。

### 6.2 Cloudflare

当前状态（2026-12-09 验证）：token 已保存到 `~/.config/cloudflare/cf.token`（权限 600），`/user/tokens/verify` 返回 active，可读取 zone `lament-z.com`（zone id `a6ee343c19c053a9c2745e6b82503574`）与 DNS 记录。环境变量里的旧 `CLOUDFLARE_API_TOKEN` 仍无效，不要使用。studio 走 GitHub Pages，Cloudflare 只负责 DNS，不需要 Pages 权限。

该 token 按用户要求做成**无过期、跨项目复用**的共享 token，其他项目需要时再追加权限。本项目只保留最小集：

| 范围 | 权限 | 用途 |
| --- | --- | --- |
| Zone → DNS | Edit | 增删改 `blog`、`spot`、根域记录 |
| Zone → Zone | Read | 查询 zone id 与现有记录 |

资源范围：Zone 只选 `lament-z.com`，不需要任何 Account 权限。

注意：共享 token + 无过期时间意味着权限会持续累积，所有使用它的项目共享同一爆炸半径。新增项目时只追加必要权限，并定期在控制台审计；如果后续权限明显变多，建议拆分为按项目 token。

验证命令：

```bash
curl -s https://api.cloudflare.com/client/v4/user/tokens/verify \
  -H "Authorization: Bearer $(cat ~/.config/cloudflare/cf.token)"
```

## 7. 阶段计划

### P0 定位与内容大纲

- 定稿一句话定位、目标客户、三类证据；
- 输出站点信息架构与文案大纲：首屏 / 能做什么 / 怎么工作 / 证据 / 关于与联系；
- 确认正式名称（决定是否改名仓库与域名前缀）。

验收：`docs/content-outline.md` 完成，D1/D7 不再变动。
权限：无。

### P1 基建准备（不影响线上）

- 用新 token 验证 Cloudflare 权限（DNS Edit + Zone Read）与 zone；
- 添加 DNS 记录：`blog` → `LamentWy.github.io`（CNAME，DNS only），此步不影响根域；
- 创建公开仓库 `LamentWy/lament-z`，把本地仓库推到 `origin`；
- 确认该仓库的 GitHub Pages 可用（公开仓库免费账户即可）。

验收：token 验证成功、DNS 记录存在、仓库可推送、Pages 可用。
回滚：删除新增 DNS 记录；空仓库可保留或删除。

### P2 studio MVP

- 在 `~/github/lament-z` 初始化 Astro 静态站；
- 实现首页、服务与流程、案例/证据、联系；
- 移动端与桌面端自查，预览部署到 `https://lament-z.com/lament-z/`（构建时设 `BASE_PATH=/lament-z`）；
- 此时**不绑定** `lament-z.com`。

验收：预览 URL 可访问；桌面/移动截图检查通过；站内链接无死链。
权限：GitHub 推代码与 Actions。

### P3 域名切换（维护窗口，一次性完成）

前置：P2 验收通过；DNS TTL 已提前调低；确认无正在进行的博客发布。

1. 修改 `private-notes` 的 CI，将 `echo 'lament-z.com'` 改为 `echo 'blog.lament-z.com'`；
2. 将 `LamentWy/LamentWy.github.io` 的 Pages 自定义域改为 `blog.lament-z.com`；
3. 等待并验证 `https://blog.lament-z.com` 证书与页面（此步后根域不再由博客提供）；
4. 在 studio 仓库 Settings → Pages 设置自定义域 `lament-z.com`（Actions 发布不需要 `CNAME` 文件；建议先在账号设置完成域名验证）；
5. 删除根域现有的 Cloudflare 代理 A 记录，添加 GitHub Pages 的 4 条 A 记录：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`（DNS only）；同时加 `www` CNAME → `LamentWy.github.io`；
6. 用根路径（`BASE_PATH=/`）重新构建并部署 studio，等待证书签发后开启 Enforce HTTPS；
7. 验证根域、博客子域、旧文章路径跳转。

验收：

- `https://blog.lament-z.com` 返回 200，证书有效，文章可读；
- `https://lament-z.com` 返回 studio 页面，根域 A 记录指向 GitHub Pages 且未走 Cloudflare 代理；
- `/docs/java/*`、`/docs/database/*`、`/docs/message-queue/*`、`/blog/*` 通过 studio 的 `404.html` 跳到博客子域对应路径（GitHub Pages 无服务端 301，属已知限制）；
- 无混合内容告警。

回滚（2026-12-10 实测记录）：

1. 博客：`LamentWy.github.io` 的 Pages cname 改回 `lament-z.com`；`private-notes` master 的 CI CNAME 回退为 `lament-z.com` 并推送。
2. 工作室：移除 `LamentWy/lament-z` 的 Pages 自定义域；仓库变量 `BASE_PATH` 改回 `/lament-z/`；重新部署。
3. DNS：删除根域 4 条 A 记录，重建 `lament-z.com` CNAME → `lamentwy.github.io`（Cloudflare proxied）；`www` CNAME 恢复 proxied；`blog` 保持 DNS only；battle/web-hook/TXT 不动。
4. 验证：`https://lament-z.com` 回到博客，`https://blog.lament-z.com` 仍可读；证书未签发时重设自定义域触发。
5. 注意：博客 CI 使用 deploy key（`DEPLOY_KEY`），确认公钥仍在 `LamentWy.github.io` 的 Deploy keys 且有写权限；否则 `gh-pages` 不会更新。

`LamentWy.github.io` 始终可直接访问，作为兜底。

### P4 博客重构（已完成；最终导航标签为「归档」，首页保留「阅读」→ `/blog/`）

- 导航层把 Java / 数据库 / 消息队列合并为一个「技术存档」入口（下拉或折叠），保持物理 URL 不变；
- 侧边栏按新分组重排；
- 首页突出书评与 1BRC 系列；
- 修改文件：`src/.vuepress/navbar.ts`、`sidebar.ts`，必要时 `src/docs/README.md`。

验收：导航只保留一个技术存档入口；博客入口一级可见；`pnpm run docs:build` 通过；旧 URL 全部可用。
权限：GitHub（workflow scope 仅用于改 CI，正文改动用普通推送）。

### P5 OmniHotSpot MVP（已完成，独立维护）

- 创建 `~/github/omni-hotspot` 与公开仓库 `LamentWy/omni-hotspot`；
- 静态前端（Astro 或轻量原生）+ 抓取脚本；GitHub Actions 定时（实际为每日 08:00）抓取、构建、部署到 Pages；
- MVP 数据源控制在 3–5 个，优先有稳定 API/RSS 的源（如 Hacker News、GitHub Trending、V2EX、机器之心/量子位 RSS），避免与 AIHOT 雷同的 UI；
- 绑定自定义域 `spot.lament-z.com`（CNAME → `LamentWy.github.io`，DNS only）。

验收：`https://spot.lament-z.com` 可访问；数据按计划更新；无自建服务器依赖。
权限：GitHub 新建仓库与 Pages；Cloudflare DNS 一条记录。
- 2026-12-11 起独立维护：抓取、构建、部署与数据都在 `LamentWy/omni-hotspot`；实际实现为每日 08:00 事件化简报，详见该仓库 README。

### P6 收尾

- 两站 sitemap / robots / OG 信息；
- 分析工具拆分（博客沿用现有 GA，studio 用 Cloudflare Web Analytics，避免同一 property 混流量）；
- 更新 `readme.md` 为项目说明并链接本计划；
- 上线后 48 小时内的可用性抽查。

## 8. 风险与应对

| 风险 | 影响 | 应对 |
| --- | --- | --- |
| GitHub Pages 单自定义域限制 | 切换时根域短暂 404 | P3 一次性完成，切换前降低 TTL，保留 `LamentWy.github.io` 兜底 |
| 博客子域 CNAME 被 Cloudflare 代理 | GitHub 证书签发失败 | `blog`、`spot` 记录设为 DNS only，证书签发后再评估 |
| 预览在 `/lament-z/`、正式在根路径 | 构建配置不一致导致资源 404 | 用 `BASE_PATH` 环境变量；P3 用根路径重建并做全链路检查 |
| 自定义域验证缺失 | 域名被其他仓库占用或接管风险 | 先在账号设置完成域名验证，再绑定 Pages |
| Cloudflare token 无过期且跨项目复用 | 权限累积、泄漏影响面扩大 | 保持本项目最小集；新项目按需追加；定期审计；必要时拆分 token |
| CI 内写死 CNAME 被遗漏 | 切域后仍指向旧域 | 把改 CNAME 列为 P3 第一项并加入验收 |
| 旧博客链接失效 | SEO 与外部引用受损 | GitHub Pages 无服务端 301，用 `404.html` 按前缀跳转；P4 保持物理路径不变，后续需要严格 301 时再考虑 Cloudflare Redirect Rules |
| 定位文案过虚 | 客户无法判断价值 | P0 用「问题—证据—结果」结构写，每句可被案例支撑 |
| GitHub Actions 定时延迟 | OmniHotSpot 更新不准时 | 页面展示「最后更新时间」；必要时用 VPS cron 兜底 |

## 9. 开工前置条件

- [x] GitHub `workflow` scope 已验证（2026-12-09）
- [x] Cloudflare token 已保存到 `~/.config/cloudflare/cf.token`
- [x] token 验证通过（Zone Read、DNS Edit，无需 Account 权限）
- [x] P0 文案大纲确认（2026-12-10）
- [x] P3 域名切换完成（2026-12-10）

P0–P6 已完成；P5（OmniHotSpot）已上线并独立维护。

## 10. 执行记录

| 日期 | 事项 | 结果 |
| --- | --- | --- |
| 2026-12-09 | Cloudflare token 校验 | `~/.config/cloudflare/cf.token` 有效；zone `lament-z.com` 与 DNS 记录可读 |
| 2026-12-09 | GitHub 仓库 | `LamentWy/lament-z` 已创建（公开），`main` 已推送 |
| 2026-12-09 | GitHub Pages | 已启用，`build_type=workflow`，等待 P2 部署工作流 |
| 2026-12-09 | blog DNS | `blog.lament-z.com` CNAME → `lamentwy.github.io`（DNS only），权威 NS 与 8.8.8.8 已验证 |
| 2026-12-09 | P0 | `docs/content-outline.md` 草稿完成 |
| 2026-12-10 | P0 确认 | 内容大纲确认；联系邮箱 `lament.wy@gmail.com`，微信待定不上线 |
| 2026-12-10 | P2 启动 | 确定 delivery ledger 视觉方向；开始 Astro 实现与 Pages 部署 |
| 2026-12-10 | P2 实现 | Astro 单页、404、OG、响应式样式与 Pages 工作流；commit `f23f5ae`、`aa45933` |
| 2026-12-10 | 部署成功 | GitHub Actions run `48367328886` 部署 `aa45933`；线上 200，404/跳转/博客回归通过 |
| 2026-12-10 | P3 博客 | CI CNAME 与 Pages 自定义域切到 `blog.lament-z.com`；子域 HTTPS 200；部署 run `48374553334` 首次失败（部署令牌失效，已于同日修复），线上内容未变 |
| 2026-12-10 | P3 工作室 | `BASE_PATH=/`；Pages 自定义域 `lament-z.com`；根域 A 记录 DNS only；证书 approved |
| 2026-12-10 | P3 完成 | 根域 HTTPS 强制开启；studio 与 blog 均 200；旧路径 `/blog/*` 跳博客；`/lament-z/` 返回 404 |
| 2026-12-10 | 博客 CI 修复 | run `48374553334` 更新 token 后重跑成功；gh-pages 更新到 `cca6203` |
| 2026-12-10 | P4 博客导航 | Java/数据库/消息队列合并为「技术存档」下拉；侧边栏归档分组；首页突出 1BRC 与书评；commit `9b6b1ad`（后续改为「归档」、首页仅「阅读」并指向 `/blog/`） |
| 2026-12-10 | P6 SEO | studio 增加 robots/sitemap（`fc1fe9b`）；博客 hostname 切到 `blog.lament-z.com`，sitemap/robots/OG 跟随（`a05097f`） |
| 2026-12-10 | 部署凭据 | 博客改用 `LamentWy.github.io` 的 deploy key（写权限），私钥存 `DEPLOY_KEY`；workflow `029d957` |
| 2026-12-10 | 博客精简 | 删除调试记录/更新计划页；导航 首页/Blog/归档；列表页标题「目录」；首页仅「阅读」→ `/blog/`；commit `8e11bf2`、`c0aa998`、`5bd9d6b` |
