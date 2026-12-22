import { generateOrders } from './generateOrders'
import type { Order } from './types'

/** Two longest ranges back to back, so every range can be compared with the period before it. */
const HISTORY_DAYS = 180

let orders: Order[] | null = null

/** An in-memory "database" standing in for a real backend. */
export function getOrders(): Order[] {
  orders ??= generateOrders(HISTORY_DAYS, new Date())
  return orders
}

export function insertOrder(order: Order): void {
  getOrders().push(order)
}

export function updateOrder(id: string, patch: Partial<Order>): Order {
  const all = getOrders()
  const index = all.findIndex((order) => order.id === id)
  if (index === -1) throw new Error(`Order ${id} not found`)
  all[index] = { ...all[index], ...patch }
  return all[index]
}
