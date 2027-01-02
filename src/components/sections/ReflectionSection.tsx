const MILESTONES = [
  {
    title: 'Licensed Land Surveyor — Republic of Ghana',
    meta: 'Licence No. 520 · Issued Dec 16, 2026',
    detail:
      'Lands Commission (Survey and Mapping Division), under the Survey Act 1962 (Act 127) and Lands Commission Act 2008 (Act 767). Path: shortlisted 21 Aug → refresher course (24 Aug–4 Sep, CSIR-STEPRI) → written/practical exam (7–11 Sep) → oral interview (28 Sep–2 Oct) → licence issued 16 Dec.',
  },
  {
    title: 'MSc Software Engineering',
    meta: 'Quantic School of Business & Technology · Aug 13, 2026',
    detail: 'Parchment-verified degree. Capstone graded 4/5 on the written report and 5/5 on the presentation.',
  },
  {
    title: 'Populos Data — Software Development Intern',
    meta: 'populos-supabase-sandbox · Private (NDA)',
    detail:
      'Database layer (91% PLpgSQL): numbered sbx_NNN prototypes with promotion paths, named first reviewers, verification workflows, and IDEAS.md / STATE.md for process legibility. Details omitted under NDA.',
  },
  {
    title: 'Google AI Professional Certificate & GhIS',
    meta: 'Coursera (7 courses, May 16, 2026) · Member, GhIS',
    detail: 'Combined formal grounding in applied AI with active professional membership in the Ghana Institution of Surveyors.',
  },
];

const LESSONS_WRONG = [
  {
    title: 'The five converters that didn’t work',
    detail: 'Pre-MSSE builds with no Git, no tests, and no way to trace changes — rebuilding instead of debugging.',
  },
  {
    title: 'The units, not the parameters',
    detail: '900,000 Ghana ft ≈ 274,320 m was a conversion artifact, not a broken EPSG:2136 parameter set. Corrected in v1.0.1.',
  },
  {
    title: 'July N=9 became August N=34 — still with edges',
    detail: 'August answered July’s untested relief/canopy gap across 7 regions, yet Aburi (N=2), Mim (N=2), and Bibiani (N=1) are small, SRTM edged Bibiani/Mim, and Dodowa SGGA6/90/69 hit 6.184 m. Three draft audit checks (weighted MAE 0.686 vs 0.542 m, 6.184 vs 1.955 m max residual, and Algorithm 1 pseudocode) are queued before 2027 submission.',
  },
  {
    title: 'EuroSAT is a public benchmark',
    detail: 'The ResNet-18 proves a classical CNN pipeline, not Ghana-specific satellite classification accuracy.',
  },
  {
    title: '“ML, not AI”',
    detail: 'Faculty was right about the capstone anomaly detector. Answered with grounded RAG in the Crisis Analyzer.',
  },
  {
    title: 'Acme is coursework',
    detail: '15 synthetic policy documents proved the 4-chat method, not commercial product readiness.',
  },
  {
    title: 'The Analyzer’s DEM is pre-validation',
    detail: 'The 0.542 m nationwide MAE belongs strictly to the TerrainForge constrained model, not the Analyzer’s elevation.ts.',
  },
  {
    title: 'Health RAG numbers need context',
    detail: '2 ms is in-memory retrieval latency, and 80%+ accuracy comes from a small evaluation set.',
  },
  {
    title: '232 deployments is process texture',
    detail: 'Raw Vercel counts (and 105 Cadastral Studio deploys) are texture, not user outcomes.',
  },
];

const GOALS_2027 = [
  {
    group: 'Ship & Publish',
    items: [
      'Publish the TerrainForge paper (drafted July, expanded nationwide August 2026).',
      'Execute the DSR evaluation for ITA-Cadastral-Studio.',
      'ITA-Cadastral-Studio v1.0 in a licensed surveyor’s office that is not mine.',
      'Release ITA-Gh-Surveyor GPS on the Play Store.',
    ],
  },
  {
    group: 'Validate',
    items: [
      'Extend TerrainForge beyond N=34 toward N > 100 along the Aburi/Akwapim escarpment and savannah zones.',
      'Address the Dodowa boundary outlier with adaptive kriging semivariograms and airborne LiDAR checks.',
      'One licensed surveyor using the software in the field.',
    ],
  },
  {
    group: 'Learn',
    items: [
      'Implement formal geodetic computation from first principles.',
      'Build real production RAG evaluation against reference baselines.',
      'Learn one systems language: Rust or Go.',
    ],
  },
  {
    group: 'Career & Habits',
    items: [
      'First conference talk — to surveyors, not only developers.',
      'One open-source contribution to a geospatial library I use.',
      'Write more, ship less — plus one “boring” monitoring pipeline running 12 months.',
    ],
  },
];

export function ReflectionSection() {
  return (
    <section
      id="reflection"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Professional Milestones */}
        <div>
          <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            06 · Credentials, Candor &amp; Next Year
          </p>
          <h2
            className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl"
            style={{ color: 'var(--text)' }}
          >
            Beyond the code
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MILESTONES.map((m) => (
              <div
                key={m.title}
                className="theme-surface rounded-lg border p-6"
                style={{ borderColor: 'var(--border)' }}
              >
                <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                  {m.meta}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-medium" style={{ color: 'var(--text)' }}>
                  {m.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* What I Got Wrong */}
        <div className="mt-16 border-t pt-12" style={{ borderColor: 'var(--border)' }}>
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
              What I got wrong
            </h3>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Keeping the corrections beside the achievements makes the record trustworthy.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {LESSONS_WRONG.map((item) => (
              <div key={item.title} className="border-t pt-3.5" style={{ borderColor: 'var(--border)' }}>
                <h4 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2027 Outlook */}
        <div className="mt-16 border-t pt-12" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
                Looking ahead: 2027
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                2026 proved I could build. 2027 is about turning zero licensed surveyors using my
                software in the field into one.
              </p>
            </div>
            <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              Separate DEV Prompt 2 reflection · [goals:2027]
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GOALS_2027.map((group) => (
              <div
                key={group.group}
                className="theme-subtle rounded-lg border p-5"
                style={{ borderColor: 'var(--border)' }}
              >
                <h4 className="font-display text-lg font-medium" style={{ color: 'var(--text)' }}>
                  {group.group}
                </h4>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {group.items.map((goal) => (
                    <li key={goal} className="flex gap-2">
                      <span style={{ color: 'var(--accent)' }} aria-hidden="true">
                        —
                      </span>
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
