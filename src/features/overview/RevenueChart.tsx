import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { Card } from '../../components/ui/Card'
import { Skeleton } from '../../components/ui/Skeleton'
import { useChartColors } from '../../hooks/useChartColors'
import { formatMoney, formatMoneyCompact } from '../../lib/format'
import type { DailyPoint } from '../../lib/metrics'
import { ChartTooltip } from './ChartTooltip'

export function RevenueChart({ data }: { data?: DailyPoint[] }) {
  const colors = useChartColors()
  return (
    <Card title="Revenue over time" subtitle="Paid orders per day" className="xl:col-span-2">
      <div className="h-72">
        {!data ? (
          <Skeleton className="h-full w-full" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colors.primary} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={colors.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={colors.grid} vertical={false} />
              <XAxis dataKey="label" tick={{ fill: colors.axis, fontSize: 12 }} tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis tickFormatter={formatMoneyCompact} tick={{ fill: colors.axis, fontSize: 12 }} tickLine={false} axisLine={false} width={60} />
              <Tooltip content={(props) => <ChartTooltip {...props} format={formatMoney} />} />
              <Area type="monotone" dataKey="revenueCents" name="Revenue" stroke={colors.primary} strokeWidth={2} fill="url(#revenueFill)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  )
}
