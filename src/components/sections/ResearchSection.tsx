import { useState } from 'react';
import { Check, Copy, ExternalLink, FileText } from 'lucide-react';
import researchData from '../../data/research.json';
import type { ResearchPaper, VerificationTier } from '../../types';

const papers = researchData as ResearchPaper[];

const TIER_DEFINITIONS: Array<{ id: VerificationTier; label: string; description: string }> = [
  { id: 'implemented', label: 'Implemented', description: 'Exists in code and executes reliably.' },
  { id: 'demonstrated', label: 'Demonstrated', description: 'Shown working in realistic scenarios.' },
  {
    id: 'experimentally-validated',
    label: 'Experimentally validated',
    description: 'Tested quantitatively against independent reference benchmarks.',
  },
  { id: 'under-development', label: 'Under development', description: 'Active work; formal validation or feature set pending.' },
];

const TIER_LABEL_MAP: Record<VerificationTier, string> = {
  implemented: 'Implemented',
  demonstrated: 'Demonstrated',
  'experimentally-validated': 'Experimentally validated',
  'under-development': 'Under development',
};

const DEM_COMPARISON = [
  { metric: 'MAE', terrainforge: '0.542 m', srtm: '10.120 m' },
  { metric: 'RMSE', terrainforge: '0.668 m', srtm: '18.420 m' },
  { metric: 'Mean bias', terrainforge: '+0.040 m', srtm: '+8.940 m' },
  { metric: 'Std dev (σ)', terrainforge: '0.389 m', srtm: '16.120 m' },
  { metric: 'R²', terrainforge: '0.984', srtm: '0.412' },
  { metric: 'Max residual*', terrainforge: '1.955 m', srtm: '52.530 m' },
];

const LOCATION_BREAKDOWN = [
  { location: 'Accra', region: 'Greater Accra', terrain: 'Coastal plain', n: 9, tf: '0.217 m', srtm: '2.280 m', note: '10.5×' },
  { location: 'Dodowa', region: 'Greater Accra', terrain: 'Transition', n: 4, tf: '1.797 m', srtm: '52.530 m', note: '29.2×' },
  { location: 'Aburi*', region: 'Eastern', terrain: 'Hilly / ridge', n: 2, tf: '1.225 m', srtm: '21.540 m', note: '17.6×' },
  { location: 'Enchi', region: 'Western North', terrain: 'Forest', n: 3, tf: '1.317 m', srtm: '8.020 m', note: '6.1×' },
  { location: 'Asankragwa', region: 'Western', terrain: 'Forest', n: 3, tf: '0.710 m', srtm: '6.380 m', note: '9.0×' },
  { location: 'Wiaso', region: 'Western North', terrain: 'Forest', n: 3, tf: '0.401 m', srtm: '6.390 m', note: '15.9×' },
  { location: 'Bibiani*', region: 'Western', terrain: 'Forest', n: 1, tf: '0.353 m', srtm: '0.114 m', note: 'Baseline' },
  { location: 'Mim*', region: 'Ahafo', terrain: 'Forest', n: 2, tf: '0.530 m', srtm: '0.100 m', note: 'Baseline' },
  { location: 'Sunyani', region: 'Bono', terrain: 'Forest / sav.', n: 4, tf: '0.669 m', srtm: '2.650 m', note: '4.0×' },
  { location: 'Bui', region: 'Savannah', terrain: 'Savannah', n: 3, tf: '0.119 m', srtm: '1.490 m', note: '12.5×' },
];

