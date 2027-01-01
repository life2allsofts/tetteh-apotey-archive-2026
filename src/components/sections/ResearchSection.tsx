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
  { metric: 'MAE', terrainforge: '0.217 m', srtm: '2.620 m' },
  { metric: 'RMSE', terrainforge: '0.270 m', srtm: '2.630 m' },
  { metric: 'Mean bias', terrainforge: '+0.038 m', srtm: '+2.620 m' },
  { metric: 'Max residual', terrainforge: '0.432 m', srtm: '2.960 m' },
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
                          QGIS validation (N=9, Accra Cantonment)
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
                                <td className="py-2 font-sans" style={{ color: 'var(--text-secondary)' }}>
                                  {row.metric}
                                </td>
                                <td className="py-2 font-semibold" style={{ color: 'var(--accent)' }}>
                                  {row.terrainforge}
                                </td>
                                <td className="py-2" style={{ color: 'var(--text-muted)' }}>
                                  {row.srtm}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="rounded-md border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
                        <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                          Methodological note &amp; PDF slot
                        </p>
                        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {paper.limitations}
                        </p>
                        <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          <FileText className="h-3.5 w-3.5 shrink-0" />
                          Drop PDF at {paper.pdfPlaceholder}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {paper.id === 'paper-terrainforge' && (
                  <p className="mt-4 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Limitation: {paper.limitations} · PDF slot: <span className="font-mono">{paper.pdfPlaceholder}</span>
                  </p>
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
