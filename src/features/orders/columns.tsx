import { createColumnHelper, type ColumnDef } from '@tanstack/react-table'

import { StatusBadge } from '../../components/ui/StatusBadge'
import type { Order } from '../../data/types'
import { formatDateTime, formatMoneyExact } from '../../lib/format'
import { can, maskName, type Role } from '../../lib/permissions'
import { RefundButton } from './RefundButton'

const column = createColumnHelper<Order>()

/** Columns depend on the role: names are masked for viewers and only admins get the refund action. */
export function buildColumns(role: Role) {
  const showNames = can(role, 'customers:view')
  // Accessor columns hold different value types, so the shared list uses TanStack's documented `any` value type.
  const columns: ColumnDef<Order, any>[] = [
    column.accessor('id', { header: 'Order', cell: (info) => <span className="font-mono text-xs">{info.getValue()}</span> }),
    column.accessor('createdAt', { header: 'Date', cell: (info) => <span className="whitespace-nowrap">{formatDateTime(info.getValue())}</span> }),
    column.accessor('customer', {
      header: 'Customer',
      cell: (info) => (showNames ? info.getValue() : <span className="text-slate-400">{maskName(info.getValue())}</span>),
      enableGlobalFilter: showNames,
    }),
    column.accessor('channel', { header: 'Channel' }),
    column.accessor('region', { header: 'Region' }),
    column.accessor('category', { header: 'Category' }),
    column.accessor('status', { header: 'Status', cell: (info) => <StatusBadge status={info.getValue()} /> }),
    column.accessor('amountCents', {
      header: () => <span className="block text-right">Amount</span>,
      cell: (info) => <span className="block text-right font-medium tabular-nums">{formatMoneyExact(info.getValue())}</span>,
    }),
  ]
  if (can(role, 'orders:refund')) {
    columns.push(column.display({ id: 'actions', header: () => <span className="sr-only">Actions</span>, cell: (info) => <RefundButton order={info.row.original} /> }))
  }
  return columns
}
