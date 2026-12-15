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
  softened,
}: {
  entry: ChakraCatalogEntry;
  size: number;
  softened: boolean;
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
          opacity: softened ? 0.7 : 1,
          filter: softened ? 'blur(1.25px) saturate(0.55)' : undefined,
        }}
      />
    );
  }

  return (
    <Image
      source={source}
      style={{ width: size, height: size, opacity: softened ? 0.7 : 1 }}
      resizeMode="contain"
      accessibilityIgnoresInvertColors
      blurRadius={softened ? (Platform.OS === 'ios' ? 2 : 0) : 0}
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
  const softened = !active;
  const hasHero = entry.illustration.availability === 'available' && entry.illustration.heroSource;
  const energyId = isChakraEnergyId(entry.id) ? entry.id : null;
  const useEnergyFx = Platform.OS !== 'web' && energyId != null;

  return (
    <View
      style={[
        styles.outer,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}>
      <View
        style={[
          styles.inner,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            opacity: softened ? 0.52 : 1,
            backgroundColor:
              useEnergyFx || hasHero ? theme.colors.background : theme.colors.surfaceMuted,
          },
        ]}>
        {useEnergyFx ? (
          <View style={StyleSheet.absoluteFill}>
            {hasHero ? (
              <View style={styles.fallbackUnderlay} pointerEvents="none">
                <StaticHeroDisc entry={entry} size={size} softened={softened} />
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
          <StaticHeroDisc entry={entry} size={size} softened={softened} />
        ) : (
          <OrnamentalMedallion
            size={size}
            accent={entry.colors.accent}
            accentMuted={entry.colors.accentMuted}
            muted={softened}
          />
        )}
        {softened ? (
          <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.inactiveVeil, { borderRadius: size / 2 }]} />
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveVeil: {
    backgroundColor: 'rgba(10, 8, 8, 0.32)',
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