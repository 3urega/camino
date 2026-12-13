/**
 * Program (chakra) accent themes — local semantic overlays, not global app palette.
 * Muladhara values aligned to mockup v1.2; others placeholders for STAGE-04+.
 */
export type ProgramId =
  | 'muladhara'
  | 'svadhisthana'
  | 'manipura'
  | 'anahata'
  | 'vishuddha'
  | 'ajna'
  | 'sahasrara';

export type ProgramTheme = {
  id: ProgramId;
  label: string;
  accent: string;
  accentMuted: string;
  glow: string;
};

export const programThemes: Record<ProgramId, ProgramTheme> = {
  muladhara: {
    id: 'muladhara',
    label: 'Muladhara',
    accent: '#C62828',
    accentMuted: '#8E101D',
    glow: 'rgba(255, 75, 66, 0.35)',
  },
  svadhisthana: {
    id: 'svadhisthana',
    label: 'Svadhisthana',
    accent: '#E65100',
    accentMuted: '#BF360C',
    glow: 'rgba(255, 152, 0, 0.3)',
  },
  manipura: {
    id: 'manipura',
    label: 'Manipura',
    accent: '#F9A825',
    accentMuted: '#F57F17',
    glow: 'rgba(255, 193, 7, 0.28)',
  },
  anahata: {
    id: 'anahata',
    label: 'Anahata',
    accent: '#2E7D32',
    accentMuted: '#1B5E20',
    glow: 'rgba(76, 175, 80, 0.28)',
  },
  vishuddha: {
    id: 'vishuddha',
    label: 'Vishuddha',
    accent: '#0277BD',
    accentMuted: '#01579B',
    glow: 'rgba(3, 169, 244, 0.28)',
  },
  ajna: {
    id: 'ajna',
    label: 'Ajna',
    accent: '#4527A0',
    accentMuted: '#311B92',
    glow: 'rgba(103, 58, 183, 0.3)',
  },
  sahasrara: {
    id: 'sahasrara',
    label: 'Sahasrara',
    accent: '#7B1FA2',
    accentMuted: '#4A148C',
    glow: 'rgba(186, 104, 200, 0.3)',
  },
};

export const DEFAULT_PROGRAM_ID: ProgramId = 'muladhara';