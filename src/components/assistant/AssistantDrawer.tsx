import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Loader2, Maximize2, Minimize2, RotateCcw, Send, X } from 'lucide-react';
import corpusData from '../../data/corpus.json';
import { useRagAssistant } from '../../hooks/useRagAssistant';
import type { CorpusChunk } from '../../types';

const corpusIndex = new Map<string, CorpusChunk>(
  (corpusData as CorpusChunk[]).map((c) => [c.id, c])
);

const DEFAULT_DRAWER_WIDTH = 520;
const MIN_DRAWER_WIDTH = 380;
const EXPAND_THRESHOLD_PX = 640;

const STRUCTURED_LABEL_NAMES = 'Direct answer|Evidence|Exceptions|Interpretation|Caveat';
const STRUCTURED_LABEL_RE = new RegExp(
  `(?:(?:^|\\n)[ \\t]*(?:[-•*]\\s+)?|(?<=[.!?\\]])[ \\t]+(?:[-•*]\\s+)?)(?:\\*\\*)?(${STRUCTURED_LABEL_NAMES})(?:\\*\\*)?:(?:\\*\\*)?[ \\t]*`,
  'gi'
);

interface StructuredSection {
  label?: string;
  body: string;
}

function normalizeStructuredInput(text: string): string {
  // Collapse standalone bullet lines (e.g. "-\n\nDirect answer:") and strip blank-line noise before labels
  return text
    .replace(/\r\n/g, '\n')
    .replace(
      new RegExp(`^[ \\t]*[-•*][ \\t]*\\n+(?=(?:[-•*][ \\t]+)?(?:\\*\\*)?(?:${STRUCTURED_LABEL_NAMES})(?:\\*\\*)?:)`, 'gim'),
      ''
    )
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function parseStructuredAnswer(rawText: string): StructuredSection[] {
  const text = normalizeStructuredInput(rawText);
  const matches = Array.from(text.matchAll(STRUCTURED_LABEL_RE));
  if (matches.length === 0) {
    return [{ body: text }];
  }

  const sections: StructuredSection[] = [];
  const firstMatch = matches[0];
  if (firstMatch.index && firstMatch.index > 0) {
    const intro = text
      .slice(0, firstMatch.index)
      .replace(/\s*[-•*]\s*$/, '')
      .trim();
    if (intro) {
      sections.push({ body: intro });
    }
  }

  for (let i = 0; i < matches.length; i++) {
    const current = matches[i];
    const startIndex = (current.index ?? 0) + current[0].length;
    const endIndex = i + 1 < matches.length ? matches[i + 1].index ?? text.length : text.length;
    const body = text
      .slice(startIndex, endIndex)
      .replace(/\s*[-•*]\s*$/, '')
      .trim();
    if (body) {
      sections.push({ label: current[1], body });
    }
  }

  return sections.length > 0 ? sections : [{ body: text }];
}

function getMaxDrawerWidth(): number {
  if (typeof window === 'undefined') return 960;
  return Math.max(DEFAULT_DRAWER_WIDTH, window.innerWidth - 32);
}

function getExpandedDrawerWidth(): number {
  if (typeof window === 'undefined') return 780;
  const target = Math.min(820, Math.max(680, Math.floor(window.innerWidth * 0.56)));
  return Math.min(getMaxDrawerWidth(), target);
}

function clampDrawerWidth(width: number): number {
  return Math.round(Math.max(MIN_DRAWER_WIDTH, Math.min(getMaxDrawerWidth(), width)));
}

const SUGGESTED_QUESTIONS = [
  'How did TerrainForge outperform SRTM?',
  'How did SRTM outperform TerrainForge?',
  'What was the false easting discrepancy in Ghana Grid?',
  'How did parallel multi-chat work on the Malware Classifier?',
  'What are Isaac’s goals for 2027?',
  'Which 11 Spaces were deployed to Hugging Face?',
];

interface AssistantDrawerProps {
  open: boolean;
  onClose: () => void;
  onNavigateToSection: (sectionAnchor: string) => void;
}

export function AssistantDrawer({ open, onClose, onNavigateToSection }: AssistantDrawerProps) {
  const { messages, isLoading, ask, clear } = useRagAssistant();
  const [input, setInput] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [drawerWidth, setDrawerWidth] = useState(DEFAULT_DRAWER_WIDTH);
  const [isResizing, setIsResizing] = useState(false);

  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dragStateRef = useRef<{ startX: number; startWidth: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const syncViewport = () => {
      setIsDesktop(mq.matches);
      if (mq.matches) {
        setDrawerWidth((prev) => clampDrawerWidth(prev));
      }
    };
    syncViewport();
    mq.addEventListener('change', syncViewport);
    window.addEventListener('resize', syncViewport);
    return () => {
      mq.removeEventListener('change', syncViewport);
      window.removeEventListener('resize', syncViewport);
    };
  }, []);

  useEffect(() => {
    if (!isResizing) return;
    const prevCursor = document.body.style.cursor;
    const prevUserSelect = document.body.style.userSelect;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    return () => {
      document.body.style.cursor = prevCursor;
      document.body.style.userSelect = prevUserSelect;
    };
  }, [isResizing]);

  useEffect(() => {
    if (!isLoading) {
      setElapsedSeconds(0);
      return;
    }
    const startedAt = Date.now();
    setElapsedSeconds(0);
    const interval = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 100);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const toggleExpandWidth = useCallback(() => {
    setDrawerWidth((prev) =>
      prev >= EXPAND_THRESHOLD_PX ? DEFAULT_DRAWER_WIDTH : getExpandedDrawerWidth()
    );
  }, []);

  const handleResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = { startX: e.clientX, startWidth: drawerWidth };
    setIsResizing(true);
  };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    const deltaX = dragStateRef.current.startX - e.clientX;
    setDrawerWidth(clampDrawerWidth(dragStateRef.current.startWidth + deltaX));
  };

  const handleResizePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragStateRef.current = null;
    setIsResizing(false);
  };

  const handleResizeKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 64 : 32;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setDrawerWidth((prev) => clampDrawerWidth(prev + step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setDrawerWidth((prev) => clampDrawerWidth(prev - step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setDrawerWidth(getMaxDrawerWidth());
    } else if (e.key === 'End') {
      e.preventDefault();
      setDrawerWidth(DEFAULT_DRAWER_WIDTH);
    }
  };

  if (!open) return null;

  const isExpanded = drawerWidth >= EXPAND_THRESHOLD_PX;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    await ask(trimmed);
  };

  const handleCitationClick = (sourceId: string) => {
    const chunk = corpusIndex.get(sourceId);
    const anchor = chunk?.sectionAnchor ?? 'overview';
    onNavigateToSection(anchor);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile-only backdrop scrim so desktop keeps the archive crisp and interactive */}
      <div
        className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs md:hidden"
        aria-hidden="true"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-labelledby="assistant-drawer-title"
        className={`fixed top-0 right-0 z-50 flex h-full w-full flex-col border-l shadow-2xl ${
          isResizing ? '' : 'transition-[width] duration-150 ease-out'
        }`}
        style={{
          width: isDesktop ? `${drawerWidth}px` : undefined,
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-strong)',
        }}
      >
        {/* Desktop left-edge resize handle */}
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Resize assistant panel"
          aria-valuemin={MIN_DRAWER_WIDTH}
          aria-valuemax={getMaxDrawerWidth()}
          aria-valuenow={drawerWidth}
          title="Drag to resize · Double-click to expand or restore"
          onPointerDown={handleResizePointerDown}
          onPointerMove={handleResizePointerMove}
          onPointerUp={handleResizePointerUp}
          onPointerCancel={handleResizePointerUp}
          onDoubleClick={toggleExpandWidth}
          onKeyDown={handleResizeKeyDown}
          className="group absolute top-0 -left-1.5 z-10 hidden h-full w-3 cursor-col-resize items-center justify-center touch-none select-none md:flex focus-visible:outline-none"
        >
          <span
            className={`h-full w-[2px] transition-opacity ${
              isResizing ? 'opacity-100' : 'opacity-0 group-hover:opacity-80 group-focus-visible:opacity-100'
            }`}
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span
            className={`absolute h-10 w-1 rounded-full transition-opacity ${
              isResizing ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
            }`}
            style={{ backgroundColor: 'var(--border-strong)' }}
          />
        </div>

        {/* Header */}
        <div
          className="flex items-start justify-between gap-4 border-b px-5 py-4"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0">
            <h2
              id="assistant-drawer-title"
              className="font-display text-xl font-medium"
              style={{ color: 'var(--text)' }}
            >
              Ask the 2026 Archive
            </h2>
            <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              Grounded retrieval with citations across papers, tooling logs, and milestones.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={clear}
                className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-md border cursor-pointer transition-colors"
                style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleExpandWidth}
              className="hidden min-h-[38px] min-w-[38px] items-center justify-center rounded-md border cursor-pointer transition-colors md:inline-flex"
              style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
              aria-label={isExpanded ? 'Restore default panel width' : 'Expand panel width'}
              title={isExpanded ? 'Restore default width' : 'Expand width'}
            >
              {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-md border cursor-pointer transition-colors"
              style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
              aria-label="Close assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Message stream */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {messages.length === 0 ? (
            <div className="space-y-5">
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                This assistant answers strictly from the pre-chunked 2026 archive corpus using
                server-side Gemini grounded retrieval, returning inline source references that jump
                directly to the corresponding section.
              </p>

              <div className="space-y-2">
                <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  Try a question
                </p>
                <div className="flex flex-col gap-2">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => ask(q)}
                      disabled={isLoading}
                      className="flex min-h-[42px] items-center justify-between gap-2 rounded-md border px-3.5 py-2 text-left text-xs font-medium transition-colors cursor-pointer"
                      style={{
                        borderColor: 'var(--border)',
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text)',
                      }}
                    >
                      <span>{q}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <span className="mb-1 font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {msg.role === 'user' ? 'You' : 'Archive Assistant'} · {msg.timestamp}
                  {msg.cached ? ' · Cached' : ''}
                  {msg.degraded ? ' · Source fallback' : ''}
                  {typeof msg.elapsedMs === 'number'
                    ? ` · ${(msg.elapsedMs / 1000).toFixed(1)}s`
                    : ''}
                  {msg.confidence ? ` · Confidence: ${msg.confidence}` : ''}
                </span>

                {msg.error ? (
                  <div
                    className="w-full rounded-md border p-3.5 text-xs leading-relaxed"
                    style={{
                      borderColor: 'var(--border-strong)',
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--warn-text)',
                    }}
                  >
                    <p>{msg.error}</p>
                    <button
                      type="button"
                      onClick={() => {
                        const lastUser = [...messages].reverse().find((m) => m.role === 'user');
                        if (lastUser) ask(lastUser.text);
                      }}
                      className="mt-2.5 min-h-[34px] rounded-sm border px-3 text-xs font-medium cursor-pointer"
                      style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
                    >
                      Retry question
                    </button>
                  </div>
                ) : (
                  <div
                    className={`rounded-md border px-4 py-3 text-[13.5px] leading-relaxed ${
                      msg.role === 'user' ? 'max-w-[88%] text-right' : 'w-full text-left'
                    }`}
                    style={{
                      backgroundColor:
                        msg.role === 'user' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      borderColor: 'var(--border)',
                      color: 'var(--text)',
                    }}
                  >
                    {msg.role === 'assistant' ? (
                      <div className="space-y-3">
                        {parseStructuredAnswer(msg.text).map((section, idx) =>
                          section.label ? (
                            <div key={idx} className="space-y-1">
                              <p
                                className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {section.label}
                              </p>
                              <p className="whitespace-pre-wrap">{section.body}</p>
                            </div>
                          ) : (
                            <p key={idx} className="whitespace-pre-wrap">
                              {section.body}
                            </p>
                          )
                        )}
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    )}

                    {msg.citations && msg.citations.length > 0 && (
                      <div
                        className="mt-3 flex flex-wrap items-center gap-2 border-t pt-2.5"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          Sources:
                        </span>
                        {msg.citations.map((cid) => (
                          <button
                            key={cid}
                            type="button"
                            onClick={() => handleCitationClick(cid)}
                            className="inline-flex min-h-[28px] items-center gap-1 rounded-sm border px-2 font-mono text-[11px] transition-opacity hover:opacity-80 cursor-pointer"
                            style={{
                              borderColor: 'var(--border-strong)',
                              backgroundColor: 'var(--bg-elevated)',
                              color: 'var(--accent)',
                            }}
                            title={`Jump to section for ${cid}`}
                          >
                            {cid}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}

          {isLoading && (
            <div className="space-y-1 text-xs" style={{ color: 'var(--text-muted)' }}>
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" style={{ color: 'var(--accent)' }} />
                <span className="font-mono tabular-nums">
                  Working on it...... {elapsedSeconds > 0 ? `${elapsedSeconds}s` : ''}
                </span>
              </div>
              {elapsedSeconds >= 6 && (
                <p className="pl-6 text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Still waiting for Gemini — will show matching archive passages automatically at 10s.
                </p>
              )}
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input form */}
        <form
          onSubmit={handleSubmit}
          className="border-t px-5 py-4"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
        >
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about papers, metrics, or milestones…"
              maxLength={500}
              disabled={isLoading}
              className="min-h-[42px] flex-1 rounded-md border px-3.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text)',
              }}
              aria-label="Ask the 2026 archive a question"
            />
            <button
              type="submit"
              disabled={isLoading || input.trim().length < 3}
              className="inline-flex min-h-[42px] min-w-[44px] items-center justify-center rounded-md px-3.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
              aria-label="Send question"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
            Answers are restricted to the 2026 archive corpus and do not constitute legal or
            statutory survey advice.
          </p>
        </form>
      </aside>
    </>
  );
}
