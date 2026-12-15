import { Image, Platform, StyleSheet, View, useWindowDimensions } from 'react-native';

import { isProgramId } from '@/features/home/catalog/chakraCatalog';
import { resolveChakraHeroSource } from '@/features/home/assets/resolveChakraHeroSource';
import { ChakraEnergyVisual, isChakraEnergyId } from '@/visuals/chakra-energy';

type Props = {
  programSlug: string;
};

/**
 * Fondo fijo (no hace scroll): chakra a tamaño completo con look definitivo del lab.
 */
export function ActivityDayChakraBackdrop({ programSlug }: Props) {
  const { width, height } = useWindowDimensions();

  if (Platform.OS === 'web') {
    if (!isProgramId(programSlug)) {
      return null;
    }
    const hero = resolveChakraHeroSource(programSlug);
    if (!hero) {
      return null;
    }
    return (
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Image source={hero} style={styles.webHero} resizeMode="contain" accessibilityIgnoresInvertColors />
      </View>
    );
  }

  if (!isChakraEnergyId(programSlug)) {
    return null;
  }

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <ChakraEnergyVisual
        programId={programSlug}
        intensity="definitive"
        width={width}
        height={height}
        paused={false}
        includeBackground
      />
    </View>
  );
}

const styles = StyleSheet.create({
  webHero: {
    ...StyleSheet.absoluteFill,
    opacity: 0.85,
  },
});