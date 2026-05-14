import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, FESTIVAL_STRATEGY_PROMPT } from '../lib/prompts'
import { supabase } from '../lib/supabase'
import { LoadingQuote } from '../components/LoadingQuote'

export default function FestivalsCalendar() {
  const qc = useQueryClient()
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  const { data = [], isLoading } = useQuery({
    queryKey: ['festivals'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('festivals_events').select('*').order('submission_deadline')
      if (error) {
        console.warn('festivals_events', error.message)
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
        submission_deadline: fd.get('deadline') || null,
        category: fd.get('category'),
        url: fd.get('url')
      }
      const { error } = await supabase.from('festivals_events').insert(row)
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['festivals'] })
  })

  async function strategy(f) {
    setBusy(true)
    setOut('')
    try {
      setOut(await callClaude(CORE_SYSTEM_PROMPT, FESTIVAL_STRATEGY_PROMPT(f)))
    } catch (e) {
      setOut(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Discovery</p>
        <h1 className="font-display text-4xl">Festivals & fairs</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <input name="name" required placeholder="Event name" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="city" placeholder="City" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="country" placeholder="Country" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="deadline" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="category" placeholder="Category" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="url" placeholder="URL" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Add event
        </button>
      </form>
      <LoadingQuote visible={busy} label="Festival strategy" />
      {out && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{out}</pre>}
      {isLoading ? (
        <p className="text-sm text-frame-muted">Loading…</p>
      ) : (
        <ul className="space-y-3">
          {data.map((f) => (
            <li key={f.id} className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="font-display text-xl">{f.name}</p>
                  <p className="text-sm text-frame-muted">
                    {f.city}, {f.country} · deadline {f.submission_deadline || '—'}
                  </p>
                </div>
                <button type="button" onClick={() => strategy(f)} className="rounded-full border border-frame-border px-4 py-2 text-xs font-semibold">
                  Claude strategy
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
