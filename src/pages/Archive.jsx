import { useState } from 'react'
import callClaude from '../lib/claude'
import { appendProcessingMandate, ARCHIVE_PROMPT, CORE_SYSTEM_PROMPT } from '../lib/prompts'
import { getImageBase64, insert, uploadImage } from '../lib/db'
import { LoadingQuote } from '../components/LoadingQuote'

export default function Archive() {
  const [stats, setStats] = useState({ reviewed: 0, salvageable: 0 })
  const [out, setOut] = useState('')
  const [busy, setBusy] = useState(false)

  async function onFile(file) {
    if (!file) return
    setBusy(true)
    setOut('')
    try {
      const { filePath, signedUrl } = await uploadImage(file, null)
      const base64 = await getImageBase64(filePath)
      const verdict = await callClaude(
        CORE_SYSTEM_PROMPT,
        appendProcessingMandate(ARCHIVE_PROMPT),
        base64,
        file.type || 'image/jpeg'
      )
      setOut(verdict)
      setStats((s) => ({ reviewed: s.reviewed + 1, salvageable: s.salvageable + (verdict.includes('Salvageable') ? 1 : 0) }))
      await insert('images', {
        storage_path: filePath,
        storage_url: signedUrl,
        filename: file.name,
        ai_evaluation: verdict,
        evaluation_track: 'archive'
      })
    } catch (e) {
      setOut(String(e?.message || e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Archive</p>
        <h1 className="font-display text-4xl">X100F salvage</h1>
        <p className="text-sm text-frame-muted">
          Fuji X100F archive across Morocco, India, Georgia, Armenia, Jordan, Saudi Arabia, Guatemala, Hong Kong, and
          others — brutal honesty per spec.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-frame-border bg-frame-card p-4 text-sm shadow-sm">
          <p>Reviewed this session: {stats.reviewed}</p>
          <p>Salvageable hits: {stats.salvageable}</p>
        </div>
        <label className="md:col-span-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-frame-border bg-frame-bg px-4 py-10 text-center text-sm text-frame-muted">
          <input type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          Upload archive frame
        </label>
      </div>
      <LoadingQuote visible={busy} label="Salvage audit" />
      {out && (
        <article className="rounded-2xl border border-frame-border bg-frame-card p-4 shadow-sm">
          <pre className="whitespace-pre-wrap text-sm leading-relaxed">{out}</pre>
        </article>
      )}
    </div>
  )
}
