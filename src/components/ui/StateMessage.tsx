import { Inbox, Lock, TriangleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

const ICONS = { error: TriangleAlert, empty: Inbox, locked: Lock }

interface StateMessageProps {
  kind: keyof typeof ICONS
  title: string
  description?: string
  action?: ReactNode
}

/** One component for the error, empty and no-access states, so they look the same everywhere. */
export function StateMessage({ kind, title, description, action }: StateMessageProps) {
  const Icon = ICONS[kind]
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-4 py-12 text-center">
      <div className={kind === 'error' ? 'rounded-full bg-rose-100 p-3 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400' : 'rounded-full bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}>
        <Icon className="size-5" aria-hidden />
      </div>
      <p className="font-medium">{title}</p>
      {description && <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
