---
description: "Internal WiWork brand artwork for the sidebar brand row and the blank-home hero mark."
kind: "package-reference"
---

# @deepseek-ai/dsh-client-ui-corp-brand

English | [中文](README.zh.md)

## Summary

This package supplies the internal fork's WiWork brand artwork for the generic browser-brand slots. The complete WiWork logo fills the expanded sidebar brand row and the mark before the blank-home headline, while the collapsed rail uses the compact Wi monogram; its registrations shadow the shipped official occupants at a lower rank. It contributes browser presentation only, with no configuration and no model input.

## Table of Contents

- [Use this package](#use-this-package)
- [Model Experience](#model-experience)
- [Known Limitations and Deferred Work](#known-limitations-and-deferred-work)

-----

<a id="use-this-package"></a>
## Use this package

The `web-app` bundle mounts this package next to `ui-brand-official`; its registrations at priority `-10` shadow the official cells at the default priority on every build profile. The vector artwork lives in `src/client/artwork.ts`, transcribed from the approved WiWork logo (`viewBox="0 0 645 151"`). The `Wi` monogram and the inner accent of the `Work` wordmark keep the pink brand gradient; the rest of `Work` fills from `var(--dsw-alias-label-primary)` so it stays legible in both light and dark themes. Replace the path constants in `src/client/artwork.ts` to swap in updated brand artwork.

The `sidebar.brand.mark` occupant fills the expanded brand row and the blank-home `conversation.hero.brand.mark` seat with the complete WiWork logo, and supplies the compact `Wi` monogram to the collapsed rail when its owner props carry `rail: true`; the `sidebar.brand.name` occupant stays empty so the shell's local-build fallback label does not render. Occupants wait through `ctx.slots.inject()` for whichever declarations arrive first and release all three registrations together on teardown.

-----

<a id="model-experience"></a>
## Model Experience

None, as the package contributes browser presentation only; nothing here reaches a model request.

#### KV Cache effect

None; this package neither assembles nor sends a provider request.

## Known Limitations and Deferred Work

- The vector artwork is the approved internal WiWork logo; update `src/client/artwork.ts` and `src/client/Brand.tsx` together when the brand artwork changes.
- The application icon, tray icon, and web favicons stay outside the slot system and are not replaced by this package.

### Dev Note

<details>
<summary>Working context for maintainers</summary>

None.

</details>
