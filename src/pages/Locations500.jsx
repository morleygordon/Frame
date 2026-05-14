import { useMemo, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { get500Locations, updateLocationStatus } from '../lib/db'

const STATUSES = [
  { id: 'unvisited', label: 'Unvisited' },
  { id: 'completed', label: 'Completed' },
  { id: 'more_here', label: 'More here' },
  { id: 'finished_for_now', label: 'Done for now' }
]

function monthCompletedCount(rows) {
  const start = new Date()
  start.setDate(1)
  const key = start.toISOString().slice(0, 7)
  return rows.filter((r) => {
    if (r.status !== 'completed') return false
    const dates = Array.isArray(r.visit_dates) ? r.visit_dates : []
    return dates.some((d) => String(d).startsWith(key))
  }).length
}

export default function Locations500() {
  const qc = useQueryClient()
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('rank')

  const query = useQuery({
    queryKey: ['locations-500'],
    queryFn: () => get500Locations()
  })

  const rows = query.data || []

  const filtered = useMemo(() => {
    let list = rows
    if (tab === 'queue') {
      list = list.filter((r) => ['more_here', 'finished_for_now'].includes(r.status))
    }
    if (status) list = list.filter((r) => r.status === status)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((r) => `${r.city} ${r.country || ''}`.toLowerCase().includes(q))
    }
    if (category.trim()) {
      list = list.filter((r) => JSON.stringify(r.categories || []).toLowerCase().includes(category.toLowerCase()))
    }
    const sorted = [...list]
    sorted.sort((a, b) => {
      if (sort === 'thesis') return (b.thesis_alignment || 0) - (a.thesis_alignment || 0)
      if (sort === 'time') return String(a.time_sensitivity).localeCompare(String(b.time_sensitivity))
      return (a.rank || 0) - (b.rank || 0)
    })
    return sorted
  }, [rows, tab, status, search, category, sort])

  const mutation = useMutation({
    mutationFn: ({ id, next }) => updateLocationStatus(id, next),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['locations-500'] })
  })

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Discovery</p>
          <h1 className="font-display text-4xl">The 500</h1>
          <p className="text-sm text-frame-muted">
            Completed this month:{' '}
            <span className="font-semibold text-frame-text">{monthCompletedCount(rows)}</span>
          </p>
        </div>
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'queue', label: 'Return queue' }
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setTab(b.id)}
              className={[
                'rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide',
                tab === b.id ? 'bg-frame-text text-frame-bg' : 'border border-frame-border text-frame-muted'
              ].join(' ')}
            >
              {b.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid gap-3 md:grid-cols-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search city / country"
          className="rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm md:col-span-2"
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm">
          <option value="">Any status</option>
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm">
          <option value="rank">Sort: rank</option>
          <option value="thesis">Sort: thesis alignment</option>
          <option value="time">Sort: time sensitivity</option>
        </select>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Filter category token (e.g. sacred)"
          className="rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm md:col-span-4"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <AnimatePresence>
          {filtered.slice(0, 120).map((loc) => (
            <motion.article
              layout
              key={loc.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-4xl text-frame-accent">#{loc.rank}</p>
                  <h2 className="font-display text-2xl">
                    {loc.city}
                    <span className="text-base text-frame-muted"> — {loc.country}</span>
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(Array.isArray(loc.categories) ? loc.categories : []).map((c) => (
                      <span key={c} className="rounded-full bg-frame-bg px-2 py-0.5 text-[11px] uppercase tracking-wide text-frame-muted">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right text-xs text-frame-muted">
                  <div>Thesis {loc.thesis_alignment || '—'}</div>
                  <div>Legacy {loc.photographic_legacy || '—'}</div>
                  <div>Unique {loc.visual_uniqueness || '—'}</div>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-frame-text">{loc.why_shoot_here}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-full bg-emerald-700 px-3 py-1 text-xs font-semibold text-white"
                  onClick={() => mutation.mutate({ id: loc.id, next: 'completed' })}
                >
                  Completed
                </button>
                <button
                  type="button"
                  className="rounded-full bg-frame-accent px-3 py-1 text-xs font-semibold text-frame-bg"
                  onClick={() => mutation.mutate({ id: loc.id, next: 'more_here' })}
                >
                  More here
                </button>
                <button
                  type="button"
                  className="rounded-full border border-frame-border px-3 py-1 text-xs font-semibold text-frame-text"
                  onClick={() => mutation.mutate({ id: loc.id, next: 'finished_for_now' })}
                >
                  Done for now
                </button>
              </div>
              {loc.time_sensitivity === 'critical' && (
                <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-900">
                  Critical time sensitivity — prioritize this window in the next 18 months.
                </p>
              )}
              {loc.return_prompt_date && (
                <p className="mt-2 text-xs text-frame-muted">Return prompt: {loc.return_prompt_date}</p>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {filtered.length > 120 && (
        <p className="text-center text-sm text-frame-muted">Showing first 120 matches — tighten filters to narrow.</p>
      )}
    </div>
  )
}
