import { createContext, useContext, useMemo, type ReactNode } from 'react';

import { useColorScheme } from '@/components/useColorScheme';

import { createCaminoTheme, type CaminoTheme } from './createTheme';
import type { ColorSchemeName } from './tokens/colors';

type CaminoThemeContextValue = {
  theme: CaminoTheme;
  scheme: ColorSchemeName;
};

const CaminoThemeContext = createContext<CaminoThemeContextValue | null>(null);

export function CaminoThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const scheme: ColorSchemeName = systemScheme === 'dark' ? 'dark' : 'light';
  const value = useMemo(
    () => ({
      scheme,
      theme: createCaminoTheme(scheme),
    }),
    [scheme],
  );

  return <CaminoThemeContext.Provider value={value}>{children}</CaminoThemeContext.Provider>;
}

export function useCaminoTheme(): CaminoThemeContextValue {
  const ctx = useContext(CaminoThemeContext);
  if (!ctx) {
    throw new Error('useCaminoTheme must be used within CaminoThemeProvider');
  }
  return ctx;
}