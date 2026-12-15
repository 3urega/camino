import { SymbolView } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { Platform, View } from 'react-native';

import type { GrowthDimensionKey } from '@/features/home/presets/growthDimensionMaterials';

type SymbolName = ComponentProps<typeof SymbolView>['name'];

/**
 * Iconos de dimensión en Home.
 * Trazos Skia (`MakeFromSVGString`) provocaban crash en web y en Hermes; usamos símbolos
 * vectoriales del sistema con el mismo mapa que el fallback del batch visual.
 */
const SYMBOL_BY_VARIANT: Record<GrowthDimensionKey, SymbolName> = {
  conciencia: { ios: 'leaf', android: 'spa', web: 'spa' },
  conexion: { ios: 'camera.macro', android: 'local_florist', web: 'local_florist' },
  sabiduria: { ios: 'sparkle', android: 'autorenew', web: 'autorenew' },
};

type Props = {
  variant: GrowthDimensionKey;
  size?: number;
  color: string;
};

export function GrowthDimensionLineIcon({ variant, size = 28, color }: Props) {
  const name = SYMBOL_BY_VARIANT[variant];

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <SymbolView
        name={name}
        size={size - 4}
        tintColor={color}
        {...(Platform.OS === 'ios' ? { weight: 'light' as const } : {})}
      />
    </View>
  );
}