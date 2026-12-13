import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { ChakraProgramIcon } from '@/components/ui/ChakraProgramIcon';
import { CHAKRA_CATALOG } from '@/features/home/catalog/chakraCatalog';
import { useHomeLayout } from '@/features/home/hooks/useHomeLayout';
import type { ProgramId } from '@/theme/tokens/program-themes';

export type ChakraJourneySectionProps = {
  activeProgramId: ProgramId;
  onSelectProgram: (id: ProgramId) => void;
};

export function ChakraJourneySection({
  activeProgramId,
  onSelectProgram,
}: ChakraJourneySectionProps) {
  const layout = useHomeLayout();

  return (
    <CaminoStack gap="md">
      <View>
        <CaminoText variant="label">Tu recorrido</CaminoText>
        <CaminoText variant="subtitle" style={{ marginTop: 4 }}>
          Siete programas
        </CaminoText>
        <CaminoText variant="caption" color="textSecondary" style={{ marginTop: 6, lineHeight: 20 }}>
          Cada etapa abre un chakra y 21 días de práctica. Elige un programa para cambiar el foco del
          portal.
        </CaminoText>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}>
        {CHAKRA_CATALOG.map((entry) => {
          const active = entry.id === activeProgramId;
          const hasArt = entry.illustration.availability === 'available';
          const tileWidth = active ? (layout.kind === 'compact' ? 108 : 128) : 88;

          return (
            <Pressable
              key={entry.id}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`${entry.name}, ${entry.essence}`}
              onPress={() => onSelectProgram(entry.id)}
              style={[
                styles.tile,
                {
                  width: tileWidth,
                  borderColor: active ? entry.colors.accent : 'transparent',
                  backgroundColor: active ? `${entry.colors.accent}18` : 'transparent',
                },
              ]}>
              <View
                style={[
                  styles.iconRing,
                  active
                    ? {
                        borderColor: entry.colors.accent,
                        shadowColor: entry.colors.glow,
                      }
                    : { borderColor: `${entry.colors.accent}55` },
                ]}>
                {hasArt && entry.illustration.heroSource ? (
                  <Image
                    source={entry.illustration.heroSource}
                    style={styles.heroThumb}
                    resizeMode="cover"
                  />
                ) : (
                  <ChakraProgramIcon programId={entry.id} active={active} size={active ? 'md' : 'sm'} />
                )}
              </View>
              <CaminoText
                variant={active ? 'body' : 'caption'}
                style={{
                  marginTop: 10,
                  textAlign: 'center',
                  fontWeight: active ? '600' : '400',
                  color: active ? entry.colors.accent : undefined,
                }}>
                {entry.name}
              </CaminoText>
              <CaminoText
                variant="caption"
                color="textSecondary"
                numberOfLines={2}
                style={{ marginTop: 4, textAlign: 'center', lineHeight: 16, fontSize: 11 }}>
                {entry.essence}
              </CaminoText>
            </Pressable>
          );
        })}
      </ScrollView>
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  rail: {
    gap: 12,
    paddingVertical: 6,
    paddingRight: 8,
  },
  tile: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  iconRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.85,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },
  },
  heroThumb: {
    width: 64,
    height: 64,
  },
});