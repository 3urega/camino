import { Image, Platform, StyleSheet, View } from 'react-native';

import { resolvePlateImageUri } from '@/features/home/assets/resolvePlateImageUri';
import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { useCaminoTheme } from '@/theme';
import { ChakraEnergyVisual, isChakraEnergyId } from '@/visuals/chakra-energy';
import type { ChakraEnergyIntensity } from '@/visuals/chakra-energy';

export type ChakraJourneySymbolProps = {
  entry: ChakraCatalogEntry;
  active: boolean;
  size: number;
};

function StaticHeroDisc({
  entry,
  size,
}: {
  entry: ChakraCatalogEntry;
  size: number;
}) {
  const source = entry.illustration.heroSource;
  if (!source) return null;

  if (Platform.OS === 'web') {
    return (
      <img
        src={resolvePlateImageUri(source)}
        alt=""
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          borderRadius: size / 2,
        }}
      />
    );
  }

  return (
    <Image
      source={source}
      style={{ width: size, height: size }}
      resizeMode="contain"
      accessibilityIgnoresInvertColors
    />
  );
}

/** Medallón ornamental (chakras 3–7 hasta portar FX del lab). */
function OrnamentalMedallion({
  size,
  accent,
  accentMuted,
  muted,
}: {
  size: number;
  accent: string;
  accentMuted: string;
  muted: boolean;
}) {
  const ring = size * 0.46;
  const core = size * 0.18;
  return (
    <View style={[styles.ornament, { width: size, height: size }]}>
      <View
        style={{
          width: ring,
          height: ring,
          borderRadius: ring / 2,
          borderWidth: 2,
          borderColor: accent,
          opacity: muted ? 0.45 : 0.75,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: ring * 0.62,
          height: ring * 0.62,
          borderRadius: (ring * 0.62) / 2,
          borderWidth: 1,
          borderColor: accentMuted,
          opacity: muted ? 0.35 : 0.55,
        }}
      />
      <View
        style={{
          position: 'absolute',
          width: core,
          height: core,
          borderRadius: core / 2,
          backgroundColor: accent,
          opacity: muted ? 0.35 : 0.65,
        }}
      />
    </View>
  );
}

function energyIntensity(active: boolean): ChakraEnergyIntensity {
  return active ? 'awakening' : 'calm';
}

export function ChakraJourneySymbol({ entry, active, size }: ChakraJourneySymbolProps) {
  const { theme } = useCaminoTheme();
  const ring = active ? 2.5 : 1.5;
  const outer = size + ring * 2 + 4;
  const hasHero = entry.illustration.availability === 'available' && entry.illustration.heroSource;
  const energyId = isChakraEnergyId(entry.id) ? entry.id : null;
  const useEnergyFx = Platform.OS !== 'web' && energyId != null;

  return (
    <View
      style={[
        styles.outer,
        {
          width: outer,
          height: outer,
          borderRadius: outer / 2,
          borderWidth: ring,
          borderColor: active ? entry.colors.accent : theme.colors.borderHairline,
          shadowColor: active ? entry.colors.glow : 'transparent',
          shadowOpacity: active ? 0.85 : 0,
          shadowRadius: active ? 10 : 0,
          elevation: active ? 4 : 0,
          opacity: active ? 1 : 0.82,
        },
      ]}>
      <View
        style={[
          styles.inner,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor:
              useEnergyFx || hasHero ? theme.colors.background : theme.colors.surfaceMuted,
          },
        ]}>
        {useEnergyFx ? (
          <View style={StyleSheet.absoluteFill}>
            {hasHero ? (
              <View style={styles.fallbackUnderlay} pointerEvents="none">
                <StaticHeroDisc entry={entry} size={size} />
              </View>
            ) : null}
            <ChakraEnergyVisual
              programId={energyId}
              intensity={energyIntensity(active)}
              width={size}
              height={size}
              paused={!active}
              includeBackground={false}
            />
          </View>
        ) : hasHero ? (
          <StaticHeroDisc entry={entry} size={size} />
        ) : (
          <OrnamentalMedallion
            size={size}
            accent={entry.colors.accent}
            accentMuted={entry.colors.accentMuted}
            muted={!active}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(16, 13, 13, 0.35)',
  },
  inner: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ornament: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackUnderlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.85,
  },
});