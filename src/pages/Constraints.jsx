import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import callClaude from '../lib/claude'
import { CONSTRAINT_PROMPT, CORE_SYSTEM_PROMPT } from '../lib/prompts'
import { supabase } from '../lib/supabase'
import { LoadingQuote } from '../components/LoadingQuote'

export default function Constraints() {
  const [mode, setMode] = useState('library')
  const [aiInputs, setAiInputs] = useState({
    city: 'Reston',
    timeAvailable: '3 hours',
    project: 'Japan Series',
    energy: 3,
    recentPattern: 'Chasing light, skipping structure'
  })
  const [card, setCard] = useState('')
  const [busy, setBusy] = useState(false)

  const library = useQuery({
    queryKey: ['constraints-library'],
    queryFn: async () => {
      const { data, error } = await supabase.from('constraints_library').select('*')
      if (error) throw error
      return data || []
    }
  })

  async function runAi() {
    setBusy(true)
    setCard('')
    try {
      const text = await callClaude(CORE_SYSTEM_PROMPT, CONSTRAINT_PROMPT(aiInputs))
      setCard(text.trim())
    } catch (e) {
      setCard(String(e?.message || e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Creative drill</p>
        <h1 className="font-display text-4xl">Constraints</h1>
      </header>
      <div className="flex gap-2">
        {['library', 'ai'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={[
              'rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide',
              mode === m ? 'bg-frame-text text-frame-bg' : 'border border-frame-border text-frame-muted'
            ].join(' ')}
          >
            {m === 'library' ? 'From library' : 'AI generated'}
          </button>
        ))}
      </div>
      {mode === 'library' ? (
        <div className="rounded-2xl border border-frame-border bg-frame-card p-6 text-center shadow-sm">
          <button
            type="button"
            onClick={() => {
              const rows = library.data || []
              if (!rows.length) {
                setCard('No rows in constraints_library yet — run SQL seed.')
                return
              }
              const pick = rows[Math.floor(Math.random() * rows.length)]
              setCard(pick.constraint_text)
            }}
            className="rounded-full bg-frame-text px-5 py-2 text-sm font-semibold text-frame-bg"
          >
            Draw random constraint
          </button>
          {card && <p className="mt-6 font-display text-2xl leading-snug text-frame-text">{card}</p>}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
            {Object.entries(aiInputs).map(([key, val]) => (
              <label key={key} className="block text-sm font-semibold capitalize">
                {key.replace(/([A-Z])/g, ' $1')}
                {key === 'energy' ? (
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={val}
                    onChange={(e) => setAiInputs((s) => ({ ...s, energy: Number(e.target.value) }))}
                    className="mt-2 w-full"
                  />
                ) : (
                  <input
                    value={val}
                    onChange={(e) => setAiInputs((s) => ({ ...s, [key]: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
                  />
                )}
              </label>
            ))}
            <button
              type="button"
              onClick={runAi}
              disabled={busy}
              className="w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
            >
              Generate constraint
            </button>
          </div>
          <div>
            <LoadingQuote visible={busy} label="Forging constraint" />
            {card && <p className="rounded-2xl border border-frame-border bg-frame-card p-6 font-display text-2xl">{card}</p>}
          </div>
        </div>
      )}
    </div>
  )
}
