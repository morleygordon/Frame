export default function Color() {
  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs uppercase tracking-[0.3em] text-frame-muted">Output</p>
        <h1 className="font-display text-4xl">Color management</h1>
      </header>
      <section className="rounded-2xl border border-frame-border bg-frame-card p-5 shadow-sm">
        <h2 className="font-display text-2xl">Decision tree</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-frame-text">
          <li>Instagram / web → sRGB, 72ppi, long edge 2400px.</li>
          <li>Chromogenic lab print → sRGB, 300ppi.</li>
          <li>Inkjet fine art → AdobeRGB, 300ppi.</li>
          <li>Exhibition large → ProPhoto or AdobeRGB, 300ppi.</li>
          <li>Competitions → read rules (usually sRGB).</li>
        </ul>
      </section>
      <section className="rounded-2xl border border-frame-border bg-frame-card p-5 shadow-sm">
        <h2 className="font-display text-2xl">Soft proofing (Lightroom)</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          <li>View → Soft Proofing → Enable.</li>
          <li>Create Proof Copy when prompted.</li>
          <li>Profile → lab ICC.</li>
          <li>Intent: Perceptual (most) / Relative Colorimetric (clean colors).</li>
          <li>Simulate Paper & Ink on.</li>
          <li>Adjust proof copy only.</li>
        </ol>
        <p className="mt-4 text-sm text-frame-muted">
          Monitors emit light; prints reflect pigment. Calibrate monthly (Spyder X / X-Rite), target D65, 120 cd/m², gamma 2.2.
        </p>
      </section>
    </div>
  )
}
