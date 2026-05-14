import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import callClaude from '../lib/claude'
import { appendProcessingMandate, CORE_SYSTEM_PROMPT, EVALUATION_PROMPT } from '../lib/prompts'
import { supabase } from '../lib/supabase'
import { getImageBase64, insert, uploadImage } from '../lib/db'
import { LoadingQuote } from '../components/LoadingQuote'

const TRACKS = [
  { id: 'thesis', label: 'Thesis track' },
  { id: 'street', label: 'Street project' },
  { id: 'quality', label: 'Pure quality' }
]

export default function Rating() {
  const [tracks, setTracks] = useState(['thesis', 'quality'])
  const [projectId, setProjectId] = useState('')
  const [result, setResult] = useState('')
  const [busy, setBusy] = useState(false)
  const [previewUrl, setPreviewUrl] = useState('')

  const projects = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data, error } = await supabase.from('bodies_of_work').select('*').order('title')
      if (error) throw error
      return data || []
    }
  })

  const selectedProject = useMemo(
    () => projects.data?.find((p) => p.id === projectId) || null,
    [projects.data, projectId]
  )

  async function onFile(file) {
    if (!file) return
    setBusy(true)
    setResult('')
    try {
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl(objectUrl)
      const { filePath, signedUrl } = await uploadImage(file, projectId || null)
      const base64 = await getImageBase64(filePath)
      const prompt = appendProcessingMandate(EVALUATION_PROMPT(tracks, selectedProject || { title: 'Unassigned' }))
      const evaluation = await callClaude(CORE_SYSTEM_PROMPT, prompt, base64, file.type || 'image/jpeg')
      setResult(evaluation)
      await insert('images', {
        project_id: projectId || null,
        storage_path: filePath,
        storage_url: signedUrl,
        filename: file.name,
        ai_evaluation: evaluation,
        evaluation_track: tracks.join(',')
      })
    } catch (e) {
      setResult(`Error: ${e?.message || e}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Evaluate</p>
        <h1 className="font-display text-4xl">Photo rating</h1>
        <p className="mt-2 max-w-2xl text-sm text-frame-muted">
          Upload a web-sized JPEG (≈2400px long edge) for evaluation. Full-resolution stays in Lightroom — Supabase free
          tier storage is finite.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-frame-border bg-frame-card p-5 shadow-sm">
          <label className="block text-sm font-semibold">Project</label>
          <select
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="w-full rounded-xl border border-frame-border bg-frame-bg px-3 py-2 text-sm"
          >
            <option value="">Unassigned</option>
            {(projects.data || []).map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>

          <div>
            <p className="text-sm font-semibold">Tracks</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TRACKS.map((t) => {
                const active = tracks.includes(t.id)
                return (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() =>
                      setTracks((prev) => (active ? prev.filter((x) => x !== t.id) : [...prev, t.id]))
                    }
                    className={[
                      'rounded-full px-3 py-1 text-xs font-semibold',
                      active ? 'bg-frame-text text-frame-bg' : 'border border-frame-border text-frame-muted'
                    ].join(' ')}
                  >
                    {t.label}
                  </button>
                )
              })}
            </div>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-frame-border bg-frame-bg px-4 py-10 text-center text-sm text-frame-muted hover:border-frame-accent">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onFile(e.target.files?.[0])}
            />
            Tap to upload image
          </label>
        </div>

        <div className="space-y-4">
          <LoadingQuote visible={busy} label="Evaluating" />
          {previewUrl && (
            <img src={previewUrl} alt="Preview" className="w-full rounded-2xl border border-frame-border object-contain" />
          )}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            Processing flags (teal cast + over-processing) are mandatory in the model prompt — review the prose section
            even when scores look strong.
          </div>
          {result && (
            <article className="rounded-2xl border border-frame-border bg-frame-card p-5 shadow-sm">
              <pre className="whitespace-pre-wrap text-sm leading-relaxed">{result}</pre>
            </article>
          )}
        </div>
      </div>
    </div>
  )
}
