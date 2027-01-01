import type { ThemeId } from '../../types';
import { THEME_OPTIONS } from '../../hooks/useTheme';

interface ThemeSwitcherProps {
  theme: ThemeId;
  onChange: (theme: ThemeId) => void;
  compact?: boolean;
}

export function ThemeSwitcher({ theme, onChange, compact = false }: ThemeSwitcherProps) {
  return (
    <div
      className="inline-flex flex-wrap items-center gap-1 rounded-md border p-1"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-subtle)' }}
      role="group"
      aria-label="Color theme"
    >
      {THEME_OPTIONS.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 rounded-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              compact ? 'min-h-[34px] px-2.5 text-xs' : 'min-h-[36px] px-3 text-xs'
            }`}
            style={{
              backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
              color: active ? 'var(--text)' : 'var(--text-muted)',
              boxShadow: active ? 'var(--shadow-card)' : 'none',
            }}
          >
            <span
              className="h-2.5 w-2.5 rounded-full border shrink-0"
              style={{
                backgroundColor: opt.swatch,
                borderColor: active ? 'var(--accent)' : 'var(--border-strong)',
              }}
              aria-hidden="true"
            />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
