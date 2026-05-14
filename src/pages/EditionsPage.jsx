import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function EditionsPage() {
  const qc = useQueryClient()
  const editions = useQuery({
    queryKey: ['editions'],
    queryFn: async () => {
      const { data, error } = await supabase.from('editions').select('*').order('created_at', { ascending: false })
      if (error) throw error
      return data || []
    }
  })
  const images = useQuery({
    queryKey: ['images-titles'],
    queryFn: async () => {
      const { data, error } = await supabase.from('images').select('id,title,filename').order('created_at', { ascending: false }).limit(100)
      if (error) throw error
      return data || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const image_id = fd.get('image_id') || null
      const { error } = await supabase.from('editions').insert({
        image_id: image_id || null,
        title: fd.get('title'),
        edition_size: fd.get('edition_size') ? Number(fd.get('edition_size')) : null,
        paper: fd.get('paper'),
        lab: fd.get('lab')
      })
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['editions'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Sales</p>
        <h1 className="font-display text-4xl">Edition manager</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <select name="image_id" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2">
          <option value="">Optional linked image</option>
          {(images.data || []).map((im) => (
            <option key={im.id} value={im.id}>
              {im.title || im.filename || im.id.slice(0, 8)}
            </option>
          ))}
        </select>
        <input name="title" placeholder="Edition title" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="edition_size" type="number" placeholder="Edition size" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="paper" placeholder="Paper" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="lab" placeholder="Lab" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Save edition
        </button>
      </form>
      <ul className="space-y-2 text-sm">
        {(editions.data || []).map((ed) => (
          <li key={ed.id} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2">
            {ed.title || 'Untitled'} · size {ed.edition_size ?? '—'} · {ed.lab || 'lab TBD'}
          </li>
        ))}
      </ul>
    </div>
  )
}
