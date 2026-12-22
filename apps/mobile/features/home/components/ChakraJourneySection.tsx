import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { ChakraJourneySymbol } from '@/features/home/components/ChakraJourneySymbol';
import { TuRecorridoPanel } from '@/features/home/components/tuRecorridoPanel/TuRecorridoPanel';
import type { ChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { JOURNEY_ACTIVE_CHAKRA_PRESET } from '@/features/home/presets/journeyActiveChakraPreset';
import type { HomeLayout } from '@/features/home/hooks/useHomeLayout';
import { useCaminoTheme } from '@/theme';
import type { ProgramId } from '@/theme/tokens/program-themes';

export type ChakraJourneySectionProps = {
  entries: ChakraCatalogEntry[];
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

const SYMBOL_ROW_HEIGHT = JOURNEY_ACTIVE_CHAKRA_PRESET.layout.symbolRowHeight;

export function ChakraJourneySection({
  entries,
  activeProgramId,
  onSelectProgram,
  journeyTileWidth,
  journeySymbolSizeActive,
  journeySymbolSizeInactive,
}: ChakraJourneySectionProps) {
  const { theme } = useCaminoTheme();
  const connectorY = SYMBOL_ROW_HEIGHT / 2;
  const railMinWidth = entries.length * journeyTileWidth + (entries.length - 1) * 6;

  return (
    <TuRecorridoPanel fullBleed style={styles.card}>
      <View style={styles.headerRow}>
        <CaminoText variant="editorialTitle" style={styles.headerTitle}>
          Tu recorrido
        </CaminoText>
        <CaminoText variant="caption" color="textSecondary" style={styles.headerMeta}>
          7 programas · 21 días por chakra
        </CaminoText>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.rail,
          { minWidth: railMinWidth, paddingRight: theme.spacing.lg },
        ]}>
        <View
          pointerEvents="none"
          style={[
            styles.connector,
            {
              top: connectorY,
              left: journeyTileWidth * 0.5,
              width: railMinWidth - journeyTileWidth,
              backgroundColor: theme.colors.borderHairline,
            },
          ]}
        />
        {entries.map((entry) => {
          const active = entry.id === activeProgramId;
          const symbolSize = active ? journeySymbolSizeActive : journeySymbolSizeInactive;

          return (
            <Pressable
              key={entry.id}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`${entry.name}, ${entry.essence}`}
              onPress={() => onSelectProgram(entry.id)}
              style={[styles.tile, { width: journeyTileWidth, zIndex: active ? 2 : 1 }]}>
              <View style={[styles.symbolRow, { height: SYMBOL_ROW_HEIGHT }]}>
                <ChakraJourneySymbol entry={entry} active={active} size={symbolSize} />
              </View>
              <CaminoText
                variant="caption"
                numberOfLines={2}
                style={{
                  marginTop: 4,
                  textAlign: 'center',
                  color: active ? entry.colors.accent : theme.colors.textSecondary,
                  fontWeight: active ? '600' : '400',
                  lineHeight: 14,
                  minHeight: 28,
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
    </TuRecorridoPanel>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 4,
  },
  headerTitle: {
    flexShrink: 0,
  },
  headerMeta: {
    textAlign: 'left',
  },
  rail: {
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 4,
    paddingRight: 8,
    position: 'relative',
  },
  connector: {
    position: 'absolute',
    height: 1,
    opacity: 0.55,
    zIndex: 0,
  },
  tile: {
    alignItems: 'center',
    zIndex: 1,
  },
  symbolRow: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
});