import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import callClaude from '../lib/claude'
import { CORE_SYSTEM_PROMPT, EDIT_REVIEW_PROMPT } from '../lib/prompts'
import { supabase } from '../lib/supabase'
import { LoadingQuote } from '../components/LoadingQuote'

export default function EditReview() {
  const [projectId, setProjectId] = useState('')
  const [context, setContext] = useState('book')
  const [sequence, setSequence] = useState('Frame 1\nFrame 2\nFrame 3')
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  const projects = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data, error } = await supabase.from('bodies_of_work').select('*').order('title')
      if (error) throw error
      return data || []
    }
  })

  const projectTitle = projects.data?.find((p) => p.id === projectId)?.title || 'Project'

  async function run() {
    setBusy(true)
    setOut('')
    try {
      const seq = sequence
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
      const text = await callClaude(CORE_SYSTEM_PROMPT, EDIT_REVIEW_PROMPT(seq, projectTitle, context))
      setOut(text)
    } catch (e) {
      setOut(String(e?.message || e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Edit</p>
        <h1 className="font-display text-4xl">Edit review</h1>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <label className="text-sm font-semibold">Project</label>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
          >
            <option value="">Pick a project</option>
            {(projects.data || []).map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
          <label className="text-sm font-semibold">Context</label>
          <select
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
          >
            {['book', 'website', 'exhibition', 'competition'].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <label className="text-sm font-semibold">Ordered sequence</label>
          <textarea
            rows={10}
            value={sequence}
            onChange={(e) => setSequence(e.target.value)}
            className="w-full rounded-xl border border-frame-border bg-frame-bg p-3 text-sm"
          />
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="w-full rounded-xl bg-frame-text py-2 text-sm font-semibold text-frame-bg disabled:opacity-50"
          >
            Critique edit
          </button>
        </div>
        <div>
          <LoadingQuote visible={busy} label="Reviewing edit" />
          {out && (
            <article className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">{out}</pre>
            </article>
          )}
        </div>
      </div>
    </div>
  )
}
