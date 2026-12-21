import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pressable, StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import { JOURNEY_PHASE_LABEL } from '@/features/activity/lib/journeyPhases';
import {
  journeyPhasePresentation,
  phaseAccentColor,
} from '@/features/activity/lib/journeyPhasePresentation';
import {
  firstStepIndexForPhase,
  journeyPhaseSections,
  phaseNavigationStatus,
  phaseStatusHint,
} from '@/features/activity/lib/journeyUiDerivations';
import type { JourneyStep } from '@/features/activity/lib/journeySteps';
import { useCaminoTheme } from '@/theme';

export type ActivityJourneyOverviewProps = {
  programSlug: string;
  steps: JourneyStep[];
  currentIndex: number;
  onSelectPhase: (stepIndex: number) => void;
};

export function ActivityJourneyOverview({
  programSlug,
  steps,
  currentIndex,
  onSelectPhase,
}: ActivityJourneyOverviewProps) {
  const { theme } = useCaminoTheme();
  const sections = journeyPhaseSections(steps);

  return (
    <CaminoStack gap="sm">
      {sections.map((section) => {
        const status = phaseNavigationStatus(steps, currentIndex, section.phase);
        const active = status === 'current';
        const meta = journeyPhasePresentation(section.phase);
        const tint = phaseAccentColor(programSlug, section.phase);
        const hint = phaseStatusHint(status, steps, section.phase, currentIndex);
        const stepIndex = firstStepIndexForPhase(steps, section.phase);

        return (
          <Pressable
            key={section.phase}
            accessibilityRole="button"
            accessibilityLabel={`${section.label}, ${section.steps.length} pasos, ${hint}`}
            onPress={() => {
              if (stepIndex !== null) onSelectPhase(stepIndex);
            }}>
            <CaminoSurface
              bordered
              glass={active}
              style={[
                styles.card,
                active
                  ? { borderColor: theme.colors.accent, backgroundColor: theme.colors.accentMuted }
                  : null,
              ]}>
              <View style={[styles.accentBar, { backgroundColor: tint }]} />
              <View style={styles.cardBody}>
                <View style={styles.iconRow}>
                  <MaterialCommunityIcons name={meta.icon} size={22} color={tint} />
                  <CaminoStack gap="xs" style={styles.textBlock}>
                    <CaminoText variant="label" color={active ? 'accent' : 'text'}>
                      {JOURNEY_PHASE_LABEL[section.phase]}
                    </CaminoText>
                    <CaminoText variant="caption" color="textSecondary">
                      {meta.overviewLine}
                    </CaminoText>
                  </CaminoStack>
                  <CaminoStack gap="xs" style={styles.meta}>
                    <CaminoText variant="caption" color="textMuted">
                      {`${section.steps.length} pasos`}
                    </CaminoText>
                    <CaminoText variant="caption" color={active ? 'accent' : 'textSecondary'}>
                      {hint}
                    </CaminoText>
                  </CaminoStack>
                </View>
              </View>
            </CaminoSurface>
          </Pressable>
        );
      })}
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  cardBody: {
    paddingLeft: 12,
    paddingVertical: 12,
    paddingRight: 12,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  textBlock: {
    flex: 1,
  },
  meta: {
    alignItems: 'flex-end',
    minWidth: 88,
  },
});