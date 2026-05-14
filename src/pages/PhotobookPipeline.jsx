import { useState } from 'react'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, PHOTOBOOK_PIPELINE_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function PhotobookPipeline() {
  const [project, setProject] = useState({ title: 'Japan Series', imageCount: 120, targetPress: 'Kehrer / Dewi Lewis class' })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      setOut(await callClaude(CORE_SYSTEM_PROMPT, PHOTOBOOK_PIPELINE_PROMPT(project)))
    } catch (e) {
      setOut(e?.message || String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Creative</p>
        <h1 className="font-display text-4xl">Photobook pipeline</h1>
      </header>
      <div className="grid gap-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        {['title', 'imageCount', 'targetPress'].map((k) => (
          <label key={k} className="text-sm font-semibold capitalize">
            {k.replace(/([A-Z])/g, ' $1')}
            <input
              value={project[k]}
              onChange={(e) =>
                setProject((p) => ({ ...p, [k]: k === 'imageCount' ? Number(e.target.value) || 0 : e.target.value }))
              }
              type={k === 'imageCount' ? 'number' : 'text'}
              className="mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
            />
          </label>
        ))}
        <button type="button" onClick={run} disabled={busy} className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg">
          Generate checklist
        </button>
      </div>
      <LoadingQuote visible={busy} label="Pipeline" />
      {out && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{out}</pre>}
    </div>
  )
}
