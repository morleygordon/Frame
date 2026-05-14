import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function CollectivesPage() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['collectives'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('collectives_network').select('*').order('name')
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
      const { error } = await supabase.from('collectives_network').insert({
        name: fd.get('name'),
        region: fd.get('region'),
        focus: fd.get('focus'),
        url: fd.get('url')
      })
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['collectives'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Discovery</p>
        <h1 className="font-display text-4xl">Collectives & networks</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <input name="name" required placeholder="Name" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="region" placeholder="Region" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="focus" placeholder="Focus" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="url" placeholder="URL" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Add collective
        </button>
      </form>
      <ul className="space-y-2 text-sm">
        {data.map((c) => (
          <li key={c.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2">
            <span className="font-semibold">{c.name}</span>
            <span className="text-frame-muted"> — {c.region}</span>
            {c.url && (
              <a href={c.url} className="ml-2 text-frame-accent underline" target="_blank" rel="noreferrer">
                site
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
