import { useState } from 'react';
import methodologyData from '../../data/methodology.json';
import type { MethodologyRun } from '../../types';

const runs = methodologyData as MethodologyRun[];

const AI_STAGES = [
  {
    stage: 'Stage 0',
    period: 'Feb–Jun',
    title: 'Parallel multi-chat orchestration',
    detail: 'Specialized concurrent sessions under one human orchestrator across Malware Classifier, Acme, and Capstone.',
  },
  {
    stage: 'Stage 0.5',
    period: 'May 12–13',
    title: 'Classical computer vision (EuroSAT)',
    detail: 'PyTorch ResNet-18 pipeline deployed to two HF Spaces; public benchmark, kept distinct from generative AI.',
  },
  {
    stage: 'Stage 1',
    period: 'May 16',
    title: 'Google AI Professional Certificate',
    detail: '7 Coursera courses culminating in AI-Bible-Mate with dynamic quizzes, scholar chat, and voice accessibility.',
  },
  {
    stage: 'Stage 2',
    period: 'Jun–Dec',
    title: 'Production grounded RAG',
    detail: 'Ghana Crisis Geospatial Analyzer v2.4.2: strict JSON schema, 100-entry LRU cache, 5xx backoff, 429 fast-fail.',
  },
  {
    stage: 'Stage 3',
    period: 'Dec 2026',
    title: 'Reflective archive assistant',
    detail: 'This archive reuses Stage 2’s exact RAG pattern over the 2026 corpus with inline source citations.',
  },
];

export function MethodSection() {
  const [selectedId, setSelectedId] = useState<string>(runs[0].id);
  const activeRun = runs.find((r) => r.id === selectedId) ?? runs[0];

  return (
    <section
      id="method"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            05 · Method &amp; AI Tooling
          </p>
          <h2
            className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Parallel multi-chat orchestration
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Documented in project-level <span className="font-mono text-xs">ai-tooling.md</span>{' '}
            files between February and June 2026. The invariant across every topology: the human is
            the integration layer. This archive itself was built with the same four-session
            orchestration workflow — see <span className="font-mono text-xs">docs/ai-tooling.md</span>{' '}
            (<span className="font-mono text-xs">[tooling:archive-build-jan2027]</span>).
          </p>
        </div>

        {/* Interactive topology switcher */}
        <div className="mt-8">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-md border p-1"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="tablist"
            aria-label="Orchestration run"
          >
            {runs.map((run) => {
              const active = run.id === selectedId;
              return (
                <button
                  key={run.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(run.id)}
                  className="min-h-[38px] rounded-sm px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text)' : 'var(--text-muted)',
                    boxShadow: active ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  {run.project}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected topology inspector */}
        <div
          className="theme-surface mt-6 rounded-lg border p-6 sm:p-8"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
            <div>
              <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                {activeRun.date} · {activeRun.topologyLabel} · [{activeRun.sourceId}]
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
                {activeRun.project}
              </h3>
            </div>
            {activeRun.effortNote && (
              <p className="max-w-sm text-xs" style={{ color: 'var(--text-muted)' }}>
                {activeRun.effortNote}
              </p>
            )}
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {activeRun.summary}
          </p>

          {/* Dynamic Topology Diagram */}
          <div className="mt-8 rounded-md border p-5" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
            <div className="mx-auto max-w-xs rounded-md border px-4 py-2.5 text-center" style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-elevated)' }}>
              <p className="font-mono text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                Human Orchestrator
              </p>
              <p className="mt-0.5 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Routing · Validation · Integration
              </p>
            </div>

            <div className="mx-auto h-5 w-px" style={{ backgroundColor: 'var(--border-strong)' }} aria-hidden="true" />

            <div
              className={`grid gap-3 ${
                activeRun.chats.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
              }`}
            >
              {activeRun.chats.map((chat) => (
                <div
                  key={chat.id}
                  className="rounded-md border p-3.5"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
                >
                  <p className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {chat.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                    {chat.role}
                  </p>
                  <p className="mt-1.5 text-xs leading-snug" style={{ color: 'var(--text-secondary)' }}>
                    {chat.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tool split + outcome */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                Documented tool distribution
              </p>
              <div className="mt-3 space-y-3">
                {activeRun.toolSplit.map((item) => (
                  <div key={item.tool}>
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-medium" style={{ color: 'var(--text)' }}>
                        {item.tool}
                      </span>
                      <span className="font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {item.percent}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-sm" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                      <div
                        className="h-full rounded-sm transition-all duration-300"
                        style={{
                          width: `${item.percent}%`,
                          backgroundColor: item.percent >= 50 ? 'var(--accent)' : 'var(--secondary-data)',
                        }}
                      />
                    </div>
                    <p className="mt-1 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {item.function}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                  Outcome
                </p>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {activeRun.outcome}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                  Key lesson
                </p>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {activeRun.keyLesson}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Solo vs Team + Capstone Critique */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <h3 className="font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
              Why solo, then why team
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              From February to May, five MSSE courses were completed in 3-day solo sprints to
              absorb schedule risk while working full-time as a Geomatics Engineer. The capstone
              deliberately reversed that: recruiting two teammates (UK and US), leading standups and
              a 12-week delivery plan as Product Owner, earning 4/5 on the report and 5/5 on the
              presentation.
            </p>
          </div>

          <div className="theme-subtle rounded-lg border p-6 lg:col-span-7" style={{ borderColor: 'var(--border)' }}>
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              Capstone Faculty Critique (verbatim) · [capstone:faculty]
            </p>
            <blockquote
              className="mt-3 font-display text-lg italic leading-relaxed"
              style={{ color: 'var(--text)' }}
            >
              “It is not entirely clear why a whole application is needed for a relatively commodity
              function such as co-ordinate conversion. Additionally, training an anomaly detection
              model would be considered an ML feature, rather than an AI feature.”
            </blockquote>
            <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Both points were fair. Coordinate conversion is not generic when Ghana’s grid degrades
              from 1.3 m RMS on the coast to 61.7 m inland — and the anomaly detector really is ML.
              That critique became the design brief for the Crisis Analyzer’s grounded RAG layer.
            </p>
          </div>
        </div>

        {/* Five-stage AI progression */}
        <div className="mt-14 border-t pt-10" style={{ borderColor: 'var(--border)' }}>
          <h3 className="font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
            The AI layer: five stages in one year
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {AI_STAGES.map((item) => (
              <div
                key={item.stage}
                className="border-t pt-3"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                  {item.stage} · {item.period}
                </p>
                <h4 className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--text)' }}>
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
