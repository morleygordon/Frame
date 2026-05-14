import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function ContactsPage() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['contacts'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('contacts').select('*').order('next_action_date')
      if (error) throw error
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const { error } = await supabase.from('contacts').insert({
        name: fd.get('name'),
        organization: fd.get('organization'),
        role: fd.get('role'),
        email: fd.get('email'),
        next_action: fd.get('next_action'),
        next_action_date: fd.get('next_action_date') || null,
        relationship_status: fd.get('relationship_status') || 'neutral'
      })
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contacts'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Network</p>
        <h1 className="font-display text-4xl">Contacts CRM</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <input name="name" required placeholder="Name" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="organization" placeholder="Organization" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="role" placeholder="Role" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="email" type="email" placeholder="Email" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="next_action" placeholder="Next action" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="next_action_date" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <select name="relationship_status" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm">
          {['warm', 'neutral', 'cold'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Add contact
        </button>
      </form>
      <ul className="space-y-2 text-sm">
        {data.map((c) => (
          <li key={c.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2">
            <span className="font-semibold">{c.name}</span>
            <span className="text-frame-muted"> — {c.organization}</span>
            <div className="text-xs text-frame-muted">
              Next: {c.next_action || '—'} ({c.next_action_date || 'no date'})
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
