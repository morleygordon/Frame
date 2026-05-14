import { NavLink } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { FLAT_NAV } from '../navConfig'

const TABLES = [
  'photographer_profile',
  'bodies_of_work',
  'images',
  'submissions',
  'contacts',
  'tasks',
  'city_shoots',
  'locations_500',
  'editions',
  'reading_list',
  'films_list',
  'podcasts_list',
  'financial_records',
  'invoices',
  'shooting_debriefs',
  'gear_alerts',
  'journal_entries',
  'career_scores',
  'constraints_library',
  'game_scores',
  'museums_galleries',
  'festivals_events',
  'grants_opportunities',
  'collectives_network',
  'residency_opportunities',
  'career_milestones',
  'develop_presets',
  'email_campaign_templates',
  'portfolio_reviews'
]

export default function AppSettings() {
  async function exportAll() {
    const bundle = {}
    for (const table of TABLES) {
      const { data, error } = await supabase.from(table).select('*')
      if (error) {
        bundle[table] = { error: error.message }
      } else {
        bundle[table] = data
      }
    }
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `frame-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">System</p>
        <h1 className="font-display text-4xl">App settings</h1>
        <p className="text-sm text-frame-muted">
          Production: set `ANTHROPIC_API_KEY` in Vercel (server). Client calls `/api/messages` only. Local dev: add
          `ANTHROPIC_API_KEY` for the Vite proxy.
        </p>
      </header>
      <button
        type="button"
        onClick={exportAll}
        className="rounded-full bg-frame-text px-5 py-2 text-sm font-semibold text-frame-bg"
      >
        Export all Supabase tables (JSON)
      </button>
      <section>
        <h2 className="font-display text-2xl">Navigation</h2>
        <div className="mt-3 grid max-h-[60vh] gap-2 overflow-y-auto sm:grid-cols-2">
          {FLAT_NAV.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className="rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm text-frame-accent hover:bg-frame-bg"
            >
              {label}
            </NavLink>
          ))}
        </div>
      </section>
    </div>
  )
}
