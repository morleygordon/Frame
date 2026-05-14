import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, MUSEUM_INTEL_PROMPT } from '../lib/prompts'
import { supabase } from '../lib/supabase'
import { LoadingQuote } from '../components/LoadingQuote'

export default function MuseumsGalleries() {
  const qc = useQueryClient()
  const [intel, setIntel] = useState('')
  const [busy, setBusy] = useState(false)

  const { data = [], isLoading } = useQuery({
    queryKey: ['museums'],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from('museums_galleries')
        .select('*')
        .order('thesis_relevance', { ascending: false })
      if (error) {
        console.warn('museums_galleries', error.message)
        return []
      }
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const row = {
        name: fd.get('name'),
        city: fd.get('city'),
        country: fd.get('country'),
        venue_type: fd.get('venue_type'),
        focus: fd.get('focus'),
        url: fd.get('url'),
        thesis_relevance: Number(fd.get('thesis_relevance') || 5)
      }
      const { error } = await supabase.from('museums_galleries').insert(row)
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['museums'] })
  })

  async function runIntel(venue) {
    setBusy(true)
    setIntel('')
    try {
      const t = await callClaude(CORE_SYSTEM_PROMPT, MUSEUM_INTEL_PROMPT(venue))
      setIntel(t)
    } catch (err) {
      setIntel(err?.message || String(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Discovery</p>
        <h1 className="font-display text-4xl">Museums & galleries</h1>
        <p className="text-sm text-frame-muted">Run migration `006_extended_features.sql` if this list is empty.</p>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-3">
        <input name="name" required placeholder="Name" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-3" />
        <input name="city" placeholder="City" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="country" placeholder="Country" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <select name="venue_type" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm">
          <option value="museum">Museum</option>
          <option value="gallery">Gallery</option>
        </select>
        <input name="focus" placeholder="Focus" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="url" placeholder="URL" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="thesis_relevance" type="number" min={1} max={10} defaultValue={7} className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-3">
          Add venue
        </button>
      </form>
      <LoadingQuote visible={busy} label="Museum intel" />
      {intel && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{intel}</pre>}
      {isLoading ? (
        <p className="text-sm text-frame-muted">Loading…</p>
      ) : (
        <ul className="space-y-3">
          {data.map((v) => (
            <li key={v.id} className="flex flex-col gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-xl">
                  {v.name}{' '}
                  <span className="text-sm text-frame-muted">
                    {v.city}, {v.country}
                  </span>
                </p>
                <p className="text-sm text-frame-muted">{v.focus}</p>
                {v.url && (
                  <a href={v.url} className="text-sm text-frame-accent underline" target="_blank" rel="noreferrer">
                    Website
                  </a>
                )}
              </div>
              <button type="button" onClick={() => runIntel(v)} className="rounded-full border border-frame-border px-4 py-2 text-xs font-semibold">
                Claude intel
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
