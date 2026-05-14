import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function DevelopPresets() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['develop-presets'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('develop_presets').select('*').order('sort_order')
      if (error) {
        console.warn(error.message)
        return []
      }
      return rows || []
    }
  })

  const save = useMutation({
    mutationFn: async ({ id, notes }) => {
      const { error } = await supabase.from('develop_presets').update({ notes }).eq('id', id)
      if (error) throw error
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['develop-presets'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Workflow</p>
        <h1 className="font-display text-4xl">Lightroom preset library</h1>
        <p className="text-sm text-frame-muted">14 slots seeded — describe your actual Lightroom preset names in notes.</p>
      </header>
      <ul className="space-y-3">
        {data.map((p) => (
          <li key={p.id} className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
            <p className="font-display text-xl">
              {p.sort_order}. {p.name}
            </p>
            <p className="text-sm text-frame-muted">{p.use_case}</p>
            <textarea
              defaultValue={p.notes || ''}
              onBlur={(e) => save.mutate({ id: p.id, notes: e.target.value })}
              rows={2}
              className="mt-2 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
