import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT } from '../lib/prompts'
import { LoadingQuote } from '../components/LoadingQuote'

export default function EmailArsenal() {
  const [busyId, setBusyId] = useState(null)
  const [ai, setAi] = useState('')

  const { data = [] } = useQuery({
    queryKey: ['email-templates'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('email_campaign_templates').select('*').order('slot')
      if (error) {
        console.warn(error.message)
        return []
      }
      return rows || []
    }
  })

  async function personalize(row) {
    setBusyId(row.id)
    setAi('')
    const prompt = `Rewrite this email template in Morley's voice (direct, thesis-forward, zero hype). Keep subject under 70 chars. Template:\nSubject: ${row.subject}\n\n${row.body}`
    try {
      setAi(await callClaude(CORE_SYSTEM_PROMPT, prompt))
    } catch (e) {
      setAi(e?.message || String(e))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Business</p>
        <h1 className="font-display text-4xl">20-email campaign</h1>
        <p className="text-sm text-frame-muted">Seeded slots — personalize with Claude, then paste into your ESP.</p>
      </header>
      <LoadingQuote visible={!!busyId} label="Personalizing" />
      {ai && <pre className="whitespace-pre-wrap rounded-2xl border border-frame-border bg-frame-card p-4 text-sm">{ai}</pre>}
      <ul className="space-y-3">
        {data.map((row) => (
          <li key={row.id} className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-frame-accent">{row.slot}</p>
                <p className="font-semibold">{row.subject}</p>
                <p className="mt-2 text-sm text-frame-muted">{row.body}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(`${row.subject}\n\n${row.body}`)}
                  className="rounded-full border border-frame-border px-3 py-1 text-xs font-semibold"
                >
                  Copy
                </button>
                <button
                  type="button"
                  onClick={() => personalize(row)}
                  className="rounded-full bg-frame-text px-3 py-1 text-xs font-semibold text-frame-bg"
                >
                  Claude
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
