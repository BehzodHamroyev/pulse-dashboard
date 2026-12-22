import clsx from 'clsx'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

import { Skeleton } from '../../components/ui/Skeleton'
import { formatChange } from '../../lib/format'
import type { Metric } from '../../lib/metrics'

interface KpiCardProps {
  label: string
  metric?: Metric
  format: (value: number) => string
  /** For metrics like the refund rate, going down is the good direction. */
  lowerIsBetter?: boolean
}

export function KpiCard({ label, metric, format, lowerIsBetter = false }: KpiCardProps) {
  if (!metric) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="mt-3 h-8 w-32" />
        <Skeleton className="mt-3 h-4 w-20" />
      </div>
    )
  }
  const { value, change } = metric
  const good = change != null && (lowerIsBetter ? change < 0 : change > 0)
  const Arrow = change != null && change < 0 ? ArrowDownRight : ArrowUpRight
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl">{format(value)}</p>
      {change == null ? (
        <p className="mt-2 text-xs text-slate-400">No earlier data</p>
      ) : (
        <p className="mt-2 flex items-center gap-1 text-xs">
          <span className={clsx('inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium', good ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400')}>
            <Arrow className="size-3" aria-hidden />
            {formatChange(change)}
          </span>
          <span className="hidden text-slate-500 sm:inline dark:text-slate-400">vs previous period</span>
        </p>
      )}
    </div>
  )
}
