import type { Order } from '../data/types'

function escape(value: string | number): string {
  const text = String(value)
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function ordersToCsv(orders: Order[]): string {
  const header = ['Order', 'Date', 'Customer', 'Channel', 'Region', 'Category', 'Status', 'Amount (USD)']
  const rows = orders.map((order) => [
    order.id,
    new Date(order.createdAt).toISOString(),
    order.customer,
    order.channel,
    order.region,
    order.category,
    order.status,
    (order.amountCents / 100).toFixed(2),
  ])
  return [header, ...rows].map((row) => row.map(escape).join(',')).join('\n')
}

export function downloadCsv(filename: string, csv: string): void {
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
