import { Undo2 } from 'lucide-react'

import { Button } from '../../components/ui/Button'
import type { Order } from '../../data/types'
import { useRefundOrder } from '../../hooks/useOrders'

export function RefundButton({ order }: { order: Order }) {
  const refund = useRefundOrder()
  if (order.status !== 'paid') return null
  return (
    <Button size="sm" variant="ghost" onClick={() => refund.mutate(order.id)} disabled={refund.isPending} title={`Refund ${order.id}`}>
      <Undo2 className="size-3.5" aria-hidden />
      {refund.isPending ? 'Refunding…' : 'Refund'}
    </Button>
  )
}
