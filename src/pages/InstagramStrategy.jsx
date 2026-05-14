import { useState } from 'react'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, INSTAGRAM_STRATEGY_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function InstagramStrategy() {
  const [state, setState] = useState({
    postsPerWeek: 2,
    primaryGoal: 'Curator DMs + print inquiries',
    discomfort: 'Trend audio and gimmick reels'
  })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      setOut(await callClaude(CORE_SYSTEM_PROMPT, INSTAGRAM_STRATEGY_PROMPT(state)))
    } catch (e) {
      setOut(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Business</p>
        <h1 className="font-display text-4xl">Instagram strategy</h1>
      </header>
      <div className="grid gap-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        {Object.keys(state).map((k) => (
          <label key={k} className="text-sm font-semibold capitalize">
            {k.replace(/([A-Z])/g, ' $1')}
            <input
              value={state[k]}
              onChange={(e) => setState((s) => ({ ...s, [k]: k === 'postsPerWeek' ? Number(e.target.value) : e.target.value }))}
              type={k === 'postsPerWeek' ? 'number' : 'text'}
              className="mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
            />
          </label>
        ))}
        <button type="button" onClick={run} disabled={busy} className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg">
          Generate strategy
        </button>
      </div>
      <LoadingQuote visible={busy} label="Strategy" />
      {out && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{out}</pre>}
    </div>
  )
}
