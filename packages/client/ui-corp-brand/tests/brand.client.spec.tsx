// @vitest-environment jsdom
import { Context } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { SlotRegistry } from '@deepseek-ai/dsh-client-ui-renderer/client'
import { apply, inject } from '../src/client/index.ts'
import { CorpBrandMark, CorpBrandName } from '../src/client/Brand.tsx'
import { apply as hostApply } from '../src/index.ts'

afterEach(() => {
  cleanup()
})

const BRAND_SLOTS = [
  'sidebar.brand.mark',
  'sidebar.brand.name',
  'conversation.hero.brand.mark',
] as const

const SHADOW_RANK = -10

async function bench(declare = true) {
  const ctx = new Context()
  await ctx.plugin(SlotRegistry).await()
  const slots = ctx.get('slots') as SlotRegistry
  const declareHoles = () => slots.register({
    name: 'root',
    children: Object.fromEntries(BRAND_SLOTS.map(name => [name, { kind: 'single', scope: 'root' }])),
  } as never, () => null)
  const disposeHoles = declare ? declareHoles() : undefined
  return { ctx, slots, declareHoles, disposeHoles }
}

describe('internal browser-brand plugin', () => {
  it('keeps the host Loader entry inert', () => {
    expect(hostApply).not.toThrow()
  })

  it('requires only the slot registry', () => {
    expect(inject).toEqual(['slots'])
  })

  it('fills the brand seats at shadowing rank and releases them on teardown', async () => {
    const subject = await bench()
    const fiber = subject.ctx.plugin({ inject: [...inject], apply })
    try {
      await fiber.await()
      for (const slot of BRAND_SLOTS) {
        const entries = subject.slots.entries(slot)
        expect(entries).toHaveLength(1)
        expect(entries[0]?.options.priority).toBe(SHADOW_RANK)
      }
    } finally {
      await fiber.dispose()
    }
    for (const slot of BRAND_SLOTS) expect(subject.slots.entries(slot)).toHaveLength(0)
  })

  it('waits for declarations that arrive after apply', async () => {
    const subject = await bench(false)
    const fiber = subject.ctx.plugin({ inject: [...inject], apply })
    try {
      await fiber.await()
      for (const slot of BRAND_SLOTS) expect(subject.slots.entries(slot)).toHaveLength(0)
      subject.declareHoles()
      await Promise.resolve()
      for (const slot of BRAND_SLOTS) expect(subject.slots.entries(slot)).toHaveLength(1)
    } finally {
      await fiber.dispose()
    }
  })

  it('renders the placeholder mark at the host size and the wordmark as SVG artwork', () => {
    const mark = render(<CorpBrandMark size={34} />)
    const markSvg = mark.container.querySelector('svg')
    expect(markSvg?.getAttribute('width')).toBe('34')
    expect(markSvg?.getAttribute('height')).toBe('25.5')
    mark.unmount()

    const name = render(<CorpBrandName />)
    expect(name.container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 85 24')
    name.unmount()
  })
})
