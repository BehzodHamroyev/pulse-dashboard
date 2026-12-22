import { createOrder } from './createOrder'
import { insertOrder } from './database'
import type { Order } from './types'

type Listener = (order: Order) => void

const INTERVAL_MS = 3500
const listeners = new Set<Listener>()
let timer: ReturnType<typeof setInterval> | undefined
let nextId = 900_000

function emit() {
  const order = createOrder(Math.random, nextId++, Date.now())
  insertOrder(order)
  listeners.forEach((listener) => listener(order))
}

/**
 * Simulates a WebSocket channel that pushes new orders.
 * The timer runs only while someone is subscribed.
 */
export function subscribeToOrders(listener: Listener): () => void {
  listeners.add(listener)
  timer ??= setInterval(emit, INTERVAL_MS)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0 && timer) {
      clearInterval(timer)
      timer = undefined
    }
  }
}
