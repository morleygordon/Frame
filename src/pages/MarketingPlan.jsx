import { useState } from 'react'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, MARKETING_PLAN_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function MarketingPlan() {
  const [ctx, setCtx] = useState({
    activeProject: 'Japan Series',
    websiteStatus: '5-section Squarespace — not launched',
    monthlyShootDays: 4,
    biggestGap: 'Website launch + lab proof chain'
  })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    setOut('')
    try {
      setOut(await callClaude(CORE_SYSTEM_PROMPT, MARKETING_PLAN_PROMPT(ctx)))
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
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Business</p>
        <h1 className="font-display text-4xl">Marketing plan</h1>
      </header>
      <div className="grid gap-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        {Object.keys(ctx).map((k) => (
          <label key={k} className="text-sm font-semibold capitalize">
            {k.replace(/([A-Z])/g, ' $1')}
            <textarea value={ctx[k]} onChange={(e) => setCtx((c) => ({ ...c, [k]: e.target.value }))} rows={2} className={field} />
          </label>
        ))}
        <button type="button" onClick={run} disabled={busy} className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Generate 90-day plan
        </button>
      </div>
      <LoadingQuote visible={busy} label="Planning" />
      {out && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{out}</pre>}
    </div>
  )
}
