/** Internal WiWork brand occupants: the sidebar brand row and the blank-home hero mark. */
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import { CorpBrandLogo, CorpBrandMark, CorpBrandName } from './Brand.tsx'

/** Required service: the typed UI slot registry. */
export const inject = ['slots']

/**
 * Shadowing rank for every brand-mark cell. The shipped official occupants
 * register at the default rank 0; a single cell renders the lowest rank.
 */
const CORP_BRAND_PRIORITY = -10

/**
 * Fill the sidebar brand row and the blank-home hero brand mark with the
 * WiWork logo artwork, replacing the shipped occupants.
 * @param ctx - Client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.slots.inject('sidebar.brand.mark', () =>
    ctx.slots.inject('sidebar.brand.name', () =>
      ctx.slots.inject('conversation.hero.brand.mark', function* () {
        yield ctx.slots.register({ name: 'sidebar.brand.mark', priority: CORP_BRAND_PRIORITY }, CorpBrandMark)
        yield ctx.slots.register({ name: 'sidebar.brand.name', priority: CORP_BRAND_PRIORITY }, CorpBrandName)
        yield ctx.slots.register({ name: 'conversation.hero.brand.mark', priority: CORP_BRAND_PRIORITY }, CorpBrandLogo)
      })))
}
