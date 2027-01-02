import { ExternalLink } from 'lucide-react';
import type { ThemeId } from '../../types';
import { ThemeSwitcher } from './ThemeSwitcher';

interface FooterProps {
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}

const ARCHIVE_LINKS = [
  { label: 'Live Archive', url: 'https://tetteh-apotey-archive-2026.vercel.app' },
  { label: 'GitHub Repository', url: 'https://github.com/life2allsofts/tetteh-apotey-archive-2026' },
  { label: 'Grid Paper v1.0.1 (DOI)', url: 'https://doi.org/10.5281/zenodo.25836411' },
  { label: 'ITA-Cadastral-Studio', url: 'https://ita-cadastral-studio.vercel.app' },
  { label: 'Gh-CORS-Checker', url: 'https://tetteh-apotey-gh-cors-checker.vercel.app' },
  { label: 'Crisis Geospatial Analyzer', url: 'https://tetteh-apotey-crisis-geospatial-analyzer.hf.space/' },
  { label: 'Hugging Face (11 Spaces)', url: 'https://huggingface.co/Tetteh-Apotey' },
  { label: 'Portfolio', url: 'https://tetteh-apotey.vercel.app' },
  { label: 'ORCID 0009-0008-6360-5847', url: 'https://orcid.org/0009-0008-6360-5847' },
];

export function Footer({ theme, onThemeChange }: FooterProps) {
  return (
    <footer
      className="py-14 sm:py-16"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text-secondary)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <p className="font-display text-xl font-medium" style={{ color: 'var(--text)' }}>
              Isaac Tetteh-Apotey
            </p>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Licensed Land Surveyor (Republic of Ghana, Licence No. 520) · MSc Software Engineering
              (Quantic, 2026) · Member, Ghana Institution of Surveyors (GhIS).
            </p>
            <div className="mt-5">
              <p className="mb-2 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Appearance
              </p>
              <ThemeSwitcher theme={theme} onChange={onThemeChange} compact />
            </div>
          </div>

          {/* References */}
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold" style={{ color: 'var(--text)' }}>
              Verified links &amp; primary sources
            </p>
            <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {ARCHIVE_LINKS.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1 text-xs hover:underline underline-offset-4"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span className="truncate">{link.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" style={{ color: 'var(--accent)' }} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimers */}
        <div
          className="mt-12 grid gap-5 border-t pt-8 text-xs leading-relaxed md:grid-cols-2"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <div className="space-y-2">
            <p>
              <strong style={{ color: 'var(--text-secondary)' }}>
                Geodetic &amp; Statutory Disclaimer:
              </strong>{' '}
              Software prototypes, coordinate engines, and terrain models documented in this archive
              are engineering and research artifacts. Official cadastral plans and boundary
              determinations in Ghana must comply with the Survey Act 1962 (Act 127), Lands
              Commission Act 2008 (Act 767), and Survey and Mapping Division (SMD) verification
              standards.
            </p>
            <p>
              <strong style={{ color: 'var(--text-secondary)' }}>
                Simulation &amp; Benchmark Caveats:
              </strong>{' '}
              Climate scenarios in the Ghana Crisis Geospatial Analyzer are stress-test multipliers
              for planning, not forecasts. TerrainForge validation (MAE 0.542 m, N=34 across 7
              regions) includes small local subsets (Aburi N=2, Mim N=2, Bibiani N=1) and one Dodowa
              escarpment outlier (6.184 m), and is distinct from the Analyzer’s pre-validation DEM.
              EuroSAT classification uses a public dataset and does not represent Ghana-specific
              land-use accuracy.
            </p>
          </div>
          <div className="space-y-2">
            <p>
              <strong style={{ color: 'var(--text-secondary)' }}>
                NDA &amp; Coursework Scope:
              </strong>{' '}
              Implementation details for Populos Data (<span className="font-mono">populos-supabase-sandbox</span>)
              are omitted under NDA. Acme Policy Assistant documents are synthetic coursework
              artifacts.
            </p>
            <p>
              <strong style={{ color: 'var(--text-secondary)' }}>
                AI Assistant &amp; Archival Note:
              </strong>{' '}
              The interactive assistant uses server-side Gemini grounded retrieval over this 2026
              corpus only; always verify citations against primary DOIs and repositories. Software
              Heritage reference:{' '}
              <span className="font-mono break-all">
                swh:1:dir:1f1b17ef9179c79709508679a72de23550d4f6e7
              </span>
              .
            </p>
          </div>
        </div>

        {/* Bottom line */}
        <div
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <p>© 2026 Isaac Tetteh-Apotey · MIT License</p>
          <p>DEV New Year Challenge (#newyearchallenge) · Build Your 2026 Archive</p>
        </div>
      </div>
    </footer>
  );
}
