import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import { Card } from '../../components/ui/Card'
import { Skeleton } from '../../components/ui/Skeleton'
import { useChartColors } from '../../hooks/useChartColors'
import { formatMoney, formatPercent } from '../../lib/format'
import type { Slice } from '../../lib/metrics'
import { ChartTooltip } from './ChartTooltip'

export function ChannelDonut({ data }: { data?: Slice[] }) {
  const colors = useChartColors()
  const total = data?.reduce((sum, slice) => sum + slice.revenueCents, 0) ?? 0
  // Recharts 3 reads each slice's color from its own `fill` field (Cell is deprecated).
  const slices = data?.map((slice, i) => ({ ...slice, fill: colors.series[i % colors.series.length] }))
  return (
    <Card title="Revenue by channel">
      {!slices ? (
        <Skeleton className="h-72 w-full" />
      ) : (
        <div className="flex h-72 flex-col">
          <div className="min-h-0 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={slices} dataKey="revenueCents" nameKey="name" innerRadius="60%" outerRadius="90%" paddingAngle={2} stroke="none" />
                <Tooltip content={(props) => <ChartTooltip {...props} format={formatMoney} />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
            {slices.map((slice) => (
              <li key={slice.name} className="flex items-center gap-2">
                <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: slice.fill }} />
                <span className="truncate text-slate-600 dark:text-slate-300">{slice.name}</span>
                <span className="ml-auto font-medium tabular-nums">{total ? formatPercent(slice.revenueCents / total) : '—'}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  )
}
