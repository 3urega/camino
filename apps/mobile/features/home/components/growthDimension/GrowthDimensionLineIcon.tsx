import { Canvas, Group, Path, Skia } from '@shopify/react-native-skia';
import { SymbolView } from 'expo-symbols';
import { useMemo, type ComponentProps } from 'react';
import { Platform, View } from 'react-native';

type SymbolName = ComponentProps<typeof SymbolView>['name'];

import type { GrowthDimensionKey } from '@/features/home/presets/growthDimensionMaterials';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

const VIEWBOX = 24;
const STROKE = 1.45;

/** Trazos lineales en espacio 24×24 — estilo unificado. */
const LINE_PATHS: Record<GrowthDimensionKey, string> = {
  conciencia:
    'M 12 20.5 L 12 11.2 M 12 11.2 C 8.8 8.2 6.2 9.2 5.6 11.6 M 12 11.2 C 15.2 8.2 17.8 9.2 18.4 11.6 M 12 9.2 C 11.2 6.6 11.6 4.2 12 3.2',
  conexion:
    'M 12 19.8 C 12 19.8 7.8 14.6 7.8 10.8 C 7.8 8.2 9.6 6.6 12 6.9 C 14.4 6.6 16.2 8.2 16.2 10.8 C 16.2 14.6 12 19.8 12 19.8 M 9.2 11.8 C 7.2 10.2 6.2 8.4 7 7.2 M 14.8 11.8 C 16.8 10.2 17.8 8.4 17 7.2 M 12 6.9 L 12 4.2',
  sabiduria:
    'M 12 4.8 A 7.2 7.2 0 1 0 12 19.2 A 7.2 7.2 0 1 0 12 4.8 M 12 12 C 12 9.6 14.2 9.6 14.4 12 C 14.6 14.8 11.2 15.2 10.8 12.4 C 10.4 9.2 14.8 8.2 15.6 12.2 C 16.4 16.4 10.4 17.2 9.6 12.6',
};

const SYMBOL_FALLBACK: Record<GrowthDimensionKey, SymbolName> = {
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
  const canvasKitReady = useCanvasKitReady();
  const path = useMemo(() => {
    const svg = LINE_PATHS[variant];
    return Skia.Path.MakeFromSVGString(svg);
  }, [variant]);

  const scale = size / VIEWBOX;

  if (!canvasKitReady || !path) {
    const names = SYMBOL_FALLBACK[variant];
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <SymbolView
          name={names}
          size={size - 4}
          tintColor={color}
          {...(Platform.OS === 'ios' ? { weight: 'light' as const } : {})}
        />
      </View>
    );
  }

  return (
    <Canvas style={{ width: size, height: size }}>
      <Group transform={[{ scale }]}>
        <Path
          path={path}
          style="stroke"
          strokeWidth={STROKE}
          color={color}
          strokeCap="round"
          strokeJoin="round"
        />
      </Group>
    </Canvas>
  );
}