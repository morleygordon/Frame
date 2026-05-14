import { useState } from 'react'
import callClaude from '../lib/claude'
import { AESTHETIC_PROMPT, CORE_SYSTEM_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function Aesthetic() {
  const [inputs, setInputs] = useState({
    weather: 'Overcast',
    location: 'Civic interior',
    time: 'Dawn',
    energy: 3,
    project: 'Japan Series'
  })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      const text = await callClaude(CORE_SYSTEM_PROMPT, AESTHETIC_PROMPT(inputs))
      setOut(text)
    } catch (e) {
      setOut(String(e?.message || e))
    } finally {
      setBusy(false)
    }
  }

  const field = 'mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm'

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Field</p>
        <h1 className="font-display text-4xl">Aesthetic mapper</h1>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          {[
            ['weather', 'Weather'],
            ['location', 'Location'],
            ['time', 'Time of day'],
            ['project', 'Project']
          ].map(([key, label]) => (
            <label key={key} className="block text-sm font-semibold">
              {label}
              <input value={inputs[key]} onChange={(e) => setInputs((s) => ({ ...s, [key]: e.target.value }))} className={field} />
            </label>
          ))}
          <label className="block text-sm font-semibold">
            Energy (1–5)
            <input
              type="range"
              min={1}
              max={5}
              value={inputs.energy}
              onChange={(e) => setInputs((s) => ({ ...s, energy: Number(e.target.value) }))}
              className="mt-2 w-full"
            />
          </label>
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
          >
            Generate aesthetic brief
          </button>
        </div>
        <div>
          <LoadingQuote visible={busy} label="Mapping aesthetic" />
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
