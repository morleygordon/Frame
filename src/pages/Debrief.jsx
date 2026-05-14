import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import callClaude from '../lib/claude'
import { insert } from '../lib/db'
import { CORE_SYSTEM_PROMPT, DEBRIEF_PROMPT } from '../lib/prompts'
import { supabase } from '../lib/supabase'
import { LoadingQuote } from '../components/LoadingQuote'

export default function Debrief() {
  const [location, setLocation] = useState('')
  const [project, setProject] = useState('')
  const [intent, setIntent] = useState('')
  const [actual, setActual] = useState('')
  const [missed, setMissed] = useState('')
  const [light, setLight] = useState('')
  const [weather, setWeather] = useState('')
  const [energy, setEnergy] = useState(3)
  const [gear, setGear] = useState('')
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  const historyQuery = useQuery({
    queryKey: ['debrief-history'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('shooting_debriefs')
        .select('*')
        .order('date', { ascending: false })
        .limit(10)
      if (error) throw error
      return data || []
    }
  })

  async function run() {
    setBusy(true)
    setOut('')
    const debrief = { location, project, intent, actual, missed, light, weather, energy, gear }
    try {
      const text = await callClaude(CORE_SYSTEM_PROMPT, DEBRIEF_PROMPT(debrief, historyQuery.data || []))
      setOut(text)
      await insert('shooting_debriefs', {
        date: new Date().toISOString().slice(0, 10),
        location,
        intent,
        actual_capture: actual,
        missed,
        light,
        weather,
        energy_level: energy,
        gear_used: gear,
        ai_insights: text
      })
    } catch (e) {
      setOut(String(e?.message || e))
    } finally {
      setBusy(false)
    }
  }

  const field =
    'mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm placeholder:text-frame-muted/70'

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Field memory</p>
        <h1 className="font-display text-4xl">Shooting debrief</h1>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <label className="block text-sm font-semibold">
            Location
            <input value={location} onChange={(e) => setLocation(e.target.value)} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Project
            <input value={project} onChange={(e) => setProject(e.target.value)} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Intent
            <textarea value={intent} onChange={(e) => setIntent(e.target.value)} rows={3} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Captured
            <textarea value={actual} onChange={(e) => setActual(e.target.value)} rows={3} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Missed
            <textarea value={missed} onChange={(e) => setMissed(e.target.value)} rows={3} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Light
            <input value={light} onChange={(e) => setLight(e.target.value)} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Weather
            <input value={weather} onChange={(e) => setWeather(e.target.value)} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Gear
            <input value={gear} onChange={(e) => setGear(e.target.value)} className={field} />
          </label>
          <label className="block text-sm font-semibold">
            Energy (1–5): {energy}
            <input type="range" min={1} max={5} value={energy} onChange={(e) => setEnergy(Number(e.target.value))} className="mt-2 w-full" />
          </label>
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
          >
            Analyze debrief
          </button>
        </div>
        <div>
          <LoadingQuote visible={busy} label="Analyzing patterns" />
          {out && (
            <article className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">{out}</pre>
            </article>
          )}
        </div>
      </div>
    </div>
  )
}
