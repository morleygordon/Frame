import { useMemo, useState } from 'react'
import { calculateEditionPricing, MARKET_BENCHMARKS } from '../data/collectors'

export default function Pricing() {
  const [base, setBase] = useState(2200)
  const [edition, setEdition] = useState(10)
  const schedule = useMemo(() => calculateEditionPricing(base, edition), [base, edition])

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Sales</p>
        <h1 className="font-display text-4xl">Pricing calculator</h1>
      </header>
      <div className="rounded-2xl border border-frame-warning bg-amber-50 p-4 text-sm text-amber-950">
        Most photographers price too low. This banner stays. Underpricing signals insecurity to serious collectors.
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="text-sm font-semibold">
          Base price
          <input
            type="number"
            value={base}
            onChange={(e) => setBase(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm"
          />
        </label>
        <label className="text-sm font-semibold">
          Edition size
          <input
            type="number"
            value={edition}
            min={1}
            onChange={(e) => setEdition(Math.max(1, Number(e.target.value) || 1))}
            className="mt-1 w-full rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm"
          />
        </label>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-frame-border bg-frame-card shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-frame-bg text-xs uppercase tracking-wide text-frame-muted">
            <tr>
              <th className="px-4 py-3">Print #</th>
              <th className="px-4 py-3">Price</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((row) => (
              <tr key={row.print} className="border-t border-frame-border">
                <td className="px-4 py-2">{row.print}</td>
                <td className="px-4 py-2 font-semibold">${row.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <h2 className="font-display text-2xl">Benchmarks</h2>
        <pre className="mt-3 whitespace-pre-wrap text-xs text-frame-muted">{JSON.stringify(MARKET_BENCHMARKS, null, 2)}</pre>
      </section>
    </div>
  )
}
