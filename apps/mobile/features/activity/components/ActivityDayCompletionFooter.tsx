import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoText } from '@/components/ui/CaminoText';
import { useDayCompletionToggle } from '@/features/activity/hooks/useDayCompletionToggle';
import { useCaminoTheme } from '@/theme';

export type ActivityDayCompletionFooterProps = {
  programSlug: string;
  dayOrdinal: number;
};

/**
 * Sticky completion CTA — always visible on product activity (avoids buried scroll target).
 */
export function ActivityDayCompletionFooter({
  programSlug,
  dayOrdinal,
}: ActivityDayCompletionFooterProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useCaminoTheme();
  const { dayCompleted, hydrated, toggle } = useDayCompletionToggle(programSlug, dayOrdinal);

  if (!hydrated) {
    return null;
  }

  return (
    <View
      style={[
        styles.wrap,
        {
          paddingBottom: Math.max(insets.bottom, 12),
          borderTopColor: theme.colors.borderHairline,
          backgroundColor: theme.colors.backgroundElevated,
        },
      ]}>
      <CaminoText variant="caption" color="textSecondary" style={styles.hint}>
        {dayCompleted
          ? 'Día marcado como completado en este dispositivo.'
          : 'Marca el día cuando hayas hecho la práctica (no es automático).'}
      </CaminoText>
      <CaminoButton
        label={dayCompleted ? 'Día completado — desmarcar' : 'Marcar día como completado'}
        variant={dayCompleted ? 'secondary' : 'primary'}
        onPress={() => void toggle()}
        accessibilityLabel={
          dayCompleted ? 'Desmarcar día completado' : 'Marcar día como completado'
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  hint: {
    textAlign: 'center',
    lineHeight: 18,
  },
});