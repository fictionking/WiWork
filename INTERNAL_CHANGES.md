# 内部改动清单（INTERNAL_CHANGES.md）

> 本文件是 `wiwork diff-check` 的**唯一账本**：`internal` 分支相对上游基线发生的**每个文件改动**，
> 都必须能匹配下面表格里某一行的「路径 pattern」。`wiwork diff-check` 与 CI 会拒绝未登记的改动。

## 约定

- 第一列表头包含「路径」，每行是一个相对仓库根的 glob（多个用逗号分隔）：
  - `*` 只匹配单层路径片段；`**` 跨任意层级；`dir/**` 或 `dir/` 匹配目录下全部文件；
  - 不含通配符的路径按目录前缀匹配；含通配符且匹配了某级祖先目录也算命中。
- 尽量把内部代码放进**新增独立目录**（`packages/corp-*`、`apps/corp-*`、`packages/bundle/corp/**`）；
  必须修改上游文件时，一个特性一个 commit，改动贴近原行，不要顺手格式化。
- 每次同步上游后回头看「期望被上游取代于」：上游已原生提供同等能力时，删除对应补丁与这一行。
- `wiwork sync` 冲突时会把这个表里的「原因」列显示在冲突文件旁边。

| 路径 pattern | 上游文件/目录 | 类型 | 原因 | 期望被上游取代于 |
|---|---|---|---|---|
| `.wiwork.conf` | 仓库根 | 新增 | WiWork 配置 | 不适用（工具自身） |
| `INTERNAL_CHANGES.md` | 仓库根 | 新增 | 本改动清单 | 不适用（工具自身） |
| `.github/workflows/wiwork-*.yml` | GitHub Actions | 新增 | 定时同步检查与升级 PR | 不适用（工具自身） |
| `.gitlab/wiwork.yml` | GitLab CI | 新增 | 定时同步检查片段 | 不适用（工具自身） |
| `packages/client/ui-corp-brand/**` | 新增 | new | 内部占位品牌包（侧栏/首屏 LOGO 与字标） | 企业提供正式品牌素材时替换 |
| `packages/client/README.md`, `packages/client/README.zh.md`, `packages/client/README.i18n.yaml` | packages/client | 修改 | 客户端包索引表加入 ui-corp-brand | — |
| `packages/bundle/web-app/cordis.patch.yml`, `packages/bundle/web-app/package.json` | packages/bundle/web-app | 修改 | 在 web-app 组合中挂载 ui-corp-brand | — |
| `packages/extensions/cordis-client-runner/src/client/slot-catalog.ts` | packages/extensions | 修改 | gen-client-catalog 生成物（含内部品牌包槽位） | — |
| `packages/preset/agent-preset/skills/dsh-doc/references/packages.md` | packages/preset | 修改 | gen-plugin-packages 生成物（含内部品牌包） | — |
| `tsconfig.client.json`, `tsconfig.base.json`, `pnpm-lock.yaml` | 仓库根 | 修改 | 新包的类型检查 / 源码别名 / 锁文件接线 | 不适用（工具自身） |
| `scripts/verify-package-readme-model-experience.ts` | scripts | 修改 | 登记内部品牌包的 Model Experience 审计项 | 不适用（工具自身） |
| `packages/corp-*/**` | 新增 | new | 企业内部插件与适配器 | 上游提供同等能力时迁出 |
| `packages/bundle/corp/**` | 新增 | new | 内部组合包（corp bundle） | 上游提供同等能力时迁出 |
| `apps/corp-*/**` | 新增 | new | 企业内部应用 / 打包壳 | 上游提供同等能力时迁出 |
