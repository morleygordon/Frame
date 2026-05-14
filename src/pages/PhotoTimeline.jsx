import { PHOTO_HISTORY_TIMELINE } from '../data/timeline'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function PhotoTimeline() {
  const { data: milestones = [] } = useQuery({
    queryKey: ['career-milestones'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('career_milestones').select('*').order('target_date')
      if (error) {
        console.warn(error.message)
        return []
      }
      return rows || []
    }
  })

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Learning</p>
        <h1 className="font-display text-4xl">Photography timeline</h1>
      </header>
      <section>
        <h2 className="font-display text-2xl">Your milestones</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {milestones.map((m) => (
            <li key={m.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2">
              <span className="font-semibold">{m.title}</span>
              <span className="text-frame-muted"> — {m.target_date || 'TBD'} · {m.status}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-2xl">Canon (compressed)</h2>
        <ul className="mt-4 space-y-3">
          {PHOTO_HISTORY_TIMELINE.map((e) => (
            <li key={e.year + e.label} className="border-l-2 border-frame-accent pl-4">
              <p className="font-display text-xl">
                {e.year} — {e.label}
              </p>
              <p className="text-sm text-frame-muted">{e.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
