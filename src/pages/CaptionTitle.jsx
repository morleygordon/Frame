import { useState } from 'react'
import callClaude from '../lib/claude'
import { CAPTION_TITLE_PROMPT, CORE_SYSTEM_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function CaptionTitle() {
  const [meta, setMeta] = useState({
    project: 'Japan Series',
    location: '',
    oneLineDescription: '',
    tierGuess: 'A-'
  })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      setOut(await callClaude(CORE_SYSTEM_PROMPT, CAPTION_TITLE_PROMPT(meta)))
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
        <h1 className="font-display text-4xl">Caption & title</h1>
      </header>
      <div className="grid gap-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        {Object.keys(meta).map((k) => (
          <label key={k} className="text-sm font-semibold capitalize">
            {k.replace(/([A-Z])/g, ' $1')}
            <input value={meta[k]} onChange={(e) => setMeta((m) => ({ ...m, [k]: e.target.value }))} className={field} />
          </label>
        ))}
        <button type="button" onClick={run} disabled={busy} className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg">
          Generate
        </button>
      </div>
      <LoadingQuote visible={busy} label="Writing" />
      {out && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{out}</pre>}
    </div>
  )
}
