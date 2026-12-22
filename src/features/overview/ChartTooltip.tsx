interface TooltipEntry {
  value?: unknown
  name?: unknown
  color?: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: readonly TooltipEntry[]
  label?: unknown
  format: (value: number) => string
}

export function ChartTooltip({ active, payload, label, format }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg dark:border-slate-700 dark:bg-slate-900">
      {label != null && <p className="mb-1 font-medium text-slate-900 dark:text-slate-100">{String(label)}</p>}
      {payload.map((entry) => (
        <p key={String(entry.name)} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
          <span className="size-2 rounded-full" style={{ backgroundColor: entry.color }} />
          {String(entry.name)}: <span className="font-semibold text-slate-900 dark:text-slate-100">{format(Number(entry.value))}</span>
        </p>
      ))}
    </div>
  )
}
