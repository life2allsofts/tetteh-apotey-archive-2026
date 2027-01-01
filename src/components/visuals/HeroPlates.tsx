import { useState } from 'react';

type PlateMode = 'terrainforge' | 'grid';

/**
 * Interactive archival monograph plate rendered with crisp inline SVG charts
 * drawn strictly from verified 2026 research figures.
 * Drop PNG screenshots into public/screenshots/ later to complement these plates.
 */
export function HeroPlates() {
  const [plate, setPlate] = useState<PlateMode>('terrainforge');

  return (
    <div
      className="theme-surface flex h-full flex-col justify-between rounded-lg border p-5 sm:p-6"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {plate === 'terrainforge' ? 'Plate 01 · Accra Cantonment Pilot (N=9)' : 'Plate 02 · EPSG:2136 Regional Error'}
          </p>
          <h2 className="mt-0.5 font-display text-lg font-medium" style={{ color: 'var(--text)' }}>
            {plate === 'terrainforge' ? 'TerrainForge DEM vs SRTM' : 'Ghana Grid RMS Coast to Inland'}
          </h2>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-md border p-0.5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
          role="tablist"
          aria-label="Research plate view"
        >
          <button
            type="button"
            role="tab"
            aria-selected={plate === 'terrainforge'}
            onClick={() => setPlate('terrainforge')}
            className="min-h-[34px] rounded-sm px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            style={{
              backgroundColor: plate === 'terrainforge' ? 'var(--bg-elevated)' : 'transparent',
              color: plate === 'terrainforge' ? 'var(--text)' : 'var(--text-muted)',
            }}
          >
            DEM Validation
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={plate === 'grid'}
            onClick={() => setPlate('grid')}
            className="min-h-[34px] rounded-sm px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            style={{
              backgroundColor: plate === 'grid' ? 'var(--bg-elevated)' : 'transparent',
              color: plate === 'grid' ? 'var(--text)' : 'var(--text-muted)',
            }}
          >
            Grid RMS
          </button>
        </div>
      </div>

      {/* SVG Data Plate */}
      <div className="my-5 flex flex-1 items-center justify-center">
        {plate === 'terrainforge' ? (
          <svg
            viewBox="0 0 460 230"
            className="h-auto w-full"
            role="img"
            aria-label="Comparison chart showing TerrainForge MAE 0.217 m, RMSE 0.270 m, mean bias +0.038 m, max residual 0.432 m versus SRTM MAE 2.620 m, RMSE 2.630 m, mean bias +2.620 m, max residual 2.960 m"
          >
            {/* Horizontal grid lines */}
            {[0, 1, 2, 3].map((val) => {
              const y = 188 - (val / 3.2) * 148;
              return (
                <g key={val}>
                  <line
                    x1="56"
                    y1={y}
                    x2="440"
                    y2={y}
                    stroke="var(--chart-grid)"
                    strokeWidth="1"
                  />
                  <text
                    x="48"
                    y={y + 4}
                    textAnchor="end"
                    fill="var(--text-muted)"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    {val.toFixed(0)}m
                  </text>
                </g>
              );
            })}

            {/* Metric pairs: max scale 3.2 m */}
            {[
              { label: 'MAE', tf: 0.217, srtm: 2.62, x: 90 },
              { label: 'RMSE', tf: 0.27, srtm: 2.63, x: 185 },
              { label: 'Mean bias', tf: 0.038, srtm: 2.62, x: 280 },
              { label: 'Max resid.', tf: 0.432, srtm: 2.96, x: 375 },
            ].map((item) => {
              const hTf = Math.max(4, (item.tf / 3.2) * 148);
              const hSrtm = Math.max(4, (item.srtm / 3.2) * 148);
              const yTf = 188 - hTf;
              const ySrtm = 188 - hSrtm;
              return (
                <g key={item.label}>
                  <rect
                    x={item.x - 20}
                    y={yTf}
                    width="22"
                    height={hTf}
                    rx="2"
                    fill="var(--accent)"
                  />
                  <text
                    x={item.x - 9}
                    y={yTf - 6}
                    textAnchor="middle"
                    fill="var(--text)"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    {item.tf.toFixed(3)}
                  </text>

                  <rect
                    x={item.x + 6}
                    y={ySrtm}
                    width="22"
                    height={hSrtm}
                    rx="2"
                    fill="var(--secondary-data)"
                    fillOpacity="0.82"
                  />
                  <text
                    x={item.x + 17}
                    y={ySrtm - 6}
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="10"
                    fontFamily="var(--font-mono)"
                  >
                    {item.srtm.toFixed(2)}
                  </text>

                  <text
                    x={item.x + 4}
                    y="210"
                    textAnchor="middle"
                    fill="var(--text-secondary)"
                    fontSize="11"
                    fontFamily="var(--font-sans)"
                  >
                    {item.label}
                  </text>
                </g>
              );
            })}

            {/* Legend */}
            <g transform="translate(56, 12)">
              <rect width="10" height="10" rx="2" fill="var(--accent)" />
              <text x="16" y="9" fill="var(--text)" fontSize="11" fontFamily="var(--font-sans)">
                TerrainForge (IDW constrained)
              </text>
              <rect x="200" width="10" height="10" rx="2" fill="var(--secondary-data)" fillOpacity="0.82" />
              <text x="216" y="9" fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-sans)">
                SRTM (Google Earth)
              </text>
            </g>
          </svg>
        ) : (
          <svg
            viewBox="0 0 460 230"
            className="h-auto w-full"
            role="img"
            aria-label="Horizontal bar chart showing Ghana Grid RMS error: Western Region 1.3 m, Greater Accra published 6.9 m, Greater Accra optimized 2.1 m, Upper East published 61.7 m"
          >
            {[
              { label: 'Western Region (published)', value: 1.3, max: 65, color: 'var(--accent)', y: 42 },
              { label: 'Greater Accra (optimized)', value: 2.1, max: 65, color: 'var(--accent)', y: 88 },
              { label: 'Greater Accra (published)', value: 6.9, max: 65, color: 'var(--secondary-data)', y: 134 },
              { label: 'Upper East (published)', value: 61.7, max: 65, color: 'var(--secondary-data)', y: 180 },
            ].map((row) => {
              const width = Math.max(8, (row.value / row.max) * 235);
              return (
                <g key={row.label}>
                  <text
                    x="12"
                    y={row.y - 6}
                    fill="var(--text-secondary)"
                    fontSize="11.5"
                    fontFamily="var(--font-sans)"
                  >
                    {row.label}
                  </text>
                  <rect
                    x="12"
                    y={row.y + 2}
                    width="340"
                    height="14"
                    rx="2"
                    fill="var(--bg-subtle)"
                  />
                  <rect
                    x="12"
                    y={row.y + 2}
                    width={width}
                    height="14"
                    rx="2"
                    fill={row.color}
                  />
                  <text
                    x="362"
                    y={row.y + 13}
                    fill="var(--text)"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                  >
                    {row.value.toFixed(1)} m RMS
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Caption footer */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        <span>
          {plate === 'terrainforge'
            ? 'Distance decay: 0.006 m at 51.5 m from SS 66 · 0.174 m at 161 m'
            : '490 control points · 34 benchmarks · 70% Accra RMS reduction'}
        </span>
        <span className="font-mono">
          {plate === 'terrainforge' ? '43/43 tests' : 'DOI 10.5281/zenodo.25836411'}
        </span>
      </div>
    </div>
  );
}
