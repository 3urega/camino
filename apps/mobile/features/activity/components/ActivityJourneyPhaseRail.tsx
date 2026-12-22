import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { EnergyOrbIconAura } from '@/visuals/energy-orb';

import { CaminoText } from '@/components/ui/CaminoText';
import { JOURNEY_PHASE_LABEL, type JourneyPhase } from '@/features/activity/lib/journeyPhases';
import {
  journeyPhasePresentation,
  phaseAccentColor,
} from '@/features/activity/lib/journeyPhasePresentation';
import {
  firstStepIndexForPhase,
  orderedVisiblePhases,
} from '@/features/activity/lib/journeyUiDerivations';
import type { JourneyStep } from '@/features/activity/lib/journeySteps';
import { useCaminoTheme } from '@/theme';

export type ActivityJourneyPhaseRailProps = {
  programSlug: string;
  steps: JourneyStep[];
  currentIndex: number;
  onSelectPhase: (stepIndex: number) => void;
  reduceMotion?: boolean;
};

export function ActivityJourneyPhaseRail({
  programSlug,
  steps,
  currentIndex,
  onSelectPhase,
  reduceMotion = false,
}: ActivityJourneyPhaseRailProps) {
  const { theme } = useCaminoTheme();
  const phases = orderedVisiblePhases(steps);
  const currentPhase = steps[currentIndex]?.phase;

  return (
    <View style={styles.row} accessibilityRole="tablist">
      {phases.map((phase, index) => {
        const active = phase === currentPhase;
        const meta = journeyPhasePresentation(phase);
        const tint = phaseAccentColor(programSlug, phase);
        const stepIndex = firstStepIndexForPhase(steps, phase);

        return (
          <View key={phase} style={styles.slot}>
            {index > 0 ? (
              <View
                style={[styles.connector, { backgroundColor: theme.colors.borderHairline }]}
              />
            ) : null}
            <Pressable
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`Fase ${JOURNEY_PHASE_LABEL[phase]}`}
              disabled={stepIndex === null}
              onPress={() => {
                if (stepIndex !== null) onSelectPhase(stepIndex);
              }}
              style={({ pressed }) => [
                styles.phaseTap,
                { opacity: pressed ? 0.88 : 1 },
              ]}>
              <View style={styles.iconStack}>
                {active && Platform.OS !== 'web' ? (
                  <EnergyOrbIconAura reduceMotion={reduceMotion} />
                ) : null}
                <View
                  style={[
                    styles.iconWrap,
                    {
                      borderColor: active ? theme.colors.accent : theme.colors.borderHairline,
                      backgroundColor: active
                        ? theme.colors.accentMuted
                        : theme.colors.surfaceMuted,
                    },
                  ]}>
                  <MaterialCommunityIcons
                    name={meta.icon}
                    size={20}
                    color={active ? theme.colors.accent : tint}
                  />
                </View>
              </View>
              <CaminoText
                variant="caption"
                color={active ? 'accent' : 'textMuted'}
                style={styles.label}>
                {JOURNEY_PHASE_LABEL[phase]}
              </CaminoText>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  slot: {
    flex: 1,
    alignItems: 'center',
    position: 'relative',
  },
  connector: {
    position: 'absolute',
    left: -12,
    top: 18,
    width: 24,
    height: StyleSheet.hairlineWidth,
  },
  phaseTap: {
    alignItems: 'center',
    gap: 4,
    minWidth: 56,
  },
  iconStack: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
  },
});