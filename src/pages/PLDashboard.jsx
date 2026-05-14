import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function PLDashboard() {
  const { data = [] } = useQuery({
    queryKey: ['financial-records'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('financial_records').select('*')
      if (error) throw error
      return rows || []
    }
  })

  const pl = useMemo(() => {
    let income = 0
    let expense = 0
    for (const r of data) {
      const n = Number(r.amount || 0)
      if (r.type === 'income') income += n
      else expense += n
    }
    return { income, expense, net: income - expense }
  }, [data])

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Finance</p>
        <h1 className="font-display text-4xl">P&L snapshot</h1>
        <p className="text-sm text-frame-muted">From `financial_records` types income vs expense.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <p className="text-xs uppercase text-frame-muted">Income</p>
          <p className="font-display text-3xl text-emerald-700">${pl.income.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <p className="text-xs uppercase text-frame-muted">Expenses</p>
          <p className="font-display text-3xl text-frame-text">${pl.expense.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <p className="text-xs uppercase text-frame-muted">Net</p>
          <p className={`font-display text-3xl ${pl.net >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>${pl.net.toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}
