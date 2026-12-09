import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);
const THEME_OPTIONS = ['light', 'dark'];

function readThemePreference() {
  try {
    const savedTheme = localStorage.getItem('corecode-theme');
    return THEME_OPTIONS.includes(savedTheme) ? savedTheme : 'dark';
  } catch {
    return 'dark';
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(readThemePreference);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem('corecode-theme', theme);
    } catch {
      // Theme selection remains functional when browser storage is unavailable.
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useApp must be used inside AppProvider');
  }

  return context;
}
