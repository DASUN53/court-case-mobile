import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Colors, ThemeColors, ThemeMode } from '@/constants/Colors';

export interface AppThemeContextValue {
  mode: ThemeMode;
  theme: ThemeMode;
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

  useEffect(() => {
    SecureStore.getItemAsync('judicia_theme_mode')
      .then((saved) => {
        if (saved === 'dark' || saved === 'light') {
          setMode(saved as ThemeMode);
        }
      })
      .catch(() => {});
  }, []);

  const setTheme = useCallback(async (nextMode: ThemeMode) => {
    setMode(nextMode);
    try {
      await SecureStore.setItemAsync('judicia_theme_mode', nextMode);
    } catch {}
  }, []);

  const toggleTheme = useCallback(async () => {
    setMode((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      SecureStore.setItemAsync('judicia_theme_mode', next).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<AppThemeContextValue>(
    () => ({
      mode,
      theme: mode,
      isDark: mode === 'dark',
      colors: Colors[mode],
      setTheme,
      toggleTheme,
    }),
    [mode, setTheme, toggleTheme]
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export const ThemeProvider = AppThemeProvider;

export function useAppTheme(): AppThemeContextValue {
  const context = useContext(AppThemeContext);
  if (context) {
    return context;
  }
  return {
    mode: 'dark',
    theme: 'dark',
    isDark: true,
    colors: Colors.dark,
    setTheme: () => {},
    toggleTheme: () => {},
  };
}

export const useTheme = useAppTheme;
