import { lazy, Suspense } from 'react'

import { AppShell } from './components/layout/AppShell'
import { Skeleton } from './components/ui/Skeleton'
import { useApplyTheme } from './hooks/useApplyTheme'
import { useHashPage } from './hooks/useHashPage'

// Each page is its own chunk: the charts library loads only with the overview.
const OverviewPage = lazy(() => import('./features/overview/OverviewPage').then((m) => ({ default: m.OverviewPage })))
const OrdersPage = lazy(() => import('./features/orders/OrdersPage').then((m) => ({ default: m.OrdersPage })))
const TeamPage = lazy(() => import('./features/team/TeamPage').then((m) => ({ default: m.TeamPage })))

export function App() {
  useApplyTheme()
  const page = useHashPage()
  return (
    <AppShell page={page}>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        {page === 'overview' && <OverviewPage />}
        {page === 'orders' && <OrdersPage />}
        {page === 'team' && <TeamPage />}
      </Suspense>
    </AppShell>
  )
}
