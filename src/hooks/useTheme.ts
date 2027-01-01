import { useEffect, useState } from 'react';
import type { ThemeId } from '../types';

const STORAGE_KEY = 'tetteh-archive-theme';

export const THEME_OPTIONS: Array<{ id: ThemeId; label: string; swatch: string; isDark: boolean }> = [
  { id: 'paper', label: 'Paper', swatch: '#f6f7f9', isDark: false },
  { id: 'midnight', label: 'Midnight', swatch: '#131a24', isDark: true },
  { id: 'emerald', label: 'Emerald', swatch: '#121f1a', isDark: true },
  { id: 'crimson', label: 'Crimson', swatch: '#1e1518', isDark: true },
  { id: 'amber', label: 'Amber', swatch: '#1d1912', isDark: true },
];

function isValidTheme(value: string | null): value is ThemeId {
  return THEME_OPTIONS.some((t) => t.id === value);
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidTheme(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage access issues
    }
    return 'paper';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    const meta = THEME_OPTIONS.find((t) => t.id === theme);
    if (meta?.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage access issues
    }
  }, [theme]);

  return { theme, setTheme, options: THEME_OPTIONS };
}
