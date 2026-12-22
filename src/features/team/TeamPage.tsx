import { useState } from 'react'

import { Card } from '../../components/ui/Card'
import { StateMessage } from '../../components/ui/StateMessage'
import { can, ROLE_LABELS, ROLES, type Role } from '../../lib/permissions'
import { useSettings } from '../../store/useSettings'

interface Member {
  id: number
  name: string
  email: string
  role: Role
}

const INITIAL_TEAM: Member[] = [
  { id: 1, name: 'Dana Whitfield', email: 'dana@example.com', role: 'admin' },
  { id: 2, name: 'Marco Bellini', email: 'marco@example.com', role: 'analyst' },
  { id: 3, name: 'Priya Raman', email: 'priya@example.com', role: 'analyst' },
  { id: 4, name: 'Tom Okoye', email: 'tom@example.com', role: 'viewer' },
  { id: 5, name: 'Elena Sorokina', email: 'elena@example.com', role: 'viewer' },
]

export function TeamPage() {
  const role = useSettings((state) => state.role)
  const [team, setTeam] = useState(INITIAL_TEAM)

  if (!can(role, 'team:manage')) {
    return (
      <Card>
        <StateMessage kind="locked" title="Admins only" description="Switch the role to Admin in the top bar to manage the team." />
      </Card>
    )
  }

  const changeRole = (id: number, next: Role) => setTeam((members) => members.map((member) => (member.id === id ? { ...member, role: next } : member)))

  return (
    <Card title="Team members" subtitle="Each role sees a different version of the dashboard">
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {team.map((member) => (
          <li key={member.id} className="flex flex-wrap items-center gap-3 py-3">
            <span className="grid size-9 place-items-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
              {member.name
                .split(' ')
                .map((part) => part[0])
                .join('')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{member.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{member.email}</p>
            </div>
            <label className="text-sm">
              <span className="sr-only">Role of {member.name}</span>
              <select
                value={member.role}
                onChange={(event) => changeRole(member.id, event.target.value as Role)}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 dark:border-slate-700 dark:bg-slate-900"
              >
                {ROLES.map((value) => (
                  <option key={value} value={value}>
                    {ROLE_LABELS[value].title}
                  </option>
                ))}
              </select>
            </label>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Demo only: role changes here stay in this browser tab.</p>
    </Card>
  )
}
