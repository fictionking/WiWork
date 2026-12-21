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

/** ViewBox crop of the "Wi" monogram inside the full 645×151 logo. */
const WI_VIEWBOX = { x: 16, y: 4, width: 197, height: 143 } as const

/**
 * ViewBox crop of the "Work" wordmark inside the full 645×151 logo. Its left
 * edge meets the mark crop at x=213 so the sidebar lockup preserves the
 * original SVG spacing without a CSS gap.
 */
const WORK_VIEWBOX = { x: 213, y: 4, width: 425, height: 143 } as const

/** Sidebar wordmark height in px; the brand row itself is 24px high. */
const NAME_HEIGHT = 24

/** Presentation supplied by every brand-mark slot this package occupies. */
type CorpBrandMarkProps = SidebarBrandMarkOwnerProps | HeroBrandMarkOwnerProps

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
 * Render the WiWork "Wi" monogram for the sidebar brand-mark seat.
 * @param props - Host-supplied mark presentation.
 * @returns the WiWork monogram SVG.
 */
export function CorpBrandMark({ size }: CorpBrandMarkProps): ReactNode {
  const gradientId = svgId(useId())
  return (
    <svg
      width={(size * WI_VIEWBOX.width) / WI_VIEWBOX.height}
      height={size}
      viewBox={viewBoxOf(WI_VIEWBOX)}
      fill="none"
      data-corp-brand-mark=""
      aria-hidden="true"
    >
      <defs><WiWorkGradient id={gradientId} variant="wi" /></defs>
      <path d={WIWORK_WI_PATH} fill={`url(#${gradientId})`} />
    </svg>
  )
}

/**
 * Render the WiWork "Work" wordmark for the sidebar brand-name seat.
 * @returns the WiWork wordmark SVG.
 */
export function CorpBrandName(): ReactNode {
  const gradientId = svgId(useId())
  return (
    <svg
      width={(NAME_HEIGHT * WORK_VIEWBOX.width) / WORK_VIEWBOX.height}
      height={NAME_HEIGHT}
      viewBox={viewBoxOf(WORK_VIEWBOX)}
      fill="none"
      aria-hidden="true"
    >
      <defs><WiWorkGradient id={gradientId} variant="inner" /></defs>
      <path d={WIWORK_WORK_PATH} fill={WORK_FILL} />
      <path d={WIWORK_WORK_INNER_PATH} fill={`url(#${gradientId})`} />
    </svg>
  )
}

/**
 * Render the complete WiWork logo for the blank-home hero brand-mark seat.
 * @param props - Host-supplied hero mark presentation.
 * @returns the complete WiWork logo SVG.
 */
export function CorpBrandLogo({ size }: HeroBrandMarkOwnerProps): ReactNode {
  const wiGradientId = svgId(useId())
  const innerGradientId = svgId(useId())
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
