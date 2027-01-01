import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import projectsData from '../../data/projects.json';
import spacesData from '../../data/spaces.json';
import type { ProjectItem, SpaceItem, VerificationTier } from '../../types';

const projects = projectsData as ProjectItem[];
const spaces = spacesData as SpaceItem[];

type ProjectCategoryFilter = 'All' | ProjectItem['category'];

const CATEGORY_FILTERS: ProjectCategoryFilter[] = [
  'All',
  'Geospatial',
  'RAG & AI',
  'Classical ML',
  'Coursework',
  'Mobile & Data',
];

const TIER_LABEL: Record<VerificationTier, string> = {
  implemented: 'Implemented',
  demonstrated: 'Demonstrated',
  'experimentally-validated': 'Experimentally validated',
  'under-development': 'Under development',
};

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategoryFilter>('All');

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              04 · Selected Works &amp; Live Deployments
            </p>
            <h2
              className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl"
              style={{ color: 'var(--text)' }}
            >
              Projects born from field questions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Click any project card to inspect its architecture, unit tests, limitations, and live
              links.
            </p>
          </div>

          <p className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {visibleProjects.length} featured · 47 repos · 23 AI Studio apps
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-md border p-1"
            style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
            role="group"
            aria-label="Filter projects by domain"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={active}
                  className="min-h-[36px] rounded-sm px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text)' : 'var(--text-muted)',
                    boxShadow: active ? 'var(--shadow-card)' : 'none',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 2-3 column project grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="theme-surface group flex h-full flex-col justify-between rounded-lg border p-5 text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {project.category} · {project.period}
                </p>
                <div className="mt-2 flex items-start justify-between gap-2">
                  <h3 className="font-display text-xl font-medium leading-snug" style={{ color: 'var(--text)' }}>
                    {project.name}
                  </h3>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: 'var(--accent)' }}
                  />
                </div>
                {project.formerName && (
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    Formerly {project.formerName}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {project.summary}
                </p>
              </div>

              <div className="mt-5 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                <p className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                  {project.metrics.slice(0, 2).join(' · ')}
                </p>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                  Status: {TIER_LABEL[project.tier]}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Complete 11 Hugging Face Spaces ledger */}
        <div className="mt-16 border-t pt-12" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
                All 11 Hugging Face Spaces (2026)
              </h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                Spanning classical ML, EuroSAT computer vision, coursework RAG, utilities, and
                production Gemini systems.
              </p>
            </div>
            <a
              href="https://huggingface.co/Tetteh-Apotey"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
              style={{ color: 'var(--accent)' }}
            >
              huggingface.co/Tetteh-Apotey
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b text-xs" style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}>
                  <th className="py-3 pr-4 font-medium">#</th>
                  <th className="py-3 pr-4 font-medium">Date</th>
                  <th className="py-3 pr-4 font-medium">Space</th>
                  <th className="py-3 pr-4 font-medium">Track</th>
                  <th className="py-3 font-medium">Notes</th>
                </tr>
              </thead>
              <tbody>
                {spaces.map((space) => (
                  <tr key={space.index} className="border-b" style={{ borderColor: 'var(--border)' }}>
                    <td className="py-3 pr-4 font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {String(space.index).padStart(2, '0')}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs tabular-nums whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                      {space.date}
                    </td>
                    <td className="py-3 pr-4 font-medium whitespace-nowrap">
                      <a
                        href={space.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                        style={{ color: 'var(--text)' }}
                      >
                        {space.name}
                        <ExternalLink className="h-3 w-3 shrink-0" style={{ color: 'var(--accent)' }} />
                      </a>
                    </td>
                    <td className="py-3 pr-4 text-xs whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
                      {space.tag}
                    </td>
                    <td className="py-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                      {space.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
