import { useEffect, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, GEAR_VERDICT_PROMPT } from '../lib/prompts'
import { GEAR_WATCH_LIST } from '../data/gearWatchList'
import { supabase } from '../lib/supabase'
import { LoadingQuote } from '../components/LoadingQuote'

export default function GearAlerts() {
  const qc = useQueryClient()
  const [product, setProduct] = useState('Leica SL3')
  const [brand, setBrand] = useState('Leica')
  const [specs, setSpecs] = useState('Full-frame mirrorless, L-mount, high-res EVF')
  const [price, setPrice] = useState('$6,995')
  const [verdict, setVerdict] = useState('')
  const [busy, setBusy] = useState(false)

  const alerts = useQuery({
    queryKey: ['gear-alerts'],
    queryFn: async () => {
      const { data, error } = await supabase.from('gear_alerts').select('*').order('created_at', { ascending: false })
      if (error) throw error
      return data || []
    }
  })

  useEffect(() => {
    void (async () => {
      await supabase.from('gear_alerts').update({ seen: true }).eq('seen', false)
      await qc.invalidateQueries({ queryKey: ['gear-alerts'] })
      await qc.invalidateQueries({ queryKey: ['gear-alerts-unread'] })
    })()
  }, [qc])

  async function run() {
    setBusy(true)
    setVerdict('')
    try {
      const text = await callClaude(
        CORE_SYSTEM_PROMPT,
        GEAR_VERDICT_PROMPT({ name: product, brand, specs, price })
      )
      setVerdict(text)
    } catch (e) {
      setVerdict(String(e?.message || e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Kit</p>
        <h1 className="font-display text-4xl">Gear intelligence</h1>
      </header>
      <section className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <h2 className="font-display text-xl">Watch list</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {GEAR_WATCH_LIST.map((row) => (
            <li key={row.brand}>
              <span className="font-semibold">{row.brand}:</span> {row.products.join(', ')}
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <h2 className="font-display text-xl">Supabase alerts</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {(alerts.data || []).map((a) => (
            <li key={a.id} className="flex justify-between gap-3">
              <span>
                {a.brand} {a.product}
              </span>
              <span className="text-frame-muted">{a.status}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          {[
            ['product', product, setProduct],
            ['brand', brand, setBrand],
            ['specs', specs, setSpecs],
            ['price', price, setPrice]
          ].map(([key, val, setter]) => (
            <label key={key} className="block text-sm font-semibold capitalize">
              {key}
              <input
                value={val}
                onChange={(e) => setter(e.target.value)}
                className="mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
              />
            </label>
          ))}
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
          >
            Request verdict
          </button>
        </div>
        <div>
          <LoadingQuote visible={busy} label="Assessing gear" />
          {verdict && (
            <article className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">{verdict}</pre>
            </article>
          )}
        </div>
      </div>
    </div>
  )
}
