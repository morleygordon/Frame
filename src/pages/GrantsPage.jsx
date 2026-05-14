import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export default function GrantsPage() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['grants'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('grants_opportunities').select('*').order('deadline')
      if (error) {
        console.warn(error.message)
        return []
      }
      return rows || []
    }
  })

  const patch = useMutation({
    mutationFn: async ({ id, status }) => {
      await supabase.from('grants_opportunities').update({ status }).eq('id', id)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['grants'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Network</p>
        <h1 className="font-display text-4xl">Grants & opportunities</h1>
      </header>
      <ul className="space-y-3">
        {data.map((g) => (
          <li key={g.id} className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
            <p className="font-display text-xl">{g.title}</p>
            <p className="text-sm text-frame-muted">{g.organization} · deadline {g.deadline || '—'}</p>
            {g.url && (
              <a href={g.url} className="text-sm text-frame-accent underline" target="_blank" rel="noreferrer">
                Link
              </a>
            )}
            <select
              value={g.status}
              onChange={(e) => patch.mutate({ id: g.id, status: e.target.value })}
              className="mt-2 rounded-lg border border-frame-border bg-frame-bg px-2 py-1 text-xs"
            >
              {['researching', 'drafting', 'submitted', 'won', 'passed'].map((s) => (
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
