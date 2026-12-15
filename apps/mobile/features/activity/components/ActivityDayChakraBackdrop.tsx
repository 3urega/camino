import { Image, Platform, StyleSheet, View, useWindowDimensions } from 'react-native';

import { ActivityDayScrimOverlay } from '@/features/activity/components/ActivityDayScrimOverlay';
import { ACTIVITY_DAY_SHELL_MATERIAL } from '@/features/activity/presets/activityDayShellMaterial';
import { isProgramId } from '@/features/home/catalog/chakraCatalog';
import { resolveChakraHeroSource } from '@/features/home/assets/resolveChakraHeroSource';
import { ChakraEnergyVisual, isChakraEnergyId } from '@/visuals/chakra-energy';

type Props = {
  programSlug: string;
};

/**
 * Fondo fijo (no hace scroll): chakra + scrim cinematográfico (BATCH-20-ISSUE-01).
 */
export function ActivityDayChakraBackdrop({ programSlug }: Props) {
  const { width, height } = useWindowDimensions();
  const shell = ACTIVITY_DAY_SHELL_MATERIAL;

  if (Platform.OS === 'web') {
    if (!isProgramId(programSlug)) {
      return <ActivityDayScrimOverlay width={width} height={height} />;
    }
    const hero = resolveChakraHeroSource(programSlug);
    return (
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        {hero ? (
          <Image source={hero} style={styles.webHero} resizeMode="contain" accessibilityIgnoresInvertColors />
        ) : null}
        <ActivityDayScrimOverlay width={width} height={height} />
      </View>
    );
  }

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {isChakraEnergyId(programSlug) ? (
        <ChakraEnergyVisual
          programId={programSlug}
          intensity={shell.energyIntensity}
          width={width}
          height={height}
          paused={shell.energyPaused}
          includeBackground={shell.includeChakraBackground}
        />
      ) : null}
      <ActivityDayScrimOverlay width={width} height={height} />
    </View>
  );
}

const styles = StyleSheet.create({
  webHero: {
    ...StyleSheet.absoluteFill,
    opacity: 0.82,
  },
});