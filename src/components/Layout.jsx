import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Compass, Moon, Sun } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { NAV_SECTIONS, FLAT_NAV } from '../navConfig'
import { useTheme } from '../context/ThemeContext'

export default function Layout() {
  const location = useLocation()
  const { dark, toggle } = useTheme()
  const { data: gearUnread = 0 } = useQuery({
    queryKey: ['gear-alerts-unread'],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('gear_alerts')
        .select('*', { count: 'exact', head: true })
        .eq('seen', false)
      if (error) throw error
      return count || 0
    },
    staleTime: 60_000
  })

  const mobileNav = [...FLAT_NAV.slice(0, 5), { to: '/app-settings', label: 'More', icon: Compass }]

  return (
    <div className="min-h-dvh bg-frame-bg text-frame-text safe-pt safe-pb print:bg-white print:text-black">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-3 pb-28 pt-4 md:flex-row md:gap-8 md:px-6 md:pb-10 md:pt-8">
        <aside className="md:w-60 md:shrink-0 print:hidden">
          <div className="mb-4 flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-3xl tracking-tight text-frame-text">FRAME</p>
              <p className="text-xs uppercase tracking-[0.2em] text-frame-muted">Operating System</p>
            </div>
            <button
              type="button"
              onClick={toggle}
              className="rounded-full border border-frame-border bg-frame-card p-2 text-frame-muted hover:text-frame-text"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
          <nav className="hidden max-h-[calc(100dvh-7rem)] overflow-y-auto pr-1 md:block">
            <div className="space-y-5">
              {NAV_SECTIONS.map((section) => (
                <div key={section.label}>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-frame-muted">{section.label}</p>
                  <ul className="space-y-0.5">
                    {section.items.map((item) => (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            [
                              'flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm transition',
                              isActive
                                ? 'bg-frame-card text-frame-text shadow-sm ring-1 ring-frame-border'
                                : 'text-frame-muted hover:bg-frame-card/60 hover:text-frame-text'
                            ].join(' ')
                          }
                        >
                          <item.icon className="h-4 w-4 shrink-0 text-frame-accent" />
                          <span className="flex-1">{item.label}</span>
                          {item.to === '/gear-alerts' && gearUnread > 0 ? (
                            <span className="rounded-full bg-frame-alert px-2 py-0.5 text-[10px] font-semibold text-white">
                              {gearUnread}
                            </span>
                          ) : null}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </aside>

        <motion.main
          key={location.pathname}
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="min-w-0 flex-1 print:max-w-none"
        >
          <Outlet />
        </motion.main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-frame-border bg-frame-bg/95 px-2 py-2 backdrop-blur md:hidden print:hidden">
        <div className="mx-auto flex max-w-lg justify-between gap-1 overflow-x-auto">
          {mobileNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  'flex min-w-[3.75rem] flex-col items-center gap-1 rounded-lg px-1 py-1 text-[10px]',
                  isActive ? 'text-frame-accent' : 'text-frame-muted'
                ].join(' ')
              }
            >
              <item.icon className="h-5 w-5" />
              <span className="text-center leading-tight">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
