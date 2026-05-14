import { useMemo, useState } from 'react'
import { PHOTOGRAPHER_TIERS, allPhotographers } from '../data/photographers'

export default function Photographers() {
  const [tier, setTier] = useState(1)
  const [query, setQuery] = useState('')
  const [thesisOnly, setThesisOnly] = useState(false)

  const list = useMemo(() => {
    let base = PHOTOGRAPHER_TIERS[tier] || []
    if (thesisOnly) base = base.filter((p) => p.relevanceToYourWork)
    return base.filter((p) => {
      const hay = `${p.name} ${p.thesis || ''} ${p.nationality || ''}`.toLowerCase()
      if (query && !hay.includes(query.toLowerCase())) return false
      return true
    })
  }, [tier, query, thesisOnly])

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Canon</p>
        <h1 className="font-display text-4xl">Photographer directory</h1>
        <p className="text-sm text-frame-muted">{allPhotographers().length} seeded entries — expand freely in `src/data/photographers.js`.</p>
      </header>
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTier(t)}
            className={[
              'rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide',
              tier === t ? 'bg-frame-text text-frame-bg' : 'border border-frame-border text-frame-muted'
            ].join(' ')}
          >
            Tier {t}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name / thesis"
          className="min-w-[200px] flex-1 rounded-xl border border-frame-border bg-frame-card px-3 py-2 text-sm"
        />
        <label className="flex items-center gap-2 text-sm text-frame-muted">
          <input type="checkbox" checked={thesisOnly} onChange={(e) => setThesisOnly(e.target.checked)} />
          Thesis-relevant entries
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p) => (
          <article key={p.id} className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
            <h2 className="font-display text-2xl">{p.name}</h2>
            <p className="text-xs uppercase tracking-wide text-frame-muted">{p.nationality}</p>
            {p.thesis && <p className="mt-2 text-sm leading-relaxed text-frame-text">{p.thesis}</p>}
            {p.relevanceToYourWork && (
              <p className="mt-3 text-sm italic text-frame-muted">Relevance: {p.relevanceToYourWork}</p>
            )}
            {p.studyPriority && (
              <span className="mt-3 inline-block rounded-full bg-frame-bg px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-frame-accent">
                {p.studyPriority}
              </span>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
