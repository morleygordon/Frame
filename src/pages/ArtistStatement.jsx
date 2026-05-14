import { useState } from 'react'
import callClaude from '../lib/claude'
import { ARTIST_STATEMENT_PROMPT, CORE_SYSTEM_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function ArtistStatement() {
  const [inputs, setInputs] = useState({
    currentBodies: 'Japan Series, Howrah Foundry, Street Project',
    refusal: 'Spectacle without interior consequence',
    recentShift: 'Tighter edit discipline; website launch pressure'
  })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      setOut(await callClaude(CORE_SYSTEM_PROMPT, ARTIST_STATEMENT_PROMPT(inputs)))
    } catch (e) {
      setOut(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  const field = 'mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm'

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Creative</p>
        <h1 className="font-display text-4xl">Artist statement</h1>
      </header>
      <div className="grid gap-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        {Object.keys(inputs).map((k) => (
          <label key={k} className="text-sm font-semibold capitalize">
            {k.replace(/([A-Z])/g, ' $1')}
            <textarea value={inputs[k]} onChange={(e) => setInputs((s) => ({ ...s, [k]: e.target.value }))} rows={2} className={field} />
          </label>
        ))}
        <button type="button" onClick={run} disabled={busy} className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg">
          Draft 250 words
        </button>
      </div>
      <LoadingQuote visible={busy} label="Drafting" />
      {out && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{out}</pre>}
    </div>
  )
}
