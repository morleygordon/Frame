import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

const STATUSES = ['planning', 'ready', 'submitted', 'shortlisted', 'rejected', 'won']

export default function SubmissionsTracker() {
  const qc = useQueryClient()
  const { data = [], isLoading } = useQuery({
    queryKey: ['submissions-all'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('submissions').select('*').order('deadline')
      if (error) throw error
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const row = {
        venue: fd.get('venue'),
        venue_type: fd.get('venue_type'),
        deadline: fd.get('deadline') || null,
        status: fd.get('status') || 'planning',
        fee: fd.get('fee') ? Number(fd.get('fee')) : null,
        notes: fd.get('notes')
      }
      const { error } = await supabase.from('submissions').insert(row)
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['submissions-all'] })
  })

  const patch = useMutation({
    mutationFn: async ({ id, status }) => {
      const { error } = await supabase.from('submissions').update({ status }).eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['submissions-all'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Business</p>
        <h1 className="font-display text-4xl">Submission tracker</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <input name="venue" required placeholder="Venue" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="venue_type" placeholder="Type (competition, grant, …)" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="deadline" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <select name="status" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm">
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input name="fee" type="number" step="0.01" placeholder="Fee" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <textarea name="notes" placeholder="Notes" rows={2} className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Add submission
        </button>
      </form>
      {isLoading ? (
        <p className="text-sm text-frame-muted">Loading…</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-frame-border bg-frame-card shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-frame-bg text-xs uppercase text-frame-muted">
              <tr>
                <th className="px-3 py-2">Venue</th>
                <th className="px-3 py-2">Deadline</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Fee</th>
              </tr>
            </thead>
            <tbody>
              {data.map((s) => (
                <tr key={s.id} className="border-t border-frame-border">
                  <td className="px-3 py-2 font-medium">{s.venue}</td>
                  <td className="px-3 py-2 text-frame-muted">{s.deadline || '—'}</td>
                  <td className="px-3 py-2">
                    <select
                      value={s.status}
                      onChange={(e) => patch.mutate({ id: s.id, status: e.target.value })}
                      className="rounded-lg border border-frame-border bg-frame-bg px-2 py-1 text-xs"
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-3 py-2">{s.fee ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
