import clsx from 'clsx'
import { Pause, Play } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { useLiveOrders } from '../../hooks/useLiveOrders'
import { formatMoneyExact, formatTime } from '../../lib/format'
import { can, maskName } from '../../lib/permissions'
import { useSettings } from '../../store/useSettings'

export function LiveFeed() {
  const [paused, setPaused] = useState(false)
  const orders = useLiveOrders(paused)
  const role = useSettings((state) => state.role)
  const showNames = can(role, 'customers:view')

  return (
    <Card
      title="Live orders"
      subtitle="Pushed every few seconds; KPIs refresh on their own"
      action={
        <Button size="sm" variant="ghost" onClick={() => setPaused((value) => !value)} aria-pressed={paused}>
          {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
          {paused ? 'Resume' : 'Pause'}
        </Button>
      }
    >
      <div className="mb-3 flex items-center gap-2 text-xs font-medium">
        <span className="relative flex size-2">
          {!paused && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />}
          <span className={clsx('relative inline-flex size-2 rounded-full', paused ? 'bg-slate-400' : 'bg-emerald-500')} />
        </span>
        <span className={paused ? 'text-slate-500' : 'text-emerald-600 dark:text-emerald-400'}>{paused ? 'Paused' : 'Connected'}</span>
      </div>
      {orders.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">{paused ? 'The stream is paused.' : 'Waiting for the next order…'}</p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-800" aria-live="polite">
          {orders.map((order) => (
            <li key={order.id} className="animate-slide-in flex items-center gap-3 py-2.5 text-sm">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{showNames ? order.customer : maskName(order.customer)}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  {order.category} · {order.channel} · {order.region}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold tabular-nums">{formatMoneyExact(order.amountCents)}</p>
                <p className="text-xs text-slate-500 tabular-nums dark:text-slate-400">{formatTime(order.createdAt)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
