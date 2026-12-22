import { useEffect } from 'react'

import { useSettings } from '../store/useSettings'

export function useApplyTheme() {
  const theme = useSettings((state) => state.theme)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
}
