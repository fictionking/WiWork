---
description: "内部 WiWork 品牌图形：侧栏品牌行与空白首页首屏标记。"
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-corp-brand

[English](README.md) | 中文

## 概述

本包为企业内部 fork 的通用浏览器品牌 slot 提供 WiWork 品牌图形。完整 WiWork logo 填充展开的侧栏品牌行与空白首页标题前的标记，收起的轨道则使用紧凑的 Wi 字母标记；这些注册以更低的优先级覆盖随产品提供的官方占位者。本包只贡献浏览器呈现，不提供配置，也不产生模型输入。

## 目录

- [使用本包](#use-this-package)
- [模型体验](#model-experience)
- [已知限制与延期工作](#known-limitations-and-deferred-work)

-----

<a id="use-this-package"></a>
## 使用本包

`web-app` bundle 将本包挂在 `ui-brand-official` 旁；它在优先级 `-10` 注册，因此在所有构建 profile 下都会覆盖处于默认优先级的官方占用者。矢量图形位于 `src/client/artwork.ts`，取自审定的 WiWork logo（`viewBox="0 0 645 151"`）。`Wi` 字母与 `Work` 字标内侧的强调部分保持粉色品牌渐变；`Work` 的其余部分使用 `var(--dsw-alias-label-primary)` 填充，因此在浅色与深色主题下都清晰可读。品牌素材更新时替换 `src/client/artwork.ts` 中的路径常量即可。

`sidebar.brand.mark` 占用者以完整 WiWork logo 填充展开的品牌行与空白首页的 `conversation.hero.brand.mark` 席位，并在 owner props 带 `rail: true` 时向收起的轨道提供紧凑的 `Wi` 字母标记；`sidebar.brand.name` 保持为空，抑制外壳渲染本地构建回退标签。占用者通过 `ctx.slots.inject()` 等待先到达的声明，并在销毁时一并释放三处注册。

-----

<a id="model-experience"></a>
## 模型体验

无，因为本包只贡献浏览器呈现；这里没有任何内容进入模型请求。

#### KV Cache 影响

无；本包既不组装也不发送提供方请求。

## 已知限制与延期工作

<a id="known-limitations-and-deferred-work"></a>

- 矢量图形为审定的内部 WiWork logo；品牌素材变化时需一并更新 `src/client/artwork.ts` 与 `src/client/Brand.tsx`。
- 应用图标、托盘图标与网页 favicon 不在 slot 系统内，不会被本包替换。

### 开发备注

<details>
<summary>维护者工作上下文</summary>

无。

</details>
