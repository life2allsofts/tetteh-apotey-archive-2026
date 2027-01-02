import { useCallback, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { AssistantDrawer } from './components/assistant/AssistantDrawer';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ThemeSwitcher } from './components/layout/ThemeSwitcher';
import { MethodSection } from './components/sections/MethodSection';
import { NumbersSection } from './components/sections/NumbersSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ReflectionSection } from './components/sections/ReflectionSection';
import { ResearchSection } from './components/sections/ResearchSection';
import { TimelineSection } from './components/sections/TimelineSection';
import { ProjectModal } from './components/ui/ProjectModal';
import { HeroPlates } from './components/visuals/HeroPlates';
import { useTheme } from './hooks/useTheme';
import type { ProjectItem } from './types';

const HERO_KPI_STRIP = [
  { label: 'GitHub repos', value: '47' },
  { label: 'AI Studio apps', value: '23' },
  { label: 'HF Spaces', value: '11' },
  { label: 'Surveyor Licence', value: 'No. 520' },
  { label: 'AI Studio tokens', value: '13M' },
];

export default function App() {
  const { theme, setTheme } = useTheme();
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const handleNavigateToSection = useCallback((sectionAnchor: string) => {
    const el = document.getElementById(sectionAnchor);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('citation-highlight');
    void el.offsetWidth;
    el.classList.add('citation-highlight');
    window.setTimeout(() => el.classList.remove('citation-highlight'), 2400);
  }, []);

  return (
    <div id="top" className="min-h-screen transition-colors" style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
      <Navbar onOpenAssistant={() => setAssistantOpen(true)} />

      <main>
        {/* Split-screen archival hero */}
        <section className="border-b py-12 sm:py-16 lg:py-20" style={{ borderColor: 'var(--border)' }}>
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  2026 Year in Review · Compiled January 2027 · Accra, Ghana · Licensed Land Surveyor No. 520
                </p>

                <h1
                  className="mt-4 font-display font-medium tracking-tight leading-[1.08]"
                  style={{
                    color: 'var(--text)',
                    fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)',
                  }}
                >
                  From Geomatics Engineer to AI Builder
                </h1>

                <p
                  className="mt-5 max-w-xl text-[15.5px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  A personal, verifiable archive of the year I built 23 Google AI Studio apps,
                  shipped 11 Hugging Face Spaces, clarified Ghana’s national grid discrepancy,
                  earned an MSc in Software Engineering, and became a Licensed Land Surveyor — while
                  keeping zero field adoption squarely in view for 2027.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setAssistantOpen(true)}
                    className="min-h-[44px] rounded-md px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    Ask the Archive
                  </button>

                  <a
                    href="#timeline"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
                    style={{ color: 'var(--text)' }}
                  >
                    Explore Timeline
                    <ArrowDownRight className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroPlates />
              </div>
            </div>
          </div>
        </section>

        {/* Full-width operational utility ribbon: Metrics + Theme Selector */}
        <section
          className="border-b py-4"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-elevated)' }}
          aria-label="Archive summary and theme controls"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              {HERO_KPI_STRIP.map((kpi) => (
                <div key={kpi.label} className="flex items-baseline gap-2">
                  <span
                    className="font-mono text-sm font-semibold tabular-nums"
                    style={{ color: 'var(--text)' }}
                  >
                    {kpi.value}
                  </span>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {kpi.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 overflow-x-auto">
              <ThemeSwitcher theme={theme} onChange={setTheme} compact />
            </div>
          </div>
        </section>

        <NumbersSection />
        <TimelineSection />
        <ResearchSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <MethodSection />
        <ReflectionSection />
      </main>

      <Footer theme={theme} onThemeChange={setTheme} />

      <AssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        onNavigateToSection={handleNavigateToSection}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
