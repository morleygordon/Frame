import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'

export default function InvoicesPage() {
  const qc = useQueryClient()
  const { data = [] } = useQuery({
    queryKey: ['invoices'],
    queryFn: async () => {
      const { data: rows, error } = await supabase.from('invoices').select('*').order('created_at', { ascending: false })
      if (error) throw error
      return rows || []
    }
  })

  const add = useMutation({
    mutationFn: async (e) => {
      e.preventDefault()
      const fd = new FormData(e.target)
      const line_items = [{ description: fd.get('line'), amount: Number(fd.get('amount') || 0) }]
      const total = line_items.reduce((s, x) => s + x.amount, 0)
      const { error } = await supabase.from('invoices').insert({
        client_name: fd.get('client_name'),
        client_email: fd.get('client_email'),
        service_type: fd.get('service_type'),
        line_items,
        total,
        status: 'unpaid',
        issue_date: fd.get('issue_date') || new Date().toISOString().slice(0, 10)
      })
      if (error) throw error
      e.target.reset()
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['invoices'] })
  })

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Finance</p>
        <h1 className="font-display text-4xl">Invoices</h1>
      </header>
      <form onSubmit={(e) => add.mutateAsync(e)} className="grid gap-2 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm md:grid-cols-2">
        <input name="client_name" required placeholder="Client" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="client_email" type="email" placeholder="Email" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="service_type" placeholder="Service" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="issue_date" type="date" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <input name="line" placeholder="Line item description" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm md:col-span-2" />
        <input name="amount" type="number" step="0.01" placeholder="Amount" className="rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm" />
        <button type="submit" className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Create invoice
        </button>
      </form>
      <ul className="space-y-2 text-sm">
        {data.map((inv) => (
          <li key={inv.id} className="flex justify-between rounded-xl border border-frame-border bg-frame-card px-3 py-2">
            <span>
              {inv.client_name} · {inv.status}
            </span>
            <span className="font-semibold">${inv.total ?? '—'}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
