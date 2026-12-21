import type { ReactNode } from 'react'
import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type { HeroBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-conversation/client'

/** Native mark viewBox: a 4:3 emblem that sits on the sidebar brand row's 24px line. */
const MARK_VIEWBOX = { width: 24, height: 18 } as const

/** Presentation supplied by every brand-mark slot this package occupies. */
type CorpBrandMarkProps = SidebarBrandMarkOwnerProps | HeroBrandMarkOwnerProps

/**
 * Render the internal placeholder brand mark at the host-requested size.
 * @param props - Host-supplied mark presentation.
 * @returns the internal monogram emblem.
 */
export function CorpBrandMark({ size }: CorpBrandMarkProps): ReactNode {
  return (
    <svg
      width={size}
      height={(size * MARK_VIEWBOX.height) / MARK_VIEWBOX.width}
      viewBox={`0 0 ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}`}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="22.5"
        height="16.5"
        rx="4"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M5.75 5.25 8.35 12.75 12 6.75 15.65 12.75 18.25 5.25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Render the internal placeholder wordmark as text-free SVG artwork.
 * @returns the internal WiWork wordmark.
 */
export function CorpBrandName(): ReactNode {
  return (
    <svg width="85" height="24" viewBox="0 0 85 24" fill="none" aria-hidden="true">
      <path
        d="M1.5 6 6.75 18 11.5 8.5 16.25 18 22 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="26.5" cy="6" r="1.35" fill="currentColor" />
      <path d="M26.5 9.6V18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M30 6 35.2 18 40 8.5 44.8 18 50.5 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="57.4" cy="13.8" r="4.2" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M66.5 9.6V18M66.5 12.6C67.6 10.4 69.4 9.4 71.6 9.6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M77 6V18M82.4 9.6 78 13.8 83 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
