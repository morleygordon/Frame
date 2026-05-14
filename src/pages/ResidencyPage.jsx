import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function ResidencyPage() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['residency'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('residency_opportunities').select('*').order('deadline')
      if (error) {
        console.warn(error.message)
        return []
      }
      return rows || []
    }
  })

  const patch = useMutation({
    mutationFn: async ({ id, status }) => {
      await supabase.from('residency_opportunities').update({ status }).eq('id', id)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['residency'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Network</p>
        <h1 className="font-display text-4xl">Residency finder</h1>
      </header>
      <ul className="space-y-3">
        {data.map((r) => (
          <li key={r.id} className="flex flex-col gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-xl">{r.name}</p>
              <p className="text-sm text-frame-muted">
                {r.location} · apply by {r.deadline || '—'}
              </p>
              {r.url && (
                <a href={r.url} className="text-sm text-frame-accent underline" target="_blank" rel="noreferrer">
                  Apply
                </a>
              )}
            </div>
            <select
              value={r.status}
              onChange={(e) => patch.mutate({ id: r.id, status: e.target.value })}
              className="rounded-lg border border-frame-border bg-frame-bg px-2 py-1 text-xs"
            >
              {['watching', 'applied', 'accepted', 'declined'].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ul>
    </div>
  )
}
