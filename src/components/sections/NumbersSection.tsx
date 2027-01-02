const EVIDENCE_NUMBERS: Array<{ value: string; label: string; context: string }> = [
  { value: '0.542 m', label: 'TerrainForge MAE', context: 'vs SRTM 10.120 m across N=34 benchmarks, 7 regions (Accra 0.217 m)' },
  { value: '18.7×', label: 'Lower MAE vs SRTM', context: 'RMSE 0.668 m vs 18.420 m (27.5× lower) at identical nodes' },
  { value: '0.984', label: 'TerrainForge R²', context: 'vs SRTM 0.412 across 34 benchmarks · 5 terrain types' },
  { value: '490 / 34', label: 'Grid study dataset', context: 'Control points and benchmarks in the EPSG:2136 paper' },
  { value: '423', label: 'Real LC control pts', context: 'Trained the capstone Isolation Forest anomaly detector' },
  { value: '14', label: 'Data leaks caught', context: 'Identified and fixed in the Malware Classifier 3-day sprint' },
  { value: '47 / 23 / 11', label: 'Archive inventory', context: 'GitHub repos / AI Studio apps (0 remixes) / HF Spaces' },
  { value: '13M', label: 'AI Studio tokens', context: '33,866 agent steps across 2026 original builds' },
  { value: '103 / 43 / 21', label: 'Automated tests', context: 'ITA-Cadastral-Studio / TerrainForge / Crisis Analyzer' },
  { value: '16 / 216', label: 'NADMO safe havens', context: 'Regions and districts indexed in the Crisis Analyzer' },
  { value: '494', label: 'GitHub contributions', context: 'Commit history built after 5+ untracked pre-MSSE failures' },
  { value: '0', label: 'Field adoption today', context: 'Licensed surveyors using the tools daily — target: 1 in 2027' },
];

export function NumbersSection() {
  return (
    <section
      id="overview"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Asymmetric editorial narrative split */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              01 · The Problem That Started Everything
            </p>
            <h2
              className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--text)' }}
            >
              Five failures before the units artifact
            </h2>
          </div>

          <div className="space-y-5 text-[15.5px] leading-relaxed lg:col-span-7" style={{ color: 'var(--text-secondary)' }}>
            <p>
              Before I understood why coordinate conversions in Ghana kept disagreeing, I had
              already failed at them five or more times. I had no commit history, no tests, and no
              way to compare one attempt to the next — so I rebuilt instead of debugging.
            </p>
            <p>
              In January 2026 I traced the apparent desktop-mobile discrepancy in Ghana Grid
              (EPSG:2136). Desktop GIS showed a false easting of 900,000 m, while mobile and web
              implementations used 274,291.3 m. The cause was a feet-to-metre conversion artifact
              (900,000 Ghana feet ≈ 274,320 m), not a broken parameter set. I released that
              clarification explicitly as v1.0.1 rather than leaving a misleading framing online.
            </p>

            {/* Hairline pull quote (no thick left border) */}
            <blockquote
              className="my-6 border-y py-5 font-display text-xl italic leading-snug"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            >
              “You cannot debug what you cannot trace, and you cannot research what you cannot
              reproduce.”
            </blockquote>
          </div>
        </div>

        {/* By the Numbers ledger */}
        <div className="mt-14 border-t pt-10" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
              2026 by the numbers
            </h3>
            <p className="max-w-md text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Overlapping counts, not separate portfolios. Raw deployment totals (232 Vercel, 105
              Cadastral Studio) are retained as process texture rather than outcome claims.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {EVIDENCE_NUMBERS.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-4 border-b py-4"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug" style={{ color: 'var(--text-muted)' }}>
                    {item.context}
                  </p>
                </div>
                <span
                  className="font-mono text-lg font-semibold tabular-nums whitespace-nowrap shrink-0"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
