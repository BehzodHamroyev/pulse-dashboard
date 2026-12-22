import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { Card } from '../../components/ui/Card'
import { Skeleton } from '../../components/ui/Skeleton'
import { useChartColors } from '../../hooks/useChartColors'
import { formatMoney, formatMoneyCompact } from '../../lib/format'
import type { Slice } from '../../lib/metrics'
import { ChartTooltip } from './ChartTooltip'

export function CategoryBars({ data }: { data?: Slice[] }) {
  const colors = useChartColors()
  return (
    <Card title="Revenue by category">
      <div className="h-64">
        {!data ? (
          <Skeleton className="h-full w-full" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 0 }}>
              <CartesianGrid stroke={colors.grid} horizontal={false} />
              <XAxis type="number" tickFormatter={formatMoneyCompact} tick={{ fill: colors.axis, fontSize: 12 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: colors.axis, fontSize: 12 }} tickLine={false} axisLine={false} width={84} />
              <Tooltip cursor={{ fill: colors.grid, opacity: 0.4 }} content={(props) => <ChartTooltip {...props} format={formatMoney} />} />
              <Bar dataKey="revenueCents" name="Revenue" fill={colors.primary} radius={[0, 6, 6, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  )
}
