import { useState } from 'react'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, SETTINGS_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

const OPTIONS = {
  camera: ['Leica Q3 43'],
  locationType: ['Sacred interior', 'Industrial floor', 'Civic plaza', 'Street density', 'Transit hub'],
  weather: ['Overcast soft', 'Hard sun', 'Blue hour', 'Rain', 'Fog'],
  motion: ['Static', 'Slow pedestrian', 'Fast mixed', 'Low light handheld'],
  priority: ['Maximum sharpness', 'Maximum subject isolation', 'Maximum atmosphere', 'Maximum speed']
}

export default function SettingsGuide() {
  const [inputs, setInputs] = useState({
    camera: 'Leica Q3 43',
    lens: '43mm Summilux',
    locationType: 'Sacred interior',
    weather: 'Overcast soft',
    motion: 'Slow pedestrian',
    priority: 'Maximum atmosphere'
  })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      const text = await callClaude(CORE_SYSTEM_PROMPT, SETTINGS_PROMPT(inputs))
      setOut(text)
    } catch (e) {
      setOut(String(e?.message || e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Field</p>
        <h1 className="font-display text-4xl">Camera settings guide</h1>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          {['camera', 'lens', 'locationType', 'weather', 'motion', 'priority'].map((key) => (
            <label key={key} className="block text-sm font-semibold capitalize">
              {key.replace(/([A-Z])/g, ' $1')}
              {Array.isArray(OPTIONS[key]) ? (
                <select
                  value={inputs[key]}
                  onChange={(e) => setInputs((s) => ({ ...s, [key]: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
                >
                  {OPTIONS[key].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  value={inputs[key]}
                  onChange={(e) => setInputs((s) => ({ ...s, [key]: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
                />
              )}
            </label>
          ))}
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
          >
            Generate settings card
          </button>
        </div>
        <div>
          <LoadingQuote visible={busy} label="Dialing settings" />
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
