import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { fetchDashboard } from '../api/client'
import { dashboardKeys } from '../api/queryKeys'
import { useSettings } from '../store/useSettings'

export function useDashboard() {
  const filters = useSettings((state) => state.filters)
  return useQuery({
    queryKey: dashboardKeys.detail(filters),
    queryFn: () => fetchDashboard(filters),
    // Keep the old numbers on screen while new filters load, instead of flashing skeletons.
    placeholderData: keepPreviousData,
  })
}
