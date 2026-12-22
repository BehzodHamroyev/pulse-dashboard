import { useSettings } from '../store/useSettings'

const LIGHT = { grid: '#e2e8f0', axis: '#64748b', primary: '#4f46e5', series: ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#f43f5e'] }
const DARK = { grid: '#1e293b', axis: '#94a3b8', primary: '#818cf8', series: ['#818cf8', '#38bdf8', '#34d399', '#fbbf24', '#fb7185'] }

/** SVG charts cannot read Tailwind classes, so they get their colors from the theme here. */
export function useChartColors() {
  return useSettings((state) => state.theme) === 'dark' ? DARK : LIGHT
}
