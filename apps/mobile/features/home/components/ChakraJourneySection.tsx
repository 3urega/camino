import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { ChakraProgramIcon } from '@/components/ui/ChakraProgramIcon';
import { CHAKRA_CATALOG } from '@/features/home/catalog/chakraCatalog';
import { useCaminoTheme } from '@/theme';
import type { ProgramId } from '@/theme/tokens/program-themes';

export type ChakraJourneySectionProps = {
  activeProgramId: ProgramId;
  onSelectProgram: (id: ProgramId) => void;
};

function essenceShort(essence: string): string {
  const token = essence.split(' ')[0];
  return token.charAt(0).toUpperCase() + token.slice(1);
}

export function ChakraJourneySection({
  activeProgramId,
  onSelectProgram,
}: ChakraJourneySectionProps) {
  const { theme } = useCaminoTheme();

  return (
    <CaminoSurface glass bordered style={styles.card}>
      <View style={styles.headerRow}>
        <CaminoText variant="editorialTitle">Tu recorrido</CaminoText>
        <CaminoText variant="caption" color="textSecondary" style={styles.headerMeta}>
          7 programas · 21 días por chakra
        </CaminoText>
      </View>

      <View style={[styles.timeline, { backgroundColor: theme.colors.borderHairline }]} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.rail}>
        {CHAKRA_CATALOG.map((entry) => {
          const active = entry.id === activeProgramId;

          return (
            <Pressable
              key={entry.id}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`${entry.name}, ${entry.essence}`}
              onPress={() => onSelectProgram(entry.id)}
              style={styles.tile}>
              <View
                style={[
                  styles.iconWrap,
                  active && {
                    borderColor: entry.colors.accent,
                    shadowColor: entry.colors.glow,
                    shadowOpacity: 0.9,
                    shadowRadius: 12,
                  },
                ]}>
                <ChakraProgramIcon programId={entry.id} active={active} size={active ? 'md' : 'sm'} />
              </View>
              <CaminoText
                variant="caption"
                style={{
                  marginTop: 8,
                  textAlign: 'center',
                  color: active ? entry.colors.accent : theme.colors.textSecondary,
                  fontWeight: active ? '600' : '400',
                }}>
                {entry.name}
              </CaminoText>
              <CaminoText
                variant="caption"
                color="textMuted"
                style={{ marginTop: 2, textAlign: 'center', fontSize: 10 }}>
                {essenceShort(entry.essence)}
              </CaminoText>
            </Pressable>
          );
        })}
      </ScrollView>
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
  timeline: {
    height: 1,
    opacity: 0.5,
    marginBottom: 4,
  },
  rail: {
    gap: 8,
    paddingVertical: 4,
    paddingRight: 4,
  },
  tile: {
    alignItems: 'center',
    width: 72,
  },
  iconWrap: {
    borderRadius: 999,
    borderWidth: 2,
    borderColor: 'transparent',
    padding: 2,
  },
});