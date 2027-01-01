import { useMemo, useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import timelineData from '../../data/timeline.json';
import type { TimelineCategory, TimelineEvent, TimelineQuarter } from '../../types';

const events = timelineData as TimelineEvent[];

const CATEGORIES: Array<{ id: TimelineCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'research', label: 'Research' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'build', label: 'Builds' },
  { id: 'credential', label: 'Credentials' },
  { id: 'licence', label: 'Licence' },
];

const QUARTERS: Array<{ id: TimelineQuarter; label: string }> = [
  { id: 'all', label: 'All Periods' },
  { id: 'pre-2026', label: 'Pre-2026' },
  { id: 'Q1', label: 'Q1' },
  { id: 'Q2', label: 'Q2' },
  { id: 'Q3', label: 'Q3' },
  { id: 'Q4', label: 'Q4' },
];

const CATEGORY_LABELS: Record<Exclude<TimelineCategory, 'all'>, string> = {
  research: 'Research',
  ai: 'AI & ML',
  build: 'Build',
  credential: 'Credential',
  licence: 'Licence',
};

export function TimelineSection() {
  const [category, setCategory] = useState<TimelineCategory>('all');
  const [quarter, setQuarter] = useState<TimelineQuarter>('all');
  const [expandedId, setExpandedId] = useState<string | null>('tl-dec-licence');

  const filtered = useMemo(() => {
    return events.filter((ev) => {
      const catMatch = category === 'all' || ev.category === category;
      const qMatch = quarter === 'all' || ev.quarter === quarter;
      return catMatch && qMatch;
    });
  }, [category, quarter]);

  return (
    <section
      id="timeline"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              02 · Chronological Record
            </p>
            <h2
              className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--text)' }}
            >
              From failed converters to Licence No. 520
            </h2>
          </div>

          <p className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
            Showing {filtered.length} of {events.length} milestones
          </p>
        </div>

        {/* Interactive filter controls */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-md border p-1"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="group"
            aria-label="Filter timeline by category"
          >
            {CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  aria-pressed={active}
                  className="min-h-[36px] rounded-sm px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text)' : 'var(--text-muted)',
                    boxShadow: active ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-md border p-1"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="group"
            aria-label="Filter timeline by quarter"
          >
            {QUARTERS.map((q) => {
              const active = quarter === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setQuarter(q.id)}
                  aria-pressed={active}
                  className="min-h-[36px] rounded-sm px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text)' : 'var(--text-muted)',
                    boxShadow: active ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline timeline ledger */}
        <div className="mt-8 border-t" style={{ borderColor: 'var(--border)' }}>
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                No milestones match the selected category and quarter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setQuarter('all');
                }}
                className="mt-3 min-h-[40px] rounded-md border px-4 text-xs font-medium cursor-pointer"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            filtered.map((ev) => {
              const isOpen = expandedId === ev.id;
              return (
                <article
                  key={ev.id}
                  className="border-b transition-colors"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : ev.id)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-1 gap-2 py-5 text-left md:grid-cols-12 md:items-baseline md:gap-6 cursor-pointer"
                  >
                    <div className="md:col-span-2">
                      <span
                        className="font-mono text-xs tabular-nums"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {ev.displayDate}
                      </span>
                    </div>

                    <div className="md:col-span-7">
                      <h3 className="font-display text-lg font-medium" style={{ color: 'var(--text)' }}>
                        {ev.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {ev.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                      <span className="text-xs whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                        {CATEGORY_LABELS[ev.category]} · {ev.statusLabel}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        style={{ color: 'var(--text-muted)' }}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 gap-4 pb-6 md:grid-cols-12 md:gap-6">
                      <div className="hidden md:col-span-2 md:block" />
                      <div className="md:col-span-10">
                        <p
                          className="max-w-3xl text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {ev.details}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
                          <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                            Source: [{ev.sourceId}]
                          </span>
                          {ev.link && (
                            <a
                              href={ev.link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                              style={{ color: 'var(--accent)' }}
                            >
                              {ev.link.label}
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
