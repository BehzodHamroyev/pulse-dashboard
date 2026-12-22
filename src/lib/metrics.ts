import { addDays, format, startOfDay } from 'date-fns'

import type { Filters, Order } from '../data/types'

export interface Metric {
  value: number
  /** Change against the previous period as a fraction (0.12 = +12%); null when there is nothing to compare with. */
  change: number | null
}

export interface Kpis {
  revenueCents: Metric
  orders: Metric
  averageOrderCents: Metric
  refundRate: Metric
}

export interface DailyPoint {
  date: string
  label: string
  revenueCents: number
  orders: number
}

export interface Slice {
  name: string
  revenueCents: number
  orders: number
}

export interface PeriodSplit {
  current: Order[]
  previous: Order[]
}

function matches(order: Order, filters: Filters): boolean {
  return (filters.channel === 'all' || order.channel === filters.channel) && (filters.region === 'all' || order.region === filters.region)
}

/** Splits orders into the selected period (ending today) and the same-length period before it. */
export function splitByPeriod(orders: Order[], filters: Filters, now: Date): PeriodSplit {
  const currentStart = addDays(startOfDay(now), -(filters.rangeDays - 1)).getTime()
  const previousStart = addDays(startOfDay(now), -(filters.rangeDays * 2 - 1)).getTime()
  const current: Order[] = []
  const previous: Order[] = []
  for (const order of orders) {
    if (!matches(order, filters)) continue
    if (order.createdAt >= currentStart) current.push(order)
    else if (order.createdAt >= previousStart) previous.push(order)
  }
  return { current, previous }
}

function change(current: number, previous: number): number | null {
  return previous === 0 ? null : (current - previous) / previous
}

function summarize(orders: Order[]) {
  let revenueCents = 0
  let paid = 0
  let refunded = 0
  for (const order of orders) {
    if (order.status === 'paid') {
      revenueCents += order.amountCents
      paid++
    } else if (order.status === 'refunded') {
      refunded++
    }
  }
  return {
    revenueCents,
    orders: orders.length,
    averageOrderCents: paid === 0 ? 0 : Math.round(revenueCents / paid),
    refundRate: orders.length === 0 ? 0 : refunded / orders.length,
  }
}

/** Revenue counts paid orders only; the refund rate is refunded orders out of all orders. */
export function computeKpis({ current, previous }: PeriodSplit): Kpis {
  const now = summarize(current)
  const before = summarize(previous)
  return {
    revenueCents: { value: now.revenueCents, change: change(now.revenueCents, before.revenueCents) },
    orders: { value: now.orders, change: change(now.orders, before.orders) },
    averageOrderCents: { value: now.averageOrderCents, change: change(now.averageOrderCents, before.averageOrderCents) },
    refundRate: { value: now.refundRate, change: change(now.refundRate, before.refundRate) },
  }
}

/** One point per day of the range, days without orders included. */
export function dailySeries(orders: Order[], rangeDays: number, now: Date): DailyPoint[] {
  const first = addDays(startOfDay(now), -(rangeDays - 1))
  const points = Array.from({ length: rangeDays }, (_, i): DailyPoint => {
    const day = addDays(first, i)
    return { date: format(day, 'yyyy-MM-dd'), label: format(day, 'MMM d'), revenueCents: 0, orders: 0 }
  })
  const byDate = new Map(points.map((point) => [point.date, point]))
  for (const order of orders) {
    const point = byDate.get(format(order.createdAt, 'yyyy-MM-dd'))
    if (!point) continue
    point.orders++
    if (order.status === 'paid') point.revenueCents += order.amountCents
  }
  return points
}

/** Paid revenue and order count per value of `key`, largest revenue first. */
export function groupBy(orders: Order[], key: 'channel' | 'region' | 'category'): Slice[] {
  const slices = new Map<string, Slice>()
  for (const order of orders) {
    const name = order[key]
    const slice = slices.get(name) ?? { name, revenueCents: 0, orders: 0 }
    slice.orders++
    if (order.status === 'paid') slice.revenueCents += order.amountCents
    slices.set(name, slice)
  }
  return [...slices.values()].sort((a, b) => b.revenueCents - a.revenueCents)
}
