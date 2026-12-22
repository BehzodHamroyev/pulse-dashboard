import { useEffect, useState } from 'react'

export const PAGES = ['overview', 'orders', 'team'] as const
export type Page = (typeof PAGES)[number]

function readPage(): Page {
  const hash = window.location.hash.replace('#/', '')
  return (PAGES as readonly string[]).includes(hash) ? (hash as Page) : 'overview'
}

/** Tiny hash router: three pages do not need a routing library. */
export function useHashPage(): Page {
  const [page, setPage] = useState(readPage)
  useEffect(() => {
    const onChange = () => setPage(readPage())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return page
}
