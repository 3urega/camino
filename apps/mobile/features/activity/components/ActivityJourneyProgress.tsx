import { StyleSheet, View } from 'react-native';

import { CaminoText } from '@/components/ui/CaminoText';
import { progressRatio } from '@/features/activity/lib/journeyUiDerivations';
import { useCaminoTheme } from '@/theme';

export type ActivityJourneyProgressProps = {
  currentIndex: number;
  totalSteps: number;
};

export function ActivityJourneyProgress({
  currentIndex,
  totalSteps,
}: ActivityJourneyProgressProps) {
  const { theme } = useCaminoTheme();
  const ratio = progressRatio(currentIndex, totalSteps);
  const position = totalSteps > 0 ? currentIndex + 1 : 0;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{
        min: 0,
        max: totalSteps,
        now: position,
        text: `Paso ${position} de ${totalSteps}`,
      }}>
      <CaminoText variant="caption" color="textSecondary">
        {`PASO ${position} DE ${totalSteps}`}
      </CaminoText>
      <View
        style={[
          styles.track,
          { backgroundColor: theme.colors.surfaceMuted, marginTop: theme.spacing.xs },
        ]}>
        <View
          style={[
            styles.fill,
            {
              backgroundColor: theme.colors.accent,
              width: `${Math.round(ratio * 100)}%`,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 999,
  },
});