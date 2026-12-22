import { Moon, Sun } from 'lucide-react'

import { useSettings } from '../../store/useSettings'
import { Button } from '../ui/Button'

export function ThemeToggle() {
  const theme = useSettings((state) => state.theme)
  const setTheme = useSettings((state) => state.setTheme)
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <Button variant="secondary" className="w-9 px-0" onClick={() => setTheme(next)} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {theme === 'dark' ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </Button>
  )
}
