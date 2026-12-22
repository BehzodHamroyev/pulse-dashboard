import { describe, expect, it } from 'vitest'

import { generateOrders } from './generateOrders'

describe('generateOrders', () => {
  const now = new Date('2026-12-22T12:00:00')

  it('gives the same data for the same seed', () => {
    expect(generateOrders(10, now, 7)).toEqual(generateOrders(10, now, 7))
  })

  it('creates no orders in the future and keeps them in time order', () => {
    const orders = generateOrders(30, now)
    expect(orders.every((o) => o.createdAt <= now.getTime())).toBe(true)
    expect(orders.every((o, i) => i === 0 || orders[i - 1].createdAt <= o.createdAt)).toBe(true)
  })
})
