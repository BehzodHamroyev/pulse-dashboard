import clsx from 'clsx'
import { Activity, LayoutDashboard, Lock, ShoppingCart, Users, X } from 'lucide-react'

import type { Page } from '../../hooks/useHashPage'
import { can } from '../../lib/permissions'
import { useSettings } from '../../store/useSettings'

const NAV: { page: Page; label: string; icon: typeof LayoutDashboard }[] = [
  { page: 'overview', label: 'Overview', icon: LayoutDashboard },
  { page: 'orders', label: 'Orders', icon: ShoppingCart },
  { page: 'team', label: 'Team', icon: Users },
]

interface SidebarProps {
  page: Page
  open: boolean
  onClose: () => void
}

export function Sidebar({ page, open, onClose }: SidebarProps) {
  const role = useSettings((state) => state.role)
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={onClose} aria-hidden />}
      <aside
        className={clsx(
          'fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white px-4 py-5 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="mb-8 flex items-center justify-between px-2">
          <a href="#/overview" className="flex items-center gap-2 text-lg font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-indigo-600 text-white">
              <Activity className="size-4" aria-hidden />
            </span>
            Pulse
          </a>
          <button type="button" onClick={onClose} className="rounded-md p-1 text-slate-500 lg:hidden" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1" aria-label="Main">
          {NAV.map(({ page: target, label, icon: Icon }) => {
            const locked = target === 'team' && !can(role, 'team:manage')
            return (
              <a
                key={target}
                href={`#/${target}`}
                onClick={onClose}
                aria-current={page === target ? 'page' : undefined}
                className={clsx(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition',
                  page === target ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
                {locked && <Lock className="ml-auto size-3.5 text-slate-400" aria-label="Admins only" />}
              </a>
            )
          })}
        </nav>
        <p className="mt-auto rounded-lg bg-slate-100 p-3 text-xs leading-relaxed text-slate-500 dark:bg-slate-800 dark:text-slate-400">
          Demo project. All data is generated in the browser; no real customers or orders.
        </p>
      </aside>
    </>
  )
}
