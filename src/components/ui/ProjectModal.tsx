import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem, VerificationTier } from '../../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const TIER_LABEL: Record<VerificationTier, string> = {
  implemented: 'Implemented',
  demonstrated: 'Demonstrated',
  'experimentally-validated': 'Experimentally validated',
  'under-development': 'Under development',
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="theme-surface max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border p-6 sm:p-8"
        style={{ borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
          <div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {project.category} · {project.period} · {TIER_LABEL[project.tier]}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-medium"
              style={{ color: 'var(--text)' }}
            >
              {project.name}
            </h2>
            {project.formerName && (
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                Formerly {project.formerName}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border cursor-pointer transition-colors"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          <p>{project.details}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
              <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                Key metrics
              </p>
              <ul className="mt-2 space-y-1 font-mono text-xs tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                {project.metrics.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-md border p-4" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}>
              <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
                Stack
              </p>
              <p className="mt-2 font-mono text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {project.techStack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="border-t pt-4" style={{ borderColor: 'var(--border)' }}>
            <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
              Honest assessment &amp; lessons
            </p>
            <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {project.lessons}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            Corpus ref: [{project.sourceId}]
          </span>

          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
              >
                Open Live Demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-md border px-4 py-2 text-xs font-medium cursor-pointer"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text)' }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
