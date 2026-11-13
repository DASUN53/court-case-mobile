import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Colors, ThemeColors, ThemeMode } from '@/constants/Colors';

export interface AppThemeContextValue {
  mode: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const AppThemeContext = createContext<AppThemeContextValue | undefined>(undefined);

interface AppThemeProviderProps {
  children: React.ReactNode;
  initialMode?: ThemeMode;
}

export function AppThemeProvider({ children, initialMode = 'dark' }: AppThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>(initialMode);

  const setTheme = useCallback((nextMode: ThemeMode) => {
    setMode(nextMode);
  }, []);

  const toggleTheme = useCallback(() => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo<AppThemeContextValue>(
    () => ({
      mode,
      isDark: mode === 'dark',
      colors: Colors[mode],
      setTheme,
      toggleTheme,
    }),
    [mode, setTheme, toggleTheme]
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme(): AppThemeContextValue {
  const context = useContext(AppThemeContext);
  if (context) {
    return context;
  }
  return {
    mode: 'dark',
    isDark: true,
    colors: Colors.dark,
    setTheme: () => {},
    toggleTheme: () => {},
  };
}