export function ResearchSection() {
  const [copiedDoi, setCopiedDoi] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<VerificationTier | 'all'>('all');

  const handleCopy = async (doi: string) => {
    try {
      await navigator.clipboard.writeText(doi);
      setCopiedDoi(doi);
      window.setTimeout(() => setCopiedDoi(null), 1800);
    } catch {
      // Clipboard may be restricted in some environments
    }
  };

  const visiblePapers =
    selectedTier === 'all' ? papers : papers.filter((p) => p.tier === selectedTier);

  return (
    <section
      id="research"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            03 · Research Arc (2026–2027)
          </p>
          <h2
            className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Three papers, one thread
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Connecting Ghana’s national grid discrepancy, survey-constrained terrain modeling, and
            an integrated web GIS-plus-CAD drafting studio — while separating implemented prototypes
            from experimentally validated findings.
          </p>
        </div>

        {/* Interactive Four-Tier Epistemic Taxonomy */}
        <div
          className="mt-8 grid grid-cols-1 gap-3 border-y py-5 sm:grid-cols-2 lg:grid-cols-5"
          style={{ borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={() => setSelectedTier('all')}
            aria-pressed={selectedTier === 'all'}
            className="flex min-h-[44px] flex-col items-start justify-center rounded-md px-3 py-2 text-left transition-colors cursor-pointer"
            style={{
              backgroundColor: selectedTier === 'all' ? 'var(--bg-subtle)' : 'transparent',
            }}
          >
            <span className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
              All tiers ({papers.length})
            </span>
            <span className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Show full research arc
            </span>
          </button>

          {TIER_DEFINITIONS.map((tier) => {
            const active = selectedTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => setSelectedTier(active ? 'all' : tier.id)}
                aria-pressed={active}
                className="flex min-h-[44px] flex-col items-start justify-center rounded-md px-3 py-2 text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-subtle)' : 'transparent',
                }}
              >
                <span
                  className="text-xs font-semibold"
                  style={{ color: active ? 'var(--accent)' : 'var(--text)' }}
                >
                  {tier.label}
                </span>
                <span className="mt-0.5 text-xs leading-snug" style={{ color: 'var(--text-muted)' }}>
                  {tier.description}
                </span>
              </button>
            );
          })}
        </div>

        {/* Paper Cards */}
        <div className="mt-10 space-y-8">
          {visiblePapers.length === 0 ? (
            <p className="py-8 text-sm" style={{ color: 'var(--text-muted)' }}>
              No papers currently sit in that status tier. Select “All tiers” to view the full arc.
            </p>
          ) : (
            visiblePapers.map((paper) => (
              <article
                key={paper.id}
                className="theme-surface rounded-lg border p-6 sm:p-8"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <span>
                    Paper {paper.order} · {paper.subtitle} · {TIER_LABEL_MAP[paper.tier]}
                  </span>
                  <span className="font-mono">[{paper.sourceId}]</span>
                </div>

                <h3
                  className="mt-3 max-w-4xl font-display text-2xl font-medium leading-snug"
                  style={{ color: 'var(--text)' }}
                >
                  {paper.title}
                </h3>

                <p className="mt-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  {paper.venue}
                  {paper.version ? ` · ${paper.version}` : ''}
                  {paper.license ? ` · ${paper.license}` : ''} · {paper.archiveNote}
                </p>

                <p
                  className="mt-5 max-w-3xl text-[15px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {paper.abstract}
                </p>

                <div className="mt-6 grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                      Key findings &amp; scope
                    </p>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {paper.findings.map((line) => (
                        <li key={line} className="flex gap-2.5">
                          <span style={{ color: 'var(--accent)' }} aria-hidden="true">
                            —
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5">
                    {paper.id === 'paper-terrainforge' ? (
                      <div className="rounded-md border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
                        <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                          QGIS 3.44 validation (N=34, 7 regions)
                        </p>
                        <table className="mt-3 w-full text-left text-xs">
                          <thead>
                            <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                              <th className="pb-2 font-medium">Metric</th>
                              <th className="pb-2 font-medium">TerrainForge</th>
                              <th className="pb-2 font-medium">SRTM</th>
                            </tr>
                          </thead>
                          <tbody className="font-mono tabular-nums">
                            {DEM_COMPARISON.map((row) => (
                              <tr key={row.metric} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                                <td className="py-1.5 font-sans" style={{ color: 'var(--text-secondary)' }}>
                                  {row.metric}
                                </td>
                                <td className="py-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
                                  {row.terrainforge}
                                </td>
                                <td className="py-1.5" style={{ color: 'var(--text-muted)' }}>
                                  {row.srtm}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-2.5 text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                          *Table 3 aggregate peak residual; §6.2 also notes a localized 6.184 m escarpment outlier at Dodowa <span className="font-mono">SGGA6/90/69</span>.
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-md border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
                        <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                          Methodological note
                        </p>
                        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {paper.limitations}
                        </p>
                        {paper.pdfUrl && (
                          <a
                            href={paper.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex min-h-[34px] items-center gap-1.5 text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                            style={{ color: 'var(--accent)' }}
                          >
                            <FileText className="h-3.5 w-3.5 shrink-0" />
                            {paper.pdfLabel ?? 'Read PDF'}
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {paper.id === 'paper-terrainforge' && (
                  <div className="mt-4 space-y-3">
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      Limitation: {paper.limitations}
                    </p>

                    <div className="flex flex-wrap items-center gap-5 text-xs">
                      {paper.pdfUrl && (
                        <a
                          href={paper.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1.5 font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                          style={{ color: 'var(--accent)' }}
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0" />
                          {paper.pdfLabel ?? 'Read August 2026 PDF (18 pp.)'}
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      )}
                      {paper.secondaryPdfUrl && (
                        <a
                          href={paper.secondaryPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1.5 font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0" />
                          {paper.secondaryPdfLabel ?? 'Read July 2026 pilot draft (13 pp.)'}
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      )}
                    </div>

                    <details
                      className="rounded-md border px-4 py-3 text-xs"
                      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
                    >
                      <summary
                        className="cursor-pointer font-medium select-none"
                        style={{ color: 'var(--text)' }}
                      >
                        Per-location breakdown — all 10 locations across 7 regions (Table 2)
                      </summary>
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left text-xs">
                          <thead>
                            <tr className="border-b" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                              <th className="pb-2 pr-3 font-medium">Location</th>
                              <th className="pb-2 pr-3 font-medium">Region</th>
                              <th className="pb-2 pr-3 font-medium">Terrain</th>
                              <th className="pb-2 pr-3 font-medium text-right">N</th>
                              <th className="pb-2 pr-3 font-medium text-right">TerrainForge</th>
                              <th className="pb-2 pr-3 font-medium text-right">SRTM</th>
                              <th className="pb-2 font-medium text-right">Ratio</th>
                            </tr>
                          </thead>
                          <tbody className="font-mono tabular-nums">
                            {LOCATION_BREAKDOWN.map((row) => (
                              <tr key={row.location} className="border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                                <td className="py-1.5 pr-3 font-sans font-medium" style={{ color: 'var(--text)' }}>
                                  {row.location}
                                </td>
                                <td className="py-1.5 pr-3 font-sans" style={{ color: 'var(--text-secondary)' }}>
                                  {row.region}
                                </td>
                                <td className="py-1.5 pr-3 font-sans" style={{ color: 'var(--text-muted)' }}>
                                  {row.terrain}
                                </td>
                                <td className="py-1.5 pr-3 text-right" style={{ color: 'var(--text-secondary)' }}>
                                  {row.n}
                                </td>
                                <td className="py-1.5 pr-3 text-right font-semibold" style={{ color: 'var(--accent)' }}>
                                  {row.tf}
                                </td>
                                <td className="py-1.5 pr-3 text-right" style={{ color: 'var(--text-muted)' }}>
                                  {row.srtm}
                                </td>
                                <td className="py-1.5 text-right font-sans" style={{ color: 'var(--text-secondary)' }}>
                                  {row.note}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-2 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          *Local subsets with N ≤ 2 should be interpreted cautiously. TerrainForge beat SRTM at 8 of 10 locations; SRTM posted lower error on flat forest baselines at Bibiani and Mim.
                        </p>
                        <div className="mt-3 border-t pt-3 text-[11px] leading-relaxed" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                          <p className="font-semibold" style={{ color: 'var(--text)' }}>
                            Pre-publication audit checks (queued before 2027 submission)
                          </p>
                          <ol className="mt-1.5 list-decimal space-y-1 pl-4">
                            <li>
                              <strong>MAE reconciliation:</strong> weighting Table 2’s 10 locations by N yields ~0.686 m (TerrainForge) and ~10.337 m (SRTM, ~15.1× ratio), vs Table 3’s reported 0.542 m and 10.120 m (18.7×).
                            </li>
                            <li>
                              <strong>Max residual conflict:</strong> §6.2 reports 6.184 m at Dodowa <span className="font-mono">SGGA6/90/69</span>, while Table 3 reports an overall max residual of 1.955 m.
                            </li>
                            <li>
                              <strong>Algorithm 1 pseudocode:</strong> weighted accumulators are initialized before the grid-cell loop and the exact-match short-circuit branch appears overwritten afterward (documentation fix; prose and 43/43 tests enforce exact preservation).
                            </li>
                          </ol>
                        </div>
                      </div>
                    </details>
                  </div>
                )}

                {/* DOI actions */}
                {paper.doi && paper.doiUrl && (
                  <div
                    className="mt-6 flex flex-wrap items-center gap-4 border-t pt-4 text-xs"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <a
                      href={paper.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 font-mono font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                      style={{ color: 'var(--accent)' }}
                    >
                      DOI {paper.doi}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(paper.doi!)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 text-xs font-medium cursor-pointer transition-colors"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                    >
                      {copiedDoi === paper.doi ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Copied DOI
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy DOI
                        </>
                      )}
                    </button>

                    {paper.previousDoi && (
                      <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                        Original v1.0.0: {paper.previousDoi}
                      </span>
                    )}
                  </div>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
