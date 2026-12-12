import type { ViewStyle } from 'react-native';

export type ElevationLevel = 'none' | 'sm' | 'md' | 'lg';

const elevationAndroid: Record<ElevationLevel, number> = {
  none: 0,
  sm: 2,
  md: 4,
  lg: 8,
};

export function elevationStyle(level: ElevationLevel, shadowColor: string): ViewStyle {
  if (level === 'none') {
    return {};
  }
  const offset = level === 'sm' ? 2 : level === 'md' ? 4 : 8;
  const opacity = level === 'sm' ? 0.12 : level === 'md' ? 0.18 : 0.24;
  const radius = level === 'sm' ? 4 : level === 'md' ? 8 : 16;
  return {
    elevation: elevationAndroid[level],
    shadowColor,
    shadowOffset: { width: 0, height: offset },
    shadowOpacity: opacity,
    shadowRadius: radius,
  };
}