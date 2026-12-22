import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'

import { dashboardKeys, orderKeys } from '../api/queryKeys'
import { subscribeToOrders } from '../data/liveFeed'
import type { Order } from '../data/types'

const MAX_ITEMS = 8
const REFRESH_EVERY_MS = 10_000

/**
 * Listens to the live order stream. A new order does not patch the cache by hand:
 * it marks the queries stale and TanStack Query refetches them, at most every 10 s.
 */
export function useLiveOrders(paused: boolean) {
  const queryClient = useQueryClient()
  const [recent, setRecent] = useState<Order[]>([])
  const lastRefresh = useRef(0)

  useEffect(() => {
    if (paused) return
    return subscribeToOrders((order) => {
      setRecent((items) => [order, ...items].slice(0, MAX_ITEMS))
      const now = Date.now()
      if (now - lastRefresh.current >= REFRESH_EVERY_MS) {
        lastRefresh.current = now
        void queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
        void queryClient.invalidateQueries({ queryKey: orderKeys.all })
      }
    })
  }, [paused, queryClient])

  return recent
}
