import type { Filters } from '../data/types'

/** Hierarchical keys: invalidating `all` refreshes every list and every filter combination. */
export const dashboardKeys = {
  all: ['dashboard'] as const,
  detail: (filters: Filters) => [...dashboardKeys.all, filters] as const,
}

export const orderKeys = {
  all: ['orders'] as const,
  list: (filters: Filters) => [...orderKeys.all, 'list', filters] as const,
}
