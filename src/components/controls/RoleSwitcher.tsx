import { ShieldCheck } from 'lucide-react'

import { ROLE_LABELS, ROLES, type Role } from '../../lib/permissions'
import { useSettings } from '../../store/useSettings'

/** Lets a visitor try the dashboard as each role; in a real app the role comes from the session. */
export function RoleSwitcher() {
  const role = useSettings((state) => state.role)
  const setRole = useSettings((state) => state.setRole)
  return (
    <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white pl-2.5 text-sm dark:border-slate-700 dark:bg-slate-900" title={ROLE_LABELS[role].description}>
      <ShieldCheck className="size-4 text-indigo-500" aria-hidden />
      <span className="sr-only">View as role</span>
      <select value={role} onChange={(event) => setRole(event.target.value as Role)} className="h-9 rounded-lg bg-transparent pr-2 font-medium focus-visible:outline-2 focus-visible:outline-indigo-500">
        {ROLES.map((value) => (
          <option key={value} value={value}>
            {ROLE_LABELS[value].title}
          </option>
        ))}
      </select>
    </label>
  )
}
