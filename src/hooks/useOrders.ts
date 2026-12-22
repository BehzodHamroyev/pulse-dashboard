import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { fetchOrders, refundOrder } from '../api/client'
import { dashboardKeys, orderKeys } from '../api/queryKeys'
import { useSettings } from '../store/useSettings'

export function useOrders() {
  const filters = useSettings((state) => state.filters)
  return useQuery({
    queryKey: orderKeys.list(filters),
    queryFn: () => fetchOrders(filters),
    placeholderData: keepPreviousData,
  })
}

export function useRefundOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: refundOrder,
    onSuccess: () => {
      // A refund changes both the table and the KPIs.
      void queryClient.invalidateQueries({ queryKey: orderKeys.all })
      void queryClient.invalidateQueries({ queryKey: dashboardKeys.all })
    },
  })
}
