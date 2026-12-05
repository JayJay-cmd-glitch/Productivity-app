import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type ThemeMode = 'light' | 'dark';

export const palettes = {
  light: {
    background: '#FFFFFF', surface: '#F6F6F6', surfaceRaised: '#FFFFFF',
    text: '#111111', muted: '#777777', border: '#E7E7E7',
    primary: '#111111', onPrimary: '#FFFFFF', soft: '#EEEEEE', danger: '#B42318',
  },
  dark: {
    background: '#101010', surface: '#191919', surfaceRaised: '#202020',
    text: '#F7F7F7', muted: '#A0A0A0', border: '#303030',
    primary: '#FFFFFF', onPrimary: '#111111', soft: '#292929', danger: '#FF8178',
  },
};

type ThemeContextValue = {
  mode: ThemeMode;
  colors: typeof palettes.light;
  ready: boolean;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_KEY = '@productivity/theme';

export function ThemeProvider({ children }: React.PropsWithChildren) {
  const [mode, setModeState] = useState<ThemeMode>('light');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(THEME_KEY)
      .then((saved) => {
        if (active && (saved === 'light' || saved === 'dark')) setModeState(saved);
      })
      .catch(() => undefined)
      .finally(() => { if (active) setReady(true); });
    return () => { active = false; };
  }, []);

  const setMode = (nextMode: ThemeMode) => {
    setModeState(nextMode);
    AsyncStorage.setItem(THEME_KEY, nextMode).catch(() => undefined);
  };

  const value = useMemo(() => ({
    mode,
    colors: palettes[mode],
    ready,
    setMode,
    toggleTheme: () => setMode(mode === 'light' ? 'dark' : 'light'),
  }), [mode, ready]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
