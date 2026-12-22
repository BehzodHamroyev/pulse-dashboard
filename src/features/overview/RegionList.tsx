import { Card } from '../../components/ui/Card'
import { Skeleton } from '../../components/ui/Skeleton'
import { formatMoney, formatNumber } from '../../lib/format'
import type { Slice } from '../../lib/metrics'

export function RegionList({ data }: { data?: Slice[] }) {
  const max = data?.[0]?.revenueCents ?? 0
  return (
    <Card title="Top regions">
      {!data ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-8 w-full" />
          ))}
        </div>
      ) : (
        <ul className="space-y-4">
          {data.map((region) => (
            <li key={region.name}>
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium">{region.name}</span>
                <span className="tabular-nums">{formatMoney(region.revenueCents)}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-indigo-500" style={{ width: `${max ? (region.revenueCents / max) * 100 : 0}%` }} />
                </div>
                <span className="w-20 text-right text-xs text-slate-500 tabular-nums dark:text-slate-400">{formatNumber(region.orders)} orders</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
