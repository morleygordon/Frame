import { useState } from 'react'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, PEER_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function Peers() {
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      const text = await callClaude(CORE_SYSTEM_PROMPT, PEER_PROMPT)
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
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Network</p>
        <h1 className="font-display text-4xl">Peer map</h1>
      </header>
      <button
        type="button"
        onClick={run}
        disabled={busy}
        className="rounded-full bg-frame-text px-5 py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
      >
        Generate peer analysis
      </button>
      <LoadingQuote visible={busy} label="Mapping peers" />
      {out && (
        <article className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <pre className="whitespace-pre-wrap text-sm leading-relaxed">{out}</pre>
        </article>
      )}
    </div>
  )
}
