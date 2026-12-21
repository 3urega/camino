import { StyleSheet } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import type { JourneyOrientationSection } from '@/features/activity/lib/journeyPhases';

export type ActivityOrientationSectionsProps = {
  sections: JourneyOrientationSection[];
};

export function ActivityOrientationSections({ sections }: ActivityOrientationSectionsProps) {
  const visible = sections.filter((s) => s.body.trim().length > 0);
  if (visible.length === 0) {
    return (
      <CaminoText variant="body" color="textSecondary">
        Sin contenido de orientación para esta jornada.
      </CaminoText>
    );
  }

  return (
    <CaminoStack gap="md">
      {visible.map((section) => (
        <CaminoStack key={section.heading} gap="xs">
          <CaminoText variant="subtitle">{section.heading}</CaminoText>
          <CaminoText variant="body" color="textSecondary" style={styles.body}>
            {section.body.trim()}
          </CaminoText>
        </CaminoStack>
      ))}
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  body: {
    lineHeight: 22,
  },
});