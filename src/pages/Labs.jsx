import { useMemo, useState } from 'react'
import { PRINT_LABS, PAPER_RECOMMENDATIONS } from '../data/printLabs'

export default function Labs() {
  const [sort, setSort] = useState('quality')
  const sorted = useMemo(() => {
    const rows = [...PRINT_LABS]
    rows.sort((a, b) => {
      if (sort !== 'price') return b.qualityRating - a.qualityRating
      const pa = a.pricing?.['16x20']
      const pb = b.pricing?.['16x20']
      return (pa ?? 999999) - (pb ?? 999999)
    })
    return rows
  }, [sort])

  const [imageType, setImageType] = useState(PAPER_RECOMMENDATIONS[0].imageType)
  const rec = PAPER_RECOMMENDATIONS.find((p) => p.imageType === imageType)

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Print</p>
        <h1 className="font-display text-4xl">Lab guide</h1>
      </header>
      <div className="flex gap-2 text-xs font-semibold uppercase tracking-wide">
        <button
          type="button"
          onClick={() => setSort('quality')}
          className={sort === 'quality' ? 'text-frame-accent' : 'text-frame-muted'}
        >
          Sort: quality
        </button>
        <button
          type="button"
          onClick={() => setSort('price')}
          className={sort === 'price' ? 'text-frame-accent' : 'text-frame-muted'}
        >
          Sort: 16x20 price
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-frame-border bg-frame-card shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-frame-bg text-xs uppercase tracking-wide text-frame-muted">
            <tr>
              <th className="px-4 py-3">Lab</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Quality</th>
              <th className="px-4 py-3">16x20</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((lab) => (
              <tr key={lab.name} className="border-t border-frame-border">
                <td className="px-4 py-3 font-semibold">{lab.name}</td>
                <td className="px-4 py-3 text-frame-muted">{lab.location}</td>
                <td className="px-4 py-3">{lab.qualityRating}</td>
                <td className="px-4 py-3">${lab.pricing['16x20'] ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
        <h2 className="font-display text-2xl">Paper recommendation</h2>
        <select
          value={imageType}
          onChange={(e) => setImageType(e.target.value)}
          className="mt-3 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
        >
          {PAPER_RECOMMENDATIONS.map((p) => (
            <option key={p.imageType} value={p.imageType}>
              {p.imageType}
            </option>
          ))}
        </select>
        {rec && (
          <div className="mt-4 text-sm">
            <p className="font-semibold">{rec.paper}</p>
            <p className="text-frame-muted">{rec.reason}</p>
          </div>
        )}
      </section>
    </div>
  )
}
