/**
 * THEME SYSTEM
 * Client-side theme management with system preference detection,
 * localStorage persistence, and no flash on load.
 */

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'skyglass-theme';
const ATTRIBUTE = 'data-theme';

/**
 * Get the saved theme from localStorage, defaulting to white ('light') theme.
 */
export function getSavedTheme(): Theme {
  if (typeof window === 'undefined') return 'light';

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch {
    return 'light';
  }
}

/**
 * Apply theme to document root
 */
export function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute(ATTRIBUTE, theme);
}

/**
 * Save theme to localStorage and apply it
 */
export function setTheme(theme: Theme): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // localStorage not available, continue anyway
  }
  
  applyTheme(theme);
}

/**
 * Toggle between light and dark
 */
export function toggleTheme(): Theme {
  const current = getSavedTheme();
  const next = current === 'light' ? 'dark' : 'light';
  setTheme(next);
  return next;
}

/**
 * Listen for system theme changes
 */
export function watchSystemTheme(callback: (theme: Theme) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  
  const handler = (e: MediaQueryListEvent) => {
    // Only apply system theme if user hasn't explicitly set one
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const systemTheme = e.matches ? 'dark' : 'light';
        applyTheme(systemTheme);
        callback(systemTheme);
      }
    } catch {
      // localStorage not available
    }
  };
  
  mediaQuery.addEventListener('change', handler);
  
  return () => {
    mediaQuery.removeEventListener('change', handler);
  };
}

/**
 * Inline script to prevent flash of incorrect theme.
 * Insert this in app layout <head> before any content renders.
 */
export const themeScript = `
(function() {
  try {
    var saved = localStorage.getItem('${STORAGE_KEY}');
    var theme = saved === 'dark' || saved === 'light' ? saved : 'light';
    document.documentElement.setAttribute('${ATTRIBUTE}', theme);
  } catch (e) {
    document.documentElement.setAttribute('${ATTRIBUTE}', 'light');
  }
})();
`;
