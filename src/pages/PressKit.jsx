import { useState } from 'react'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, PRESS_KIT_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function PressKit() {
  const [facts, setFacts] = useState({
    name: 'Morley',
    location: 'Reston, Virginia',
    thesis: 'Private human interiority within monumental civic, sacred, and industrial spaces',
    bodiesOfWork: 'Japan Series (active), Howrah Foundry (development), Street Project (parallel)',
    awards: 'Former Corbis professional; boutique press positioning',
    contactEmail: '',
    website: ''
  })
  const [md, setMd] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setMd('')
    try {
      setMd(await callClaude(CORE_SYSTEM_PROMPT, PRESS_KIT_PROMPT(facts)))
    } catch (e) {
      setMd(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  const field = 'mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm'

  return (
    <div className="space-y-6 print:block">
      <header className="print:hidden">
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Business</p>
        <h1 className="font-display text-4xl">Press kit builder</h1>
      </header>
      <div className="grid gap-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm print:hidden">
        {Object.keys(facts).map((k) => (
          <label key={k} className="text-sm font-semibold capitalize">
            {k.replace(/([A-Z])/g, ' $1')}
            <input value={facts[k]} onChange={(e) => setFacts((f) => ({ ...f, [k]: e.target.value }))} className={field} />
          </label>
        ))}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={run} disabled={busy} className="rounded-xl bg-frame-text px-4 py-2 text-sm font-semibold text-frame-bg">
            Generate Markdown
          </button>
          <button type="button" onClick={() => window.print()} className="rounded-xl border border-frame-border px-4 py-2 text-sm font-semibold">
            Print / PDF
          </button>
        </div>
      </div>
      <LoadingQuote visible={busy} label="Press kit" />
      {md && (
        <article className="rounded-2xl border border-frame-border bg-frame-card p-6 text-sm leading-relaxed print:border-0 print:shadow-none">
          <pre className="whitespace-pre-wrap font-body">{md}</pre>
        </article>
      )}
    </div>
  )
}
