import type { EditorialDayModality } from '@camino/contracts';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { modalityChipLabel } from '@/features/activity/lib/modalityOrder';
import { useCaminoTheme } from '@/theme';

export type ActivityModalityPickerProps = {
  modalities: EditorialDayModality[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
};

export function ActivityModalityPicker({
  modalities,
  selectedSlug,
  onSelect,
}: ActivityModalityPickerProps) {
  const { theme } = useCaminoTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}>
      {modalities.map((modality) => {
        const selected = modality.slug === selectedSlug;
        return (
          <Pressable
            key={modality.slug}
            onPress={() => onSelect(modality.slug)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={({ pressed }) => [
              styles.chip,
              {
                borderColor: selected ? theme.colors.accent : theme.colors.border,
                backgroundColor: selected
                  ? theme.colors.accentMuted
                  : theme.colors.surfaceMuted,
                opacity: pressed ? 0.85 : 1,
              },
            ]}>
            <CaminoText
              variant="label"
              color={selected ? 'accent' : 'textSecondary'}
              numberOfLines={1}>
              {modalityChipLabel(modality)}
            </CaminoText>
          </Pressable>
        );
      })}
      <View style={{ width: theme.spacing.xs }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
});