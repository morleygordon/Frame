import { useState } from 'react'
import callClaude from '../lib/claude'
import { COLLECTOR_PROMPT, CORE_SYSTEM_PROMPT } from '../lib/prompts'
import { COLLECTOR_TYPES } from '../data/collectors'
import { LoadingQuote } from '../components/LoadingQuote'

export default function Collectors() {
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      const text = await callClaude(CORE_SYSTEM_PROMPT, COLLECTOR_PROMPT)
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
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Market</p>
        <h1 className="font-display text-4xl">Collector intelligence</h1>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {COLLECTOR_TYPES.map((c) => (
          <article key={c.type} className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
            <h2 className="font-display text-2xl">{c.type}</h2>
            <p className="mt-2 text-sm text-frame-muted">{c.profile}</p>
            <p className="mt-2 text-sm font-semibold">{c.averageSpend}</p>
            <p className="mt-2 text-sm">{c.howToApproach}</p>
          </article>
        ))}
      </div>
      <button
        type="button"
        onClick={run}
        disabled={busy}
        className="rounded-full bg-frame-text px-5 py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
      >
        Run Claude landscape brief
      </button>
      <LoadingQuote visible={busy} label="Analyzing collectors" />
      {out && (
        <article className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <pre className="whitespace-pre-wrap text-sm leading-relaxed">{out}</pre>
        </article>
      )}
    </div>
  )
}
