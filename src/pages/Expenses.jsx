import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function Expenses() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['financial-records'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('financial_records').select('*').order('date', { ascending: false })
      if (error) throw error
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const row = {
        type: fd.get('type'),
        category: fd.get('category'),
        amount: fd.get('amount') ? Number(fd.get('amount')) : null,
        date: fd.get('date') || new Date().toISOString().slice(0, 10),
        description: fd.get('description'),
        deductible: fd.get('deductible') === 'on'
      }
      const { error } = await supabase.from('financial_records').insert(row)
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['financial-records'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Finance</p>
        <h1 className="font-display text-4xl">Expense tracker</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <select name="type" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input name="category" placeholder="Category" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="amount" type="number" step="0.01" placeholder="Amount" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="date" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="description" placeholder="Description" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <label className="flex items-center gap-2 text-sm md:col-span-2">
          <input type="checkbox" name="deductible" /> Deductible (verify with CPA)
        </label>
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Add record
        </button>
      </form>
      <ul className="space-y-2">
        {data.map((r) => (
          <li key={r.id} className="flex justify-between rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm">
            <span>
              {r.date} — {r.description}
            </span>
            <span className={r.type === 'income' ? 'text-emerald-700' : 'text-frame-text'}>
              {r.type === 'income' ? '+' : '-'}${r.amount ?? '—'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
