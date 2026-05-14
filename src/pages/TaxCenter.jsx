import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function TaxCenter() {
  const { data = [] } = useQuery({
    queryKey: ['financial-records'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('financial_records').select('*')
      if (error) throw error
      return rows || []
    }
  })

  const summary = useMemo(() => {
    const ded = data.filter((r) => r.deductible && r.type === 'expense')
    const total = ded.reduce((s, r) => s + Number(r.amount || 0), 0)
    const byCat = ded.reduce((m, r) => {
      const c = r.category || 'uncategorized'
      m[c] = (m[c] || 0) + Number(r.amount || 0)
      return m
    }, {})
    return { total, byCat }
  }, [data])

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Finance</p>
        <h1 className="font-display text-4xl">Tax prep view</h1>
        <p className="text-sm text-frame-muted">Not tax advice — organizer for CPA meetings.</p>
      </header>
      <div className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <p className="font-display text-3xl text-frame-accent">${summary.total.toFixed(2)}</p>
        <p className="text-sm text-frame-muted">Flagged deductible expenses (running total)</p>
        <ul className="mt-4 space-y-1 text-sm">
          {Object.entries(summary.byCat).map(([c, v]) => (
            <li key={c} className="flex justify-between">
              <span>{c}</span>
              <span>${Number(v).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
