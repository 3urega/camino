import type { JourneyPhase } from '@/features/activity/lib/journeyPhases';
import type { ProgramId } from '@/theme/tokens/program-themes';
import { programThemes } from '@/theme/tokens/program-themes';

export type PhaseIconName =
  | 'flower-tulip-outline'
  | 'book-open-variant'
  | 'meditation'
  | 'sprout-outline'
  | 'flag-variant-outline';

export type JourneyPhasePresentation = {
  phase: JourneyPhase;
  icon: PhaseIconName;
  contextLine: string;
  overviewLine: string;
};

const PRESENTATION: Record<JourneyPhase, Omit<JourneyPhasePresentation, 'phase'>> = {
  prepare: {
    icon: 'flower-tulip-outline',
    contextLine: 'Situarse y conocer el propósito de la jornada.',
    overviewLine: 'Conoce el propósito y el marco del día.',
  },
  comprehend: {
    icon: 'book-open-variant',
    contextLine: 'Entender el tema y sus fundamentos.',
    overviewLine: 'Profundiza en las enseñanzas del día.',
  },
  experiment: {
    icon: 'meditation',
    contextLine: 'Vivir la experiencia propuesta.',
    overviewLine: 'Practica, medita y conecta con la experiencia.',
  },
  integrate: {
    icon: 'sprout-outline',
    contextLine: 'Interiorizar y trasladar lo aprendido.',
    overviewLine: 'Diario, integración y afirmación.',
  },
  close: {
    icon: 'flag-variant-outline',
    contextLine: 'Recoger y concluir la experiencia.',
    overviewLine: 'Cierra la jornada con presencia.',
  },
};

export function journeyPhasePresentation(phase: JourneyPhase): JourneyPhasePresentation {
  return { phase, ...PRESENTATION[phase] };
}

/** Subtle phase tint layered on program accent (not a separate rainbow palette). */
export function phaseAccentColor(programSlug: string, phase: JourneyPhase): string {
  const fallback = programThemes.muladhara.accent;
  const theme = programThemes[programSlug as ProgramId];
  const base = theme?.accent ?? fallback;
  const opacityByPhase: Record<JourneyPhase, number> = {
    prepare: 1,
    comprehend: 0.92,
    experiment: 0.88,
    integrate: 0.84,
    close: 0.8,
  };
  return applyAlphaHex(base, opacityByPhase[phase]);
}

function applyAlphaHex(hex: string, alpha: number): string {
  const normalized = hex.replace('#', '');
  if (normalized.length !== 6) return hex;
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}