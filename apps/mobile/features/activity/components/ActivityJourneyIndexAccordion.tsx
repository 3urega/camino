import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useState } from 'react';
import { LayoutAnimation, Platform, Pressable, StyleSheet, UIManager, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import {
  journeyStepStatus,
  journeyStepStatusLabel,
  type JourneyStep,
} from '@/features/activity/lib/journeySteps';
import { journeyPhasePresentation, phaseAccentColor } from '@/features/activity/lib/journeyPhasePresentation';
import {
  defaultExpandedPhases,
  journeyPhaseSections,
} from '@/features/activity/lib/journeyUiDerivations';
import type { JourneyPhase } from '@/features/activity/lib/journeyPhases';
import { useCaminoTheme } from '@/theme';

export type ActivityJourneyIndexAccordionProps = {
  programSlug: string;
  steps: JourneyStep[];
  currentIndex: number;
  onSelectStep: (index: number) => void;
  reduceMotion?: boolean;
};

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export function ActivityJourneyIndexAccordion({
  programSlug,
  steps,
  currentIndex,
  onSelectStep,
  reduceMotion = false,
}: ActivityJourneyIndexAccordionProps) {
  const { theme } = useCaminoTheme();
  const sections = journeyPhaseSections(steps);
  const [expanded, setExpanded] = useState<Set<JourneyPhase>>(() =>
    defaultExpandedPhases(steps, currentIndex),
  );

  useEffect(() => {
    setExpanded(defaultExpandedPhases(steps, currentIndex));
  }, [steps, currentIndex]);

  const toggle = (phase: JourneyPhase) => {
    if (!reduceMotion) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    }
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(phase)) next.delete(phase);
      else next.add(phase);
      return next;
    });
  };

  return (
    <CaminoStack gap="sm">
      {sections.map((section) => {
        const isOpen = expanded.has(section.phase);
        const meta = journeyPhasePresentation(section.phase);
        const tint = phaseAccentColor(programSlug, section.phase);

        return (
          <CaminoSurface key={section.phase} bordered muted>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              accessibilityLabel={`${section.label}, ${section.steps.length} pasos`}
              onPress={() => toggle(section.phase)}
              style={styles.header}>
              <View style={[styles.accent, { backgroundColor: tint }]} />
              <MaterialCommunityIcons name={meta.icon} size={20} color={tint} />
              <CaminoStack gap="xs" style={styles.headerText}>
                <CaminoText variant="label">{section.label}</CaminoText>
                <CaminoText variant="caption" color="textSecondary">
                  {`${section.steps.length} pasos`}
                </CaminoText>
              </CaminoStack>
              <MaterialCommunityIcons
                name={isOpen ? 'chevron-up' : 'chevron-down'}
                size={22}
                color={theme.colors.textMuted}
              />
            </Pressable>
            {isOpen ? (
              <CaminoStack gap="xs" style={styles.stepList}>
                {section.steps.map((step) => {
                  const stepIndex = steps.findIndex((s) => s.id === step.id);
                  const status = journeyStepStatus(stepIndex, currentIndex);
                  const selected = status === 'current';
                  return (
                    <Pressable
                      key={step.id}
                      onPress={() => onSelectStep(stepIndex)}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      accessibilityLabel={`Paso ${step.position}: ${step.title}. ${journeyStepStatusLabel(status)}`}
                      style={({ pressed }) => [
                        styles.step,
                        {
                          borderColor: selected
                            ? theme.colors.accent
                            : theme.colors.borderHairline,
                          backgroundColor: selected
                            ? theme.colors.accentMuted
                            : theme.colors.surface,
                          opacity: pressed ? 0.9 : 1,
                        },
                      ]}>
                      <CaminoText variant="label" color={selected ? 'accent' : 'textMuted'}>
                        {String(step.position)}
                      </CaminoText>
                      <CaminoStack gap="xs" style={styles.stepText}>
                        <CaminoText variant="label" color={selected ? 'accent' : 'text'}>
                          {step.title}
                        </CaminoText>
                        <CaminoText variant="caption" color="textMuted">
                          {journeyStepStatusLabel(status)}
                        </CaminoText>
                      </CaminoStack>
                    </Pressable>
                  );
                })}
              </CaminoStack>
            ) : null}
          </CaminoSurface>
        );
      })}
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
  },
  accent: {
    width: 4,
    alignSelf: 'stretch',
    borderRadius: 2,
    marginRight: 2,
  },
  headerText: {
    flex: 1,
  },
  stepList: {
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
  },
  stepText: {
    flex: 1,
  },
});