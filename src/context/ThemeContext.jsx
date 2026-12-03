import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);

const STORAGE_KEY = 'fieldify-theme';

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'dark';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialStoredPreference() {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }) {
  const [storedPreference, setStoredPreference] = useState(getInitialStoredPreference);
  const [systemScheme, setSystemScheme] = useState(getSystemScheme);

  const theme = storedPreference ?? systemScheme;
  const isDark = theme === 'dark';

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event) => {
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    mediaQuery.addEventListener('change', handleChange);

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        const nextVal = event.newValue;
        setStoredPreference(nextVal === 'light' || nextVal === 'dark' ? nextVal : null);
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');

    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) {
      metaScheme.setAttribute('content', storedPreference ?? 'light dark');
    }
  }, [theme, storedPreference]);

  const setTheme = (targetTheme) => {
    if (targetTheme !== 'light' && targetTheme !== 'dark') {
      setStoredPreference(null);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage restrictions
      }
      return;
    }

    const currentSystem = getSystemScheme();
    if (targetTheme === currentSystem && storedPreference !== null) {
      setStoredPreference(null);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage restrictions
      }
    } else {
      setStoredPreference(targetTheme);
      try {
        localStorage.setItem(STORAGE_KEY, targetTheme);
      } catch {
        // Ignore storage restrictions
      }
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  const value = useMemo(
    () => ({
      theme,
      isDark,
      storedPreference,
      toggleTheme,
      setTheme,
    }),
    [theme, isDark, storedPreference]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
