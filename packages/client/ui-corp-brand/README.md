---
description: "Internal placeholder brand artwork for the sidebar brand row and the blank-home hero mark."
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-corp-brand

English | [中文](README.zh.md)

## Summary

This package supplies the internal fork's placeholder brand artwork for the generic browser-brand slots. It registers the placeholder mark and wordmark in the sidebar brand row and the placeholder mark before the blank-home headline, shadowing the shipped official occupants at a lower registration rank. It contributes browser presentation only, with no configuration and no model input.

## Table of Contents

- [Use this package](#use-this-package)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)

-----

<a id="use-this-package"></a>
## Use this package

The `web-app` bundle mounts this package next to `ui-brand-official`; its registrations at priority `-10` shadow the official cells at the default priority on every build profile. Replace the SVG artwork in `src/client/Brand.tsx` to swap in the organization's real logo and wordmark.

The `sidebar.brand.mark` and `sidebar.brand.name` occupants fill the expanded brand row and the collapsed rail mark; the `conversation.hero.brand.mark` occupant fills the mark before the blank-home headline. Occupants wait through `ctx.slots.inject()` for whichever declarations arrive first and release all three registrations together on teardown.

-----

<a id="model-experience"></a>
## Model Experience

None, as the package contributes browser presentation only; nothing here reaches a model request.

#### KV Cache effect

None; this package neither assembles nor sends a provider request.

## Known Limitations and Deferred Work

- The artwork is a placeholder monogram and wordmark; replace both in `src/client/Brand.tsx` before a branded release.
- The application icon and web favicon stay outside the slot system and are not replaced by this package.

### Dev Note

<details>
<summary>Working context for maintainers</summary>

None.

</details>
