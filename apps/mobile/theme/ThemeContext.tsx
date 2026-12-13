import { createContext, useContext, useMemo, type ReactNode } from 'react';

import { createCaminoTheme, type CaminoTheme } from './createTheme';
import type { ColorSchemeName } from './tokens/colors';
import { DEFAULT_PROGRAM_ID, type ProgramId } from './tokens/program-themes';

type CaminoThemeContextValue = {
  theme: CaminoTheme;
  scheme: ColorSchemeName;
  programId: ProgramId;
};

const CaminoThemeContext = createContext<CaminoThemeContextValue | null>(null);

type Props = {
  children: ReactNode;
  /** Product default: dark cinematic (v1.2 mockups). */
  scheme?: ColorSchemeName;
  programId?: ProgramId;
  fontsLoaded?: boolean;
};

export function CaminoThemeProvider({
  children,
  scheme = 'dark',
  programId = DEFAULT_PROGRAM_ID,
  fontsLoaded = false,
}: Props) {
  const value = useMemo(
    () => ({
      scheme,
      programId,
      theme: createCaminoTheme(scheme, programId, fontsLoaded),
    }),
    [scheme, programId, fontsLoaded],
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