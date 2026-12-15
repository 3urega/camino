import { Platform } from 'react-native';

/** Métricas compartidas con `useHomeLayout` (scroll clearance). */
export const CAMINO_TAB_BAR_LAYOUT = {
  contentHeight: 58,
  horizontalInset: 0,
  scrollBreathingRoom: 24,
  /** Solo esquinas superiores (franja edge-to-edge). */
  topCornerRadius: 18,
} as const;

export const CAMINO_TAB_BAR_FIXED_CLEARANCE =
  CAMINO_TAB_BAR_LAYOUT.contentHeight + CAMINO_TAB_BAR_LAYOUT.scrollBreathingRoom;

export const TAB_BAR_CLEARANCE =
  CAMINO_TAB_BAR_FIXED_CLEARANCE + (Platform.OS === 'ios' ? 6 : 8);

/** Superficie opaca (sin glass / sin alpha sobre contenido). */
export const CAMINO_TAB_BAR_MATERIAL = {
  surface: {
    base: '#0B0807',
    mid: '#120D0B',
    deep: '#080605',
  },
  waves: {
    amberSoft: 'rgba(196, 118, 52, 0.14)',
    goldLine: 'rgba(232, 176, 92, 0.09)',
    warmSpot: 'rgba(255, 190, 110, 0.11)',
    vignette: 'rgba(0, 0, 0, 0.22)',
  },
  topRim: {
    core: '#C99252',
    glow: '#F0D090',
    halo: 'rgba(240, 196, 120, 0.55)',
    separator: 'rgba(148, 98, 56, 0.65)',
  },
  grain: {
    opacity: 0.38,
    strength: 0.2,
  },
  inactive: {
    icon: 'rgba(196, 170, 138, 0.78)',
    label: 'rgba(196, 170, 138, 0.88)',
  },
  active: {
    icon: '#E8C17A',
    label: '#E8C17A',
    glow: 'rgba(232, 176, 92, 0.38)',
    glowWide: 'rgba(232, 150, 60, 0.14)',
    warmLift: 'rgba(255, 200, 130, 0.1)',
  },
  beam: {
    core: '#F0D090',
    mid: 'rgba(232, 176, 92, 0.55)',
    edge: 'rgba(232, 176, 92, 0)',
  },
} as const;