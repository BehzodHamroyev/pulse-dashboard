export const CHANNELS = ['Web', 'Mobile app', 'Marketplace', 'Retail'] as const
export const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'] as const
export const CATEGORIES = ['Electronics', 'Home', 'Fashion', 'Sports', 'Beauty'] as const
export const ORDER_STATUSES = ['paid', 'pending', 'refunded'] as const
export const RANGES = [7, 30, 90] as const

export type Channel = (typeof CHANNELS)[number]
export type Region = (typeof REGIONS)[number]
export type Category = (typeof CATEGORIES)[number]
export type OrderStatus = (typeof ORDER_STATUSES)[number]
export type RangeDays = (typeof RANGES)[number]

export interface Order {
  id: string
  /** Unix time in milliseconds. */
  createdAt: number
  customer: string
  region: Region
  channel: Channel
  category: Category
  /** Money is kept in integer cents to avoid floating point errors. */
  amountCents: number
  status: OrderStatus
}

export interface Filters {
  rangeDays: RangeDays
  channel: Channel | 'all'
  region: Region | 'all'
}
