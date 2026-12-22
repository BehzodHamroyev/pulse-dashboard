import { addDays, isWeekend, startOfDay } from 'date-fns'

import { createOrder } from './createOrder'
import { createRandom } from './random'
import type { Order } from './types'

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Generates `days` days of orders that end at `now`, newest last.
 * Volume grows slowly over time and is higher at weekends, so charts look real.
 */
export function generateOrders(days: number, now: Date, seed = 42): Order[] {
  const random = createRandom(seed)
  const orders: Order[] = []
  const today = startOfDay(now)
  let nextId = 100_000

  for (let daysAgo = days - 1; daysAgo >= 0; daysAgo--) {
    const day = addDays(today, -daysAgo)
    const trend = 1 + (days - daysAgo) / days / 2
    const weekend = isWeekend(day) ? 1.25 : 1
    const count = Math.round(40 * trend * weekend * (0.85 + random() * 0.3))
    const dayStart = day.getTime()
    const dayEnd = daysAgo === 0 ? now.getTime() : dayStart + DAY_MS
    const times = Array.from({ length: count }, () => dayStart + random() * (dayEnd - dayStart)).sort((a, b) => a - b)

    for (const time of times) {
      orders.push(createOrder(random, nextId++, Math.floor(time)))
    }
  }
  return orders
}
