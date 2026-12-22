import { formatMoney, formatNumber, formatPercent } from '../../lib/format'
import type { Kpis } from '../../lib/metrics'
import { KpiCard } from './KpiCard'

export function KpiGrid({ kpis }: { kpis?: Kpis }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      <KpiCard label="Revenue" metric={kpis?.revenueCents} format={formatMoney} />
      <KpiCard label="Orders" metric={kpis?.orders} format={formatNumber} />
      <KpiCard label="Average order" metric={kpis?.averageOrderCents} format={formatMoney} />
      <KpiCard label="Refund rate" metric={kpis?.refundRate} format={formatPercent} lowerIsBetter />
    </div>
  )
}
