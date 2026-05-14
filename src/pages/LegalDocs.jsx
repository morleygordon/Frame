import { useState } from 'react'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, LEGAL_DOC_OUTLINE_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

const TOPICS = ['Print sale agreement', 'Commission contract', 'Gallery consignment', 'Model/property release pack', 'Cancellation & refund']

export default function LegalDocs() {
  const [topic, setTopic] = useState(TOPICS[0])
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      setOut(await callClaude(CORE_SYSTEM_PROMPT, LEGAL_DOC_OUTLINE_PROMPT(topic)))
    } catch (e) {
      setOut(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Legal</p>
        <h1 className="font-display text-4xl">Legal document outlines</h1>
        <p className="text-sm text-frame-muted">Not legal advice — checklist to take to counsel.</p>
      </header>
      <div className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm">
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button type="button" onClick={run} disabled={busy} className="mt-3 w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg">
          Generate outline
        </button>
      </div>
      <LoadingQuote visible={busy} label="Outlining" />
      {out && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{out}</pre>}
    </div>
  )
}
