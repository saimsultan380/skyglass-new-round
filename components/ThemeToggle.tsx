'use client';

import { useEffect, useState } from 'react';
import { getSavedTheme, setTheme, watchSystemTheme, type Theme } from '@/lib/theme';

export default function ThemeToggle() {
  const [currentTheme, setCurrentTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCurrentTheme(getSavedTheme());
    setMounted(true);

    const unwatch = watchSystemTheme((sysTheme) => {
      setCurrentTheme(sysTheme);
    });

    return unwatch;
  }, []);

  const handleToggle = () => {
    const nextTheme: Theme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    setCurrentTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg-raised text-text-primary shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
      aria-label={
        mounted
          ? `Switch to ${currentTheme === 'light' ? 'dark' : 'light'} theme`
          : 'Toggle color theme'
      }
    >
      {mounted ? (
        currentTheme === 'light' ? (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a8.5 8.5 0 1 0 11.2 11.2Z"
              fill="url(#moon-grad)"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="moon-grad" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#BC34DB" stopOpacity="0.35" />
                <stop offset="1" stopColor="#4B5BFF" stopOpacity="0.45" />
              </linearGradient>
            </defs>
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" fill="#FE9024" stroke="#FFA94D" strokeWidth="1.4" />
            <path
              d="M12 2.5V5M12 19v2.5M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2.5 12H5M19 12h2.5M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"
              stroke="#FFA94D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        )
      ) : (
        <span className="h-[19px] w-[19px]" aria-hidden="true" />
      )}
    </button>
  );
}
