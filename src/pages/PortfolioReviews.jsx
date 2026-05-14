import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function PortfolioReviews() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['portfolio-reviews'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('portfolio_reviews').select('*').order('event_date', { ascending: false })
      if (error) {
        console.warn(error.message)
        return []
      }
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const { error } = await supabase.from('portfolio_reviews').insert({
        organizer: fd.get('organizer'),
        event_date: fd.get('event_date') || null,
        outcome: fd.get('outcome'),
        notes: fd.get('notes')
      })
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['portfolio-reviews'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Network</p>
        <h1 className="font-display text-4xl">Portfolio reviews</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <input name="organizer" required placeholder="Organizer" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="event_date" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="outcome" placeholder="Outcome" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <textarea name="notes" placeholder="Notes" rows={2} className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg">
          Log review
        </button>
      </form>
      <ul className="space-y-2 text-sm">
        {data.map((r) => (
          <li key={r.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2">
            {r.organizer} · {r.event_date} — {r.outcome}
          </li>
        ))}
      </ul>
    </div>
  )
}
