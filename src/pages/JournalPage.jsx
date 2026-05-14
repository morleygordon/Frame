import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function JournalPage() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['journal'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('journal_entries').select('*').order('date', { ascending: false })
      if (error) throw error
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const { error } = await supabase.from('journal_entries').insert({
        date: fd.get('date') || new Date().toISOString().slice(0, 10),
        type: fd.get('type'),
        content: fd.get('content')
      })
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['journal'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Notes</p>
        <h1 className="font-display text-4xl">Journal</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <input name="date" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="type" placeholder="Type (shoot, business, dream)" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <textarea name="content" required rows={5} placeholder="Entry" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg">
          Save entry
        </button>
      </form>
      <ul className="space-y-3 text-sm">
        {data.map((j) => (
          <li key={j.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2">
            <p className="text-xs uppercase text-frame-muted">
              {j.date} · {j.type}
            </p>
            <p className="mt-1 whitespace-pre-wrap">{j.content}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
