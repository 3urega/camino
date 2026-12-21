import { Pressable, StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { useCaminoTheme } from '@/theme';

export type ActivityJourneyNavProps = {
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

export function ActivityJourneyNav({
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
}: ActivityJourneyNavProps) {
  const { theme } = useCaminoTheme();

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onPrevious}
        disabled={!canGoPrevious}
        accessibilityRole="button"
        accessibilityLabel="Paso anterior"
        accessibilityState={{ disabled: !canGoPrevious }}
        style={({ pressed }) => [
          styles.button,
          styles.buttonPrevious,
          {
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surfaceMuted,
            opacity: !canGoPrevious ? 0.45 : pressed ? 0.85 : 1,
          },
        ]}>
        <CaminoText variant="button" color="text">
          Anterior
        </CaminoText>
      </Pressable>
      <Pressable
        onPress={onNext}
        disabled={!canGoNext}
        accessibilityRole="button"
        accessibilityLabel="Paso siguiente"
        accessibilityState={{ disabled: !canGoNext }}
        style={({ pressed }) => [
          styles.button,
          styles.buttonNext,
          {
            borderColor: theme.colors.accent,
            backgroundColor: theme.colors.accent,
            opacity: !canGoNext ? 0.45 : pressed ? 0.85 : 1,
          },
        ]}>
        <CaminoText variant="button" color="onAccent">
          Siguiente
        </CaminoText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  buttonPrevious: {
    flex: 0.9,
  },
  buttonNext: {
    flex: 1.1,
  },
});
