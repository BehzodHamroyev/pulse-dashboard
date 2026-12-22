import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown, Download, Search } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button } from '../../components/ui/Button'
import { StateMessage } from '../../components/ui/StateMessage'
import type { Order } from '../../data/types'
import { downloadCsv, ordersToCsv } from '../../lib/csv'
import { can } from '../../lib/permissions'
import { useSettings } from '../../store/useSettings'
import { buildColumns } from './columns'
import { Pagination } from './Pagination'

export function OrdersTable({ orders }: { orders: Order[] }) {
  const role = useSettings((state) => state.role)
  const columns = useMemo(() => buildColumns(role), [role])
  const [sorting, setSorting] = useState<SortingState>([{ id: 'createdAt', desc: true }])
  const [search, setSearch] = useState('')

  const table = useReactTable({
    data: orders,
    columns,
    state: { sorting, globalFilter: search },
    onSortingChange: setSorting,
    onGlobalFilterChange: setSearch,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } },
    autoResetPageIndex: true,
  })

  const canExport = can(role, 'orders:export')
  const exportRows = () => downloadCsv(`orders-${new Date().toISOString().slice(0, 10)}.csv`, ordersToCsv(table.getFilteredRowModel().rows.map((row) => row.original)))

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="relative w-full max-w-xs">
          <span className="sr-only">Search orders</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={can(role, 'customers:view') ? 'Search by order, customer, region…' : 'Search by order, region…'}
            className="h-9 w-full rounded-lg border border-slate-200 bg-white pr-3 pl-9 text-sm focus-visible:outline-2 focus-visible:outline-indigo-500 dark:border-slate-700 dark:bg-slate-900"
          />
        </label>
        <Button onClick={exportRows} disabled={!canExport} title={canExport ? 'Download the filtered rows as CSV' : 'Your role cannot export data'}>
          <Download className="size-4" aria-hidden /> Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[56rem] text-sm">
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id} className="border-b border-slate-200 text-left text-xs text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  const SortIcon = sorted === 'asc' ? ArrowUp : sorted === 'desc' ? ArrowDown : ArrowUpDown
                  return (
                    <th key={header.id} className="px-3 py-2.5 font-medium" aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined}>
                      {header.column.getCanSort() ? (
                        <button type="button" onClick={header.column.getToggleSortingHandler()} className="inline-flex items-center gap-1 uppercase hover:text-slate-900 dark:hover:text-white">
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          <SortIcon className="size-3" aria-hidden />
                        </button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50 dark:border-slate-800/70 dark:hover:bg-slate-800/40">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-3 py-2.5">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {table.getRowModel().rows.length === 0 && <StateMessage kind="empty" title="No matching orders" description="Change the search text or the filters." />}
      </div>

      <Pagination table={table} />
    </div>
  )
}
