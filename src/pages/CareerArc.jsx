import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function CareerArc() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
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

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const { error } = await supabase.from('career_milestones').insert({
        title: fd.get('title'),
        target_date: fd.get('target_date') || null,
        status: fd.get('status') || 'planned',
        notes: fd.get('notes')
      })
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['career-milestones'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Network</p>
        <h1 className="font-display text-4xl">Career arc</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <input name="title" required placeholder="Milestone" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="target_date" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <select name="status" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm">
          {['planned', 'in progress', 'done', 'dropped'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <textarea name="notes" placeholder="Notes" rows={2} className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Add milestone
        </button>
      </form>
      <ul className="space-y-2">
        {data.map((m) => (
          <li key={m.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm">
            <span className="font-semibold">{m.title}</span> · {m.target_date} · {m.status}
            {m.notes && <p className="text-frame-muted">{m.notes}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}
