import { RefreshCw } from 'lucide-react'

import { FilterBar } from '../../components/controls/FilterBar'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Skeleton } from '../../components/ui/Skeleton'
import { StateMessage } from '../../components/ui/StateMessage'
import { useOrders } from '../../hooks/useOrders'
import { OrdersTable } from './OrdersTable'

export function OrdersPage() {
  const { data, isPending, isError, error, refetch, isFetching } = useOrders()
  return (
    <>
      <FilterBar />
      <Card>
        {isPending ? (
          <div className="space-y-3">
            <Skeleton className="h-9 w-72" />
            {Array.from({ length: 8 }, (_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : isError && !data ? (
          <StateMessage
            kind="error"
            title="Could not load orders"
            description={error instanceof Error ? error.message : undefined}
            action={
              <Button onClick={() => void refetch()} disabled={isFetching}>
                <RefreshCw className="size-4" aria-hidden /> Try again
              </Button>
            }
          />
        ) : (
          <OrdersTable orders={data ?? []} />
        )}
      </Card>
    </>
  )
}
