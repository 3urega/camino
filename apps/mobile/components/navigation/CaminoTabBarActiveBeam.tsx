import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { Platform, View } from 'react-native';

import { CAMINO_TAB_BAR_MATERIAL } from '@/components/navigation/caminoTabBarMaterial';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';

const M = CAMINO_TAB_BAR_MATERIAL;

type Props = {
  width?: number;
};

export function CaminoTabBarActiveBeam({ width = 52 }: Props) {
  const height = 3;

  if (Platform.OS === 'web') {
    return (
      <View
        style={{
          width,
          height,
          marginTop: 6,
          borderRadius: 2,
          backgroundImage: `linear-gradient(90deg, ${M.beam.edge} 0%, ${M.beam.mid} 22%, ${M.beam.core} 50%, ${M.beam.mid} 78%, ${M.beam.edge} 100%)`,
          boxShadow: `0 0 10px ${M.active.glow}, 0 0 4px ${M.beam.core}`,
        }}
      />
    );
  }

  const canvasKitReady = useCanvasKitReady();
  if (!canvasKitReady) {
    return (
      <View
        style={{
          width,
          height,
          marginTop: 6,
          borderRadius: 2,
          backgroundColor: M.beam.mid,
        }}
      />
    );
  }

  return (
    <View style={{ width, height: height + 8, marginTop: 4, alignItems: 'center' }}>
      <Canvas style={{ width, height }}>
        <Rect x={0} y={0} width={width} height={height} opacity={0.35}>
          <LinearGradient
            start={vec(0, height / 2)}
            end={vec(width, height / 2)}
            colors={[M.beam.edge, M.active.glow, M.beam.core, M.active.glow, M.beam.edge]}
          />
        </Rect>
        <Rect x={width * 0.18} y={0} width={width * 0.64} height={height}>
          <LinearGradient
            start={vec(width * 0.18, height / 2)}
            end={vec(width * 0.82, height / 2)}
            colors={[M.beam.edge, M.beam.core, M.beam.edge]}
          />
        </Rect>
      </Canvas>
    </View>
  );
}