import { describe, expect, it } from 'vitest'

import { ordersToCsv } from './csv'

describe('ordersToCsv', () => {
  it('writes a header and quotes values that contain commas', () => {
    const csv = ordersToCsv([
      { id: 'ORD-1', createdAt: 0, customer: 'Smith, Olivia', region: 'Europe', channel: 'Web', category: 'Home', amountCents: 12_345, status: 'paid' },
    ])
    const [header, row] = csv.split('\n')
    expect(header).toBe('Order,Date,Customer,Channel,Region,Category,Status,Amount (USD)')
    expect(row).toContain('"Smith, Olivia"')
    expect(row.endsWith('123.45')).toBe(true)
  })
})
