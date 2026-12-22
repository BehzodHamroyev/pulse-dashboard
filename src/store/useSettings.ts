import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Filters } from '../data/types'
import type { Role } from '../lib/permissions'

export type Theme = 'light' | 'dark'

interface SettingsState {
  theme: Theme
  role: Role
  filters: Filters
  setTheme: (theme: Theme) => void
  setRole: (role: Role) => void
  setFilters: (patch: Partial<Filters>) => void
}

const systemTheme = (): Theme => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

/** UI settings that survive a reload. Server data lives in TanStack Query, not here. */
export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: systemTheme(),
      role: 'admin',
      filters: { rangeDays: 30, channel: 'all', region: 'all' },
      setTheme: (theme) => set({ theme }),
      setRole: (role) => set({ role }),
      setFilters: (patch) => set((state) => ({ filters: { ...state.filters, ...patch } })),
    }),
    { name: 'pulse-settings' },
  ),
)
