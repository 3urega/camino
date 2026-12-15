import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { SymbolView } from 'expo-symbols';
import { useState, type ComponentProps } from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { useCanvasKitReady } from '@/lib/skia/canvasKitReady';
import { useCaminoTheme } from '@/theme';
import { programThemes, type ProgramId } from '@/theme/tokens/program-themes';

type SymbolName = ComponentProps<typeof SymbolView>['name'];

type Props = {
  title: string;
  subtitle: string;
  icon: SymbolName;
  activeProgramId: ProgramId;
  style?: StyleProp<ViewStyle>;
};

function CardBackdrop({ width, height }: { width: number; height: number }) {
  const canvasKitReady = useCanvasKitReady();

  if (Platform.OS === 'web') {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            width,
            height,
            backgroundColor: 'rgba(20, 14, 13, 0.52)',
            backgroundImage: [
              'linear-gradient(180deg, rgba(255, 225, 190, 0.14) 0%, rgba(255, 225, 190, 0.03) 22%, transparent 55%)',
              'linear-gradient(180deg, transparent 60%, rgba(0, 0, 0, 0.22) 100%)',
            ].join(', '),
          },
        ]}
      />
    );
  }

  if (!canvasKitReady || width <= 0 || height <= 0) {
    return (
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: 'rgba(20, 14, 13, 0.52)' },
        ]}
      />
    );
  }

  return (
    <Canvas pointerEvents="none" style={[StyleSheet.absoluteFill, { width, height }]}>
      <Rect x={0} y={0} width={width} height={height} color="rgba(20, 14, 13, 0.52)" />
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient
          start={vec(width * 0.5, 0)}
          end={vec(width * 0.5, height * 0.55)}
          colors={['rgba(255, 225, 190, 0.16)', 'rgba(255, 225, 190, 0.04)', 'transparent']}
        />
      </Rect>
      <Rect x={0} y={0} width={width} height={height} opacity={0.9}>
        <LinearGradient
          start={vec(width * 0.5, height * 0.5)}
          end={vec(width * 0.5, height)}
          colors={['transparent', 'rgba(0, 0, 0, 0.18)']}
        />
      </Rect>
    </Canvas>
  );
}

/** Cajetilla dimensión — glass con brillo superior (mockup Home v1.2). */
export function GrowthDimensionCard({ title, subtitle, icon, activeProgramId, style }: Props) {
  const { theme } = useCaminoTheme();
  const program = programThemes[activeProgramId];
  const borderColor = program.glow.replace(/[\d.]+\)$/, '0.18)');
  const [size, setSize] = useState({ width: 0, height: 0 });

  return (
    <View
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        if (width !== size.width || height !== size.height) {
          setSize({ width, height });
        }
      }}
      style={[styles.shell, { borderColor }, style]}>
      {size.width > 0 && size.height > 0 ? (
        <CardBackdrop width={size.width} height={size.height} />
      ) : (
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.fallback]} />
      )}
      <View style={styles.content}>
        <SymbolView name={icon} size={22} tintColor={theme.colors.accent} />
        <CaminoText variant="body" style={styles.title}>
          {title}
        </CaminoText>
        <CaminoText variant="caption" color="textSecondary" style={styles.subtitle}>
          {subtitle}
        </CaminoText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    minWidth: 0,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    minHeight: 120,
  },
  fallback: {
    backgroundColor: 'rgba(20, 14, 13, 0.52)',
  },
  content: {
    paddingVertical: 14,
    paddingHorizontal: 10,
    zIndex: 1,
  },
  title: {
    marginTop: 10,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 4,
    lineHeight: 17,
  },
});