import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

/**
 * @param {{ table: string, heading: string, fields: { name: string, placeholder?: string, type?: string, required?: boolean }[] }} props
 */
export default function MediaCrudList({ table, heading, fields }) {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['media', table],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from(table).select('*').order('added_at', { ascending: false })
      if (error) throw error
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const row = {}
      for (const f of fields) {
        let v = fd.get(f.name)
        if (f.type === 'number' && v) v = Number(v)
        if (v === '') v = null
        row[f.name] = v
      }
      const { error } = await supabase.from(table).insert(row)
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['media', table] })
  })

  const primary = fields[0]?.name

  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl">{heading}</h2>
      <form onSubmit={(e) => add.mutateAsync(e)} className="flex flex-wrap gap-2">
        {fields.map((f) => (
          <input
            key={f.name}
            name={f.name}
            type={f.type || 'text'}
            required={f.required}
            placeholder={f.placeholder || f.name}
            className="min-w-[140px] flex-1 rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
          />
        ))}
        <button type="submit" className="rounded-xl bg-frame-text px-4 py-2 text-sm font-semibold text-frame-bg">
          Add
        </button>
      </form>
      <ul className="space-y-2 text-sm">
        {data.map((r) => (
          <li key={r.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2">
            <span className="font-medium">{r[primary]}</span>
            {fields.slice(1).map((f) =>
              r[f.name] ? (
                <span key={f.name} className="text-frame-muted">
                  {' '}
                  · {String(r[f.name])}
                </span>
              ) : null
            )}
            <span className="ml-2 text-xs uppercase text-frame-accent">{r.status || ''}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
