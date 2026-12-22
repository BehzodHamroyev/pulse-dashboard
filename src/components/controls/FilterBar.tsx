import { CHANNELS, RANGES, REGIONS, type Channel, type Region } from '../../data/types'
import { useSettings } from '../../store/useSettings'
import { SegmentedControl } from '../ui/SegmentedControl'
import { Select } from '../ui/Select'

const RANGE_OPTIONS = RANGES.map((days) => ({ value: days, label: `${days}d` }))
const CHANNEL_OPTIONS = [{ value: 'all' as const, label: 'All channels' }, ...CHANNELS.map((value) => ({ value, label: value }))]
const REGION_OPTIONS = [{ value: 'all' as const, label: 'All regions' }, ...REGIONS.map((value) => ({ value, label: value }))]

/** Filters are shared by every page, so switching pages keeps the same slice of data. */
export function FilterBar() {
  const filters = useSettings((state) => state.filters)
  const setFilters = useSettings((state) => state.setFilters)
  return (
    <div className="flex flex-wrap items-end gap-3">
      <SegmentedControl label="Period" value={filters.rangeDays} options={RANGE_OPTIONS} onChange={(rangeDays) => setFilters({ rangeDays })} />
      <Select<Channel | 'all'> label="Channel" value={filters.channel} options={CHANNEL_OPTIONS} onChange={(channel) => setFilters({ channel })} />
      <Select<Region | 'all'> label="Region" value={filters.region} options={REGION_OPTIONS} onChange={(region) => setFilters({ region })} />
    </div>
  )
}
