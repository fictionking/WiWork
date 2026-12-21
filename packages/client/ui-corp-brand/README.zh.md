---
description: "内部占位品牌图形：侧栏品牌行与空白首页首屏标记。"
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-corp-brand

[English](README.md) | 中文

## 概述

本包为企业内部 fork 的通用浏览器品牌 slot 提供占位图形。它在侧栏品牌行注册占位标记与字标，并在空白首页标题前注册占位标记，以更低的注册优先级覆盖随产品提供的官方占位。本包只贡献浏览器呈现，不提供配置，也不产生模型输入。

## 目录

- [使用本包](#use-this-package)
- [模型体验](#model-experience)
- [已知限制与延期工作](#known-limitations-and-deferred-work)

-----

<a id="use-this-package"></a>
## 使用本包

`web-app` bundle 将本包挂在 `ui-brand-official` 旁；它在优先级 `-10` 注册，因此在所有构建 profile 下都会覆盖处于默认优先级的官方占位。替换 `src/client/Brand.tsx` 中的 SVG 图形即可换成企业真实的 logo 与字标。

`sidebar.brand.mark` 与 `sidebar.brand.name` 占位填充展开的品牌行与折叠轨道标记；`conversation.hero.brand.mark` 占位填充空白首页标题前的标记。占位通过 `ctx.slots.inject()` 等待先到达的声明，并在销毁时一并释放三处注册。

-----

<a id="model-experience"></a>
## 模型体验

无，因为本包只贡献浏览器呈现；这里没有任何内容进入模型请求。

#### KV Cache 影响

无；本包既不组装也不发送提供方请求。

## 已知限制与延期工作

<a id="known-limitations-and-deferred-work"></a>

- 图形为占位字母徽标与字标；品牌发布前需在 `src/client/Brand.tsx` 中替换两者。
- 应用图标与网页 favicon 不在 slot 系统内，不会被本包替换。

### 开发备注

<details>
<summary>维护者工作上下文</summary>

无。

</details>
