import { getOrders, updateOrder } from '../data/database'
import type { Filters, Order } from '../data/types'
import { computeKpis, dailySeries, groupBy, splitByPeriod, type DailyPoint, type Kpis, type Slice } from '../lib/metrics'

export interface DashboardData {
  kpis: Kpis
  daily: DailyPoint[]
  byChannel: Slice[]
  byCategory: Slice[]
  byRegion: Slice[]
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Adds network-like latency; `?fail` in the URL makes every request fail, to show the error state. */
async function network(): Promise<void> {
  await wait(250 + Math.random() * 450)
  if (new URLSearchParams(window.location.search).has('fail')) {
    throw new Error('The server did not respond. Please try again.')
  }
}

export async function fetchDashboard(filters: Filters): Promise<DashboardData> {
  await network()
  const now = new Date()
  const split = splitByPeriod(getOrders(), filters, now)
  return {
    kpis: computeKpis(split),
    daily: dailySeries(split.current, filters.rangeDays, now),
    byChannel: groupBy(split.current, 'channel'),
    byCategory: groupBy(split.current, 'category'),
    byRegion: groupBy(split.current, 'region'),
  }
}

export async function fetchOrders(filters: Filters): Promise<Order[]> {
  await network()
  return splitByPeriod(getOrders(), filters, new Date()).current.slice().reverse()
}

export async function refundOrder(id: string): Promise<Order> {
  await network()
  return updateOrder(id, { status: 'refunded' })
}
