import { useState } from 'react'

export default function Certificate() {
  const [form, setForm] = useState({
    artist: 'Morley',
    title: '',
    medium: 'Archival pigment print',
    year: String(new Date().getFullYear()),
    dimensions: '',
    edition: '',
    printNumber: '',
    signed: 'Signed on verso'
  })

  const field = 'mt-1 w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm print:border-gray-300'

  return (
    <div className="space-y-6 print:block">
      <header className="print:hidden">
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Sales</p>
        <h1 className="font-display text-4xl">Certificate of authenticity</h1>
      </header>
      <div className="grid gap-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm print:hidden md:grid-cols-2">
        {Object.keys(form).map((k) => (
          <label key={k} className="text-sm font-semibold capitalize">
            {k.replace(/([A-Z])/g, ' $1')}
            <input
              value={form[k]}
              onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))}
              className={field}
            />
          </label>
        ))}
        <button type="button" onClick={() => window.print()} className="rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg md:col-span-2">
          Print certificate
        </button>
      </div>
      <div className="mx-auto max-w-lg rounded-2xl border-2 border-frame-text bg-frame-card p-10 text-center print:border-black print:p-12">
        <p className="font-display text-3xl">Certificate of Authenticity</p>
        <p className="mt-8 text-left text-sm leading-relaxed">
          This document certifies that the work titled <strong>{form.title || '____________'}</strong> by <strong>{form.artist}</strong> is an original photographic work.
        </p>
        <p className="mt-4 text-left text-sm leading-relaxed">
          Medium: {form.medium}. Year: {form.year}. Dimensions: {form.dimensions || '____________'}.
        </p>
        <p className="mt-4 text-left text-sm leading-relaxed">
          Edition: {form.edition || '____________'}. Print number: {form.printNumber || '____________'}.
        </p>
        <p className="mt-4 text-left text-sm leading-relaxed">{form.signed}.</p>
        <p className="mt-12 text-left text-sm text-frame-muted print:text-gray-600">Collector / registry notes: ________________________________</p>
      </div>
    </div>
  )
}
