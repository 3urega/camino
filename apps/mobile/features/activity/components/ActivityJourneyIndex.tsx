import { Pressable, StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import {
  groupJourneyStepsByPhase,
  journeyStepStatus,
  journeyStepStatusLabel,
  type JourneyStep,
} from '@/features/activity/lib/journeySteps';
import { useCaminoTheme } from '@/theme';

export type ActivityJourneyIndexProps = {
  steps: JourneyStep[];
  currentIndex: number;
  onSelect: (index: number) => void;
};

export function ActivityJourneyIndex({
  steps,
  currentIndex,
  onSelect,
}: ActivityJourneyIndexProps) {
  const { theme } = useCaminoTheme();
  const sections = groupJourneyStepsByPhase(steps);

  return (
    <CaminoSurface bordered>
      <CaminoStack gap="sm">
        <CaminoText variant="label">Índice de la jornada</CaminoText>
        <CaminoText variant="caption" color="textSecondary">
          Puedes abrir cualquier paso. No hace falta completar uno para ver otro.
        </CaminoText>
        <CaminoStack gap="md">
          {sections.map((section) => (
            <CaminoStack key={section.phase} gap="xs">
              <CaminoText variant="label" color="textSecondary">
                {section.label}
              </CaminoText>
              {section.steps.map((step) => {
                const stepIndex = steps.findIndex((s) => s.id === step.id);
                const status = journeyStepStatus(stepIndex, currentIndex);
                const selected = status === 'current';
                return (
                  <Pressable
                    key={step.id}
                    onPress={() => onSelect(stepIndex)}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    accessibilityLabel={`Paso ${step.position}: ${step.title}. ${journeyStepStatusLabel(status)}`}
                    style={({ pressed }) => [
                      styles.item,
                      {
                        borderColor: selected
                          ? theme.colors.accent
                          : theme.colors.borderHairline,
                        backgroundColor: selected
                          ? theme.colors.accentMuted
                          : theme.colors.surfaceMuted,
                        opacity: pressed ? 0.88 : 1,
                      },
                    ]}>
                    <View style={styles.itemText}>
                      <CaminoText variant="label" color={selected ? 'accent' : 'text'}>
                        {`${step.position}. ${step.title}`}
                      </CaminoText>
                      <CaminoText
                        variant="caption"
                        color={selected ? 'accent' : 'textMuted'}>
                        {journeyStepStatusLabel(status)}
                      </CaminoText>
                    </View>
                  </Pressable>
                );
              })}
            </CaminoStack>
          ))}
        </CaminoStack>
      </CaminoStack>
    </CaminoSurface>
  );
}

const styles = StyleSheet.create({
  item: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  itemText: {
    gap: 2,
  },
});