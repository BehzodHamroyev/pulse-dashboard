import clsx from 'clsx'

import type { OrderStatus } from '../../data/types'

const STYLES: Record<OrderStatus, string> = {
  paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400',
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400',
  refunded: 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
}

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={clsx('inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize', STYLES[status])}>{status}</span>
}
