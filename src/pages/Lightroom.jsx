export default function Lightroom() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Workflow</p>
        <h1 className="font-display text-4xl">Lightroom discipline</h1>
      </header>
      <section className="rounded-2xl border border-frame-border bg-frame-card p-5 shadow-sm">
        <h2 className="font-display text-2xl">Edit order</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          <li>White balance first.</li>
          <li>Exposure.</li>
          <li>Highlights / shadows.</li>
          <li>Whites / blacks.</li>
          <li>Tone curve.</li>
          <li>HSL — teal correction first.</li>
          <li>Color grading.</li>
          <li>Detail.</li>
          <li>Lens corrections.</li>
          <li>Local adjustments last.</li>
        </ol>
      </section>
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950 shadow-sm">
        <h2 className="font-display text-2xl text-amber-950">Over-processing checklist</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Clarity ≤ 20 (prefer 10–15).</li>
          <li>Texture ≤ 25.</li>
          <li>Dehaze ≤ 15 unless fog is subject.</li>
          <li>Shadow detail retained.</li>
          <li>Highlights not fully blown.</li>
          <li>Vignette subtle (about −20 max).</li>
        </ul>
      </section>
    </div>
  )
}
