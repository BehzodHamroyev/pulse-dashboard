export const ROLES = ['admin', 'analyst', 'viewer'] as const
export type Role = (typeof ROLES)[number]

export type Permission = 'customers:view' | 'orders:export' | 'orders:refund' | 'team:manage'

const GRANTS: Record<Role, readonly Permission[]> = {
  admin: ['customers:view', 'orders:export', 'orders:refund', 'team:manage'],
  analyst: ['customers:view', 'orders:export'],
  viewer: [],
}

export const ROLE_LABELS: Record<Role, { title: string; description: string }> = {
  admin: { title: 'Admin', description: 'Everything, including refunds and the team' },
  analyst: { title: 'Analyst', description: 'Sees customers and exports data' },
  viewer: { title: 'Viewer', description: 'Read-only, customer names hidden' },
}

export function can(role: Role, permission: Permission): boolean {
  return GRANTS[role].includes(permission)
}

/** "Olivia Smith" → "O***** S****": keeps the shape of the name without showing it. */
export function maskName(name: string): string {
  return name
    .split(' ')
    .map((part) => (part.length === 0 ? part : part[0] + '*'.repeat(part.length - 1)))
    .join(' ')
}
