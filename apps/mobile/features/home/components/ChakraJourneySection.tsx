import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { ChakraJourneySymbol } from '@/features/home/components/ChakraJourneySymbol';
import { CHAKRA_CATALOG } from '@/features/home/catalog/chakraCatalog';
import type { HomeLayout } from '@/features/home/hooks/useHomeLayout';
import { useCaminoTheme } from '@/theme';
import type { ProgramId } from '@/theme/tokens/program-themes';

export type ChakraJourneySectionProps = {
  activeProgramId: ProgramId;
  onSelectProgram: (id: ProgramId) => void;
  journeyTileWidth: HomeLayout['journeyTileWidth'];
  journeySymbolSizeActive: HomeLayout['journeySymbolSizeActive'];
  journeySymbolSizeInactive: HomeLayout['journeySymbolSizeInactive'];
};

function essenceShort(essence: string): string {
  const token = essence.split(' ')[0];
  return token.charAt(0).toUpperCase() + token.slice(1);
}

const SYMBOL_ROW_HEIGHT = 76;

export function ChakraJourneySection({
  activeProgramId,
  onSelectProgram,
  journeyTileWidth,
  journeySymbolSizeActive,
  journeySymbolSizeInactive,
}: ChakraJourneySectionProps) {
  const { theme } = useCaminoTheme();
  const connectorY = SYMBOL_ROW_HEIGHT / 2;

  return (
    <CaminoSurface glass bordered style={styles.card}>
      <View style={styles.headerRow}>
        <CaminoText variant="editorialTitle">Tu recorrido</CaminoText>
        <CaminoText variant="caption" color="textSecondary" style={styles.headerMeta}>
          7 programas · 21 días por chakra
        </CaminoText>
      </View>

      <View style={styles.railHost}>
        <View
          pointerEvents="none"
          style={[
            styles.connector,
            {
              top: connectorY,
              left: journeyTileWidth * 0.5,
              right: journeyTileWidth * 0.5,
              backgroundColor: theme.colors.borderHairline,
            },
          ]}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.rail}
          style={styles.scroll}>
          {CHAKRA_CATALOG.map((entry) => {
            const active = entry.id === activeProgramId;
            const symbolSize = active ? journeySymbolSizeActive : journeySymbolSizeInactive;

            return (
              <Pressable
                key={entry.id}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={`${entry.name}, ${entry.essence}`}
                onPress={() => onSelectProgram(entry.id)}
                style={[styles.tile, { width: journeyTileWidth }]}>
                <View style={[styles.symbolRow, { height: SYMBOL_ROW_HEIGHT }]}>
                  <ChakraJourneySymbol entry={entry} active={active} size={symbolSize} />
                </View>
                <CaminoText
                  variant="caption"
                  numberOfLines={1}
                  style={{
                    marginTop: 4,
                    textAlign: 'center',
                    color: active ? entry.colors.accent : theme.colors.textSecondary,
                    fontWeight: active ? '600' : '400',
                  }}>
                  {entry.name}
                </CaminoText>
                <CaminoText
                  variant="caption"
                  color="textMuted"
                  numberOfLines={1}
                  style={{ marginTop: 2, textAlign: 'center', fontSize: 10 }}>
                  {essenceShort(entry.essence)}
                </CaminoText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </CaminoSurface>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
    flexWrap: 'wrap',
  },
  headerMeta: {
    textAlign: 'right',
    flexShrink: 1,
    maxWidth: '52%',
  },
  railHost: {
    position: 'relative',
    marginHorizontal: -4,
  },
  connector: {
    position: 'absolute',
    height: 1,
    opacity: 0.55,
    zIndex: 0,
  },
  scroll: {
    zIndex: 1,
  },
  rail: {
    gap: 4,
    paddingVertical: 2,
    paddingHorizontal: 4,
    alignItems: 'flex-start',
  },
  tile: {
    alignItems: 'center',
  },
  symbolRow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});