import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'frame-theme'

const ThemeContext = createContext({
  dark: false,
  toggle: () => {}
})

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      try {
        localStorage.setItem(STORAGE_KEY, 'dark')
      } catch {
        /* ignore */
      }
    } else {
      root.classList.remove('dark')
      try {
        localStorage.setItem(STORAGE_KEY, 'light')
      } catch {
        /* ignore */
      }
    }
  }, [dark])

  const toggle = useCallback(() => setDark((d) => !d), [])

  const value = useMemo(() => ({ dark, toggle }), [dark, toggle])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
