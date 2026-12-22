import { Menu } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import type { Page } from '../../hooks/useHashPage'
import { RoleSwitcher } from '../controls/RoleSwitcher'
import { ThemeToggle } from '../controls/ThemeToggle'
import { Sidebar } from './Sidebar'

const TITLES: Record<Page, string> = { overview: 'Sales overview', orders: 'Orders', team: 'Team' }

export function AppShell({ page, children }: { page: Page; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="flex min-h-screen">
      <Sidebar page={page} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur sm:px-6 dark:border-slate-800 dark:bg-slate-950/80">
          <button type="button" onClick={() => setMenuOpen(true)} className="rounded-md p-1.5 text-slate-600 lg:hidden dark:text-slate-300" aria-label="Open menu">
            <Menu className="size-5" />
          </button>
          <h1 className="truncate text-lg font-semibold">{TITLES[page]}</h1>
          <div className="ml-auto flex items-center gap-2">
            <RoleSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 space-y-6 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  )
}
