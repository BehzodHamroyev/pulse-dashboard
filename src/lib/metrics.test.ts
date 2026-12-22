import { describe, expect, it } from 'vitest'

import type { Filters, Order } from '../data/types'
import { computeKpis, dailySeries, groupBy, splitByPeriod } from './metrics'

const NOW = new Date('2026-12-22T12:00:00')
const DAY = 24 * 60 * 60 * 1000

function order(daysAgo: number, patch: Partial<Order> = {}): Order {
  return {
    id: `ORD-${daysAgo}-${Math.random()}`,
    createdAt: NOW.getTime() - daysAgo * DAY,
    customer: 'Olivia Smith',
    region: 'Europe',
    channel: 'Web',
    category: 'Home',
    amountCents: 10_000,
    status: 'paid',
    ...patch,
  }
}

const ALL: Filters = { rangeDays: 7, channel: 'all', region: 'all' }

describe('splitByPeriod', () => {
  it('puts orders in the current or previous period and drops older ones', () => {
    const orders = [order(0), order(6), order(7), order(13), order(14)]
    const { current, previous } = splitByPeriod(orders, ALL, NOW)
    expect(current).toHaveLength(2)
    expect(previous).toHaveLength(2)
  })

  it('applies the channel and region filters', () => {
    const orders = [order(1), order(1, { channel: 'Retail' }), order(1, { region: 'Asia Pacific' })]
    expect(splitByPeriod(orders, { ...ALL, channel: 'Retail' }, NOW).current).toHaveLength(1)
    expect(splitByPeriod(orders, { ...ALL, region: 'Europe' }, NOW).current).toHaveLength(2)
  })
})

describe('computeKpis', () => {
  it('counts revenue from paid orders only and compares with the previous period', () => {
    const current = [order(1), order(1), order(1, { status: 'refunded' }), order(1, { status: 'pending' })]
    const previous = [order(8), order(8, { amountCents: 30_000 })]
    const kpis = computeKpis({ current, previous })
    expect(kpis.revenueCents.value).toBe(20_000)
    expect(kpis.revenueCents.change).toBe(-0.5)
    expect(kpis.orders.value).toBe(4)
    expect(kpis.averageOrderCents.value).toBe(10_000)
    expect(kpis.refundRate.value).toBe(0.25)
  })

  it('returns null change when the previous period is empty', () => {
    const kpis = computeKpis({ current: [order(1)], previous: [] })
    expect(kpis.revenueCents.change).toBeNull()
  })

  it('handles an empty period without dividing by zero', () => {
    const kpis = computeKpis({ current: [], previous: [] })
    expect(kpis.averageOrderCents.value).toBe(0)
    expect(kpis.refundRate.value).toBe(0)
  })
})

describe('dailySeries', () => {
  it('returns one point per day, including days without orders', () => {
    const series = dailySeries([order(0), order(0), order(2, { status: 'refunded' })], 7, NOW)
    expect(series).toHaveLength(7)
    expect(series.at(-1)).toMatchObject({ orders: 2, revenueCents: 20_000 })
    expect(series.at(-3)).toMatchObject({ orders: 1, revenueCents: 0 })
    expect(series[0].orders).toBe(0)
  })
})

describe('groupBy', () => {
  it('sums paid revenue per group, largest first', () => {
    const slices = groupBy([order(1, { channel: 'Retail' }), order(1), order(1, { amountCents: 50_000 })], 'channel')
    expect(slices.map((s) => s.name)).toEqual(['Web', 'Retail'])
    expect(slices[0]).toMatchObject({ revenueCents: 60_000, orders: 2 })
  })
})
