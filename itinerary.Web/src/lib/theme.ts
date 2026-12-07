import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'theme'

function readStored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)')

/** Follows the system theme until the user picks one. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    () => readStored() ?? (systemQuery().matches ? 'dark' : 'light'),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const query = systemQuery()
    const follow = () => {
      if (!readStored()) setTheme(query.matches ? 'dark' : 'light')
    }
    query.addEventListener('change', follow)
    return () => query.removeEventListener('change', follow)
  }, [])

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Storage can be blocked; the choice then lasts for this visit only.
    }
    setTheme(next)
  }

  return { theme, toggle }
}
