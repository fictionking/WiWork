import { useId, type ReactNode } from 'react'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import {
  WIWORK_LOGO_VIEWBOX,
  WIWORK_WI_PATH,
  WIWORK_WORK_INNER_PATH,
  WIWORK_WORK_PATH,
} from './artwork.ts'

/**
 * Theme-following ink for the "Work" wordmark: the primary label token is black
 * in the light theme and white in the dark theme, so the approved logo stays
 * legible on both surfaces.
 */
const WORK_FILL = 'var(--dsw-alias-label-primary)'

/** ViewBox crop of the "Wi" monogram for the compact collapsed-rail glyph. */
const WI_VIEWBOX = { x: 16, y: 4, width: 197, height: 143 } as const

/** Presentation supplied by every brand-mark slot this package occupies. */
export type CorpBrandLogoProps = SidebarBrandMarkOwnerProps & HeroBrandMarkOwnerProps

/** Build a React id usable in an SVG `url(#…)` paint reference. */
function svgId(raw: string): string {
  return `wiwork${raw.replaceAll(':', '')}`
}

/** Serialize a rectangular SVG viewBox. */
function viewBoxOf(box: { readonly x: number; readonly y: number; readonly width: number; readonly height: number }): string {
  return `${box.x} ${box.y} ${box.width} ${box.height}`
}

/** Brand gradient definition shared by the Wi monogram and the Work inner accent. */
function WiWorkGradient({ id, variant }: { id: string; variant: 'wi' | 'inner' }): ReactNode {
  const coords = variant === 'wi'
    ? { x1: 114.514252, y1: 137.075195, x2: 114.514252, y2: 11.235352 }
    : { x1: 423.947937, y1: 120.224609, x2: 423.947937, y2: 61.704102 }
  return (
    <linearGradient id={id} {...coords} gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#ff004f" />
      <stop offset="1" stopColor="#791745" />
    </linearGradient>
  )
}

/**
 * Render the complete WiWork logo for the blank-home hero mark and the
 * expanded sidebar brand row. The collapsed sidebar rail requests the compact
 * `Wi` monogram through `rail: true`.
 * @param props - Host-supplied logo presentation.
 * @returns the complete WiWork logo, or the compact rail monogram.
 */
export function CorpBrandLogo({ size, rail = false }: CorpBrandLogoProps): ReactNode {
  const wiGradientId = svgId(useId())
  const innerGradientId = svgId(useId())
  if (rail) {
    return (
      <svg
        width={(size * WI_VIEWBOX.width) / WI_VIEWBOX.height}
        height={size}
        viewBox={viewBoxOf(WI_VIEWBOX)}
        fill="none"
        data-corp-brand-mark=""
        aria-hidden="true"
      >
        <defs><WiWorkGradient id={wiGradientId} variant="wi" /></defs>
        <path d={WIWORK_WI_PATH} fill={`url(#${wiGradientId})`} />
      </svg>
    )
  }
  return (
    <svg
      width={(size * 645) / 151}
      height={size}
      viewBox={WIWORK_LOGO_VIEWBOX}
      fill="none"
      data-corp-hero-logo=""
      aria-hidden="true"
    >
      <defs>
        <WiWorkGradient id={wiGradientId} variant="wi" />
        <WiWorkGradient id={innerGradientId} variant="inner" />
      </defs>
      <path d={WIWORK_WORK_PATH} fill={WORK_FILL} />
      <path d={WIWORK_WORK_INNER_PATH} fill={`url(#${innerGradientId})`} />
      <path d={WIWORK_WI_PATH} fill={`url(#${wiGradientId})`} />
    </svg>
  )
}

/**
 * Reserve the sidebar brand-name seat without drawing: the complete logo in
 * the mark seat already includes the wordmark, and this occupant keeps the
 * shell's local-build fallback label from rendering.
 * @returns `null`.
 */
export function CorpBrandName(): null {
  return null
}
