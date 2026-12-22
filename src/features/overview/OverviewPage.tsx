import { RefreshCw } from 'lucide-react'

import { FilterBar } from '../../components/controls/FilterBar'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { StateMessage } from '../../components/ui/StateMessage'
import { useDashboard } from '../../hooks/useDashboard'
import { CategoryBars } from './CategoryBars'
import { ChannelDonut } from './ChannelDonut'
import { KpiGrid } from './KpiGrid'
import { LiveFeed } from './LiveFeed'
import { RegionList } from './RegionList'
import { RevenueChart } from './RevenueChart'

export function OverviewPage() {
  const { data, isError, error, refetch, isFetching } = useDashboard()

  if (isError && !data) {
    return (
      <>
        <FilterBar />
        <Card>
          <StateMessage
            kind="error"
            title="Could not load the dashboard"
            description={error instanceof Error ? error.message : undefined}
            action={
              <Button onClick={() => void refetch()} disabled={isFetching}>
                <RefreshCw className="size-4" aria-hidden /> Try again
              </Button>
            }
          />
        </Card>
      </>
    )
  }

  const empty = data && data.kpis.orders.value === 0

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <FilterBar />
        {isFetching && data && <span className="text-xs text-slate-500 dark:text-slate-400">Updating…</span>}
      </div>
      <KpiGrid kpis={data?.kpis} />
      {empty ? (
        <Card>
          <StateMessage kind="empty" title="No orders for these filters" description="Try a longer period or another channel or region." />
        </Card>
      ) : (
        <>
          <div className="grid gap-6 xl:grid-cols-3">
            <RevenueChart data={data?.daily} />
            <ChannelDonut data={data?.byChannel} />
          </div>
          <div className="grid gap-6 xl:grid-cols-3">
            <CategoryBars data={data?.byCategory} />
            <RegionList data={data?.byRegion} />
            <LiveFeed />
          </div>
        </>
      )}
    </>
  )
}
