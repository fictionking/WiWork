# 内部改动清单（INTERNAL_CHANGES.md）

> 本文件是 `wiwork diff-check` 的**唯一账本**：`internal` 分支相对上游基线发生的**每个文件改动**，
> 都必须能匹配下面表格里某一行的「路径 pattern」。`wiwork diff-check` 与 CI 会拒绝未登记的改动。

## 约定

- 第一列表头包含「路径」，每行是一个相对仓库根的 glob（多个用逗号分隔）：
  - `*` 只匹配单层路径片段；`**` 跨任意层级；`dir/**` 或 `dir/` 匹配目录下全部文件；
  - 不含通配符的路径按目录前缀匹配；含通配符且匹配了某级祖先目录也算命中。
- 尽量把内部代码放进**新增独立目录**（`packages/wiwork-*`、`apps/wiwork-*`、`packages/bundle/wiwork/**`）；
  必须修改上游文件时，一个特性一个 commit，改动贴近原行，不要顺手格式化。
- 每次同步上游后回头看「期望被上游取代于」：上游已原生提供同等能力时，删除对应补丁与这一行。
- `wiwork sync` 冲突时会把这个表里的「原因」列显示在冲突文件旁边。

| 路径 pattern | 上游文件/目录 | 类型 | 原因 | 期望被上游取代于 |
|---|---|---|---|---|
| `.wiwork.conf` | 仓库根 | 新增 | WiWork 配置 | 不适用（工具自身） |
| `INTERNAL_CHANGES.md` | 仓库根 | 新增 | 本改动清单 | 不适用（工具自身） |
| `.github/workflows/wiwork-*.yml` | GitHub Actions | 新增 | 定时同步检查与升级 PR | 不适用（工具自身） |
| `.gitlab/wiwork.yml` | GitLab CI | 新增 | 定时同步检查片段 | 不适用（工具自身） |
| `packages/client/ui-corp-brand/**` | 新增 | new | 内部 WiWork 品牌包（侧栏 Wi/Work 字标、首屏完整 logo 及主题化 Work 填充） | 企业提供新品牌素材时替换 |
| `packages/client/locale/**`, `packages/client/remote-connection/**`, `packages/client/ui-*/**` | packages/client | 修改 | 客户端 UI 产品名文案（DeepSeek Harness / DSH → WiWork）、hero 标语与侧栏/首屏 WiWork 品牌布局、移除首页点击鲸鱼动画、8 语言本地化与测试期望/快照 | — |
| `snapshots/web/fresh-round-trip/blank-reload.expected.md`, `snapshots/web/lifecycle-chrome/hero.expected.md`, `snapshots/web/lifecycle-chrome/plan-active.expected.md`, `snapshots/web/lifecycle-chrome/plan-active-zh.expected.md`, `snapshots/web/voice-input/ui.expected.md` | snapshots/web | 修改 | hero 标语更新为「心想·事成」的 Web 会话快照期望 | — |
| `packages/client/README.md`, `packages/client/README.zh.md`, `packages/client/README.i18n.yaml` | packages/client | 修改 | 客户端包索引表加入 ui-corp-brand | — |
| `packages/bundle/web-app/cordis.patch.yml`, `packages/bundle/web-app/package.json` | packages/bundle/web-app | 修改 | 在 web-app 组合中挂载 ui-corp-brand | — |
| `packages/extensions/cordis-client-runner/src/client/slot-catalog.ts` | packages/extensions | 修改 | gen-client-catalog 生成物（含内部品牌包槽位） | — |
| `packages/preset/agent-preset/skills/dsh-doc/references/packages.md` | packages/preset | 修改 | gen-plugin-packages 生成物（含内部品牌包） | — |
| `tsconfig.client.json`, `tsconfig.base.json`, `pnpm-lock.yaml` | 仓库根 | 修改 | 新包的类型检查 / 源码别名 / 锁文件接线 | 不适用（工具自身） |
| `scripts/verify-package-readme-model-experience.ts` | scripts | 修改 | 登记内部品牌包的 Model Experience 审计项 | 不适用（工具自身） |
| `docs/subsystems/slots.md`, `docs/subsystems/slots.zh.md` | docs/subsystems | 修改 | 移除首页鲸鱼 frame 层占用后的 slot 树说明 | — |
| `scripts/typed-errors.baseline.json` | scripts | 修改 | 移除已删除鲸鱼渲染器对应的 Error 基线放行项 | 不适用（工具自身） |
| `packages/wiwork-*/**` | 新增 | new | 企业内部插件与适配器 | 上游提供同等能力时迁出 |
| `packages/bundle/wiwork/**` | 新增 | new | 内部组合包（wiwork bundle） | 上游提供同等能力时迁出 |
| `apps/wiwork-*/**` | 新增 | new | 企业内部应用 / 打包壳 | 上游提供同等能力时迁出 |
| `apps/desktop/**` | apps/desktop | 修改 | 桌面打包身份（com.wiwork.desktop）、CLI 包装、安装器/欢迎页/桌面菜单文案、品牌图标与对应测试期望 | — |
| `apps/desktop-publisher/**` | apps/desktop-publisher | 修改 | 桌面发布与网站安装器身份/文案改为 WiWork | — |
| `apps/web/index.html`, `apps/web/vite.config.ts`, `apps/web/public/**`, `apps/web/tests/**` | apps/web | 修改 | Web 标题/Manifest/Favicon、WiWork 图标资产与客户端 UI 文案快照 | — |
| `apps/cli/**` | apps/cli | 修改 | CLI 帮助与 Desktop 初始化提示文案改为 WiWork | — |
| `packages/account/deepseek-chat-import/**` | packages/account | 修改 | 导入会话 UI 文案与测试期望改为 WiWork | — |
| `packages/bundle/web-app/src/**`, `packages/bundle/sdk-app/src/**` | packages/bundle | 修改 | Web/SDK 命令描述与运行时环境说明改为 WiWork | — |
| `packages/computer-use/app-cast/**`, `packages/computer-use/cua/**`, `packages/computer-use/cua-macos/**`, `packages/computer-use/cua-mcp/**` | packages/computer-use | 修改 | Computer Use UI 文案、helper 应用名（WiWork Computer Use.app）与测试期望 | — |
| `packages/experimental/badge-skill-bundle/locale/**`, `packages/experimental/client-ui-connectors/**`, `packages/experimental/client-ui-voice-input/**`, `packages/experimental/inspector-profile/locale/**`, `packages/experimental/liveshare/**`, `packages/experimental/skill-badge/**` | packages/experimental | 修改 | LiveShare/连接器/语音输入等客户端 UI 产品名文案（DSH → WiWork）、技能与 inspector 本地化及测试期望 | — |
| `packages/mcp/mcp-account/**`, `packages/mcp/mcp-client/src/oauth.ts` | packages/mcp | 修改 | OAuth 回调页与 MCP 账号/连接器 UI 文案改为 WiWork | — |
| `scripts/client-build-environment.ts`, `scripts/client-build-environment.client.spec.ts`, `scripts/dev-web.spec.ts`, `scripts/cua-helper/**` | scripts | 修改 | 默认 Web 客户端标题、CUA helper 应用名改为 WiWork 与测试期望 | — |
