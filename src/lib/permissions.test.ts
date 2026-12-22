import { describe, expect, it } from 'vitest'

import { can, maskName } from './permissions'

describe('can', () => {
  it('gives each role only its own permissions', () => {
    expect(can('admin', 'orders:refund')).toBe(true)
    expect(can('analyst', 'orders:export')).toBe(true)
    expect(can('analyst', 'orders:refund')).toBe(false)
    expect(can('viewer', 'customers:view')).toBe(false)
  })
})

describe('maskName', () => {
  it('keeps the first letter of each part', () => {
    expect(maskName('Olivia Smith')).toBe('O***** S****')
  })
})
