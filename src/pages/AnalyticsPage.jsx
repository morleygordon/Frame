import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

async function count(table) {
  const { count, error } = await supabase.from(table).select('*', { count: 'exact', head: true })
  if (error) return '—'
  return count ?? 0
}

export default function AnalyticsPage() {
  const { data: stats } = useQuery({
    queryKey: ['analytics-counts'],
    queryFn: async () => ({
      images: await count('images'),
      submissions: await count('submissions'),
      tasks: await count('tasks'),
      contacts: await count('contacts'),
      locations: await count('locations_500'),
      debriefs: await count('shooting_debriefs'),
      journal: await count('journal_entries')
    })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Network</p>
        <h1 className="font-display text-4xl">Profile analytics</h1>
        <p className="text-sm text-frame-muted">Row counts from Supabase — expand with Metabase later.</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {stats &&
          Object.entries(stats).map(([k, v]) => (
            <div key={k} className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
              <p className="text-xs uppercase text-frame-muted">{k}</p>
              <p className="font-display text-3xl">{v}</p>
            </div>
          ))}
      </div>
    </div>
  )
}
