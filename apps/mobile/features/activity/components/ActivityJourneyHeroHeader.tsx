import { Image, StyleSheet, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { getChakraCatalogEntry, isProgramId } from '@/features/home/catalog/chakraCatalog';
import { useCaminoTheme } from '@/theme';

export type ActivityJourneyHeroHeaderProps = {
  programSlug: string;
  dayOrdinal: number;
  dayTitle: string;
};

function programEyebrow(programSlug: string, dayOrdinal: number): string {
  const entry = isProgramId(programSlug) ? getChakraCatalogEntry(programSlug) : null;
  const name = entry?.name ?? programSlug.toUpperCase();
  const day = String(dayOrdinal).padStart(2, '0');
  return `${name.toUpperCase()} · DÍA ${day}`;
}

export function ActivityJourneyHeroHeader({
  programSlug,
  dayOrdinal,
  dayTitle,
}: ActivityJourneyHeroHeaderProps) {
  const { theme } = useCaminoTheme();
  const entry = isProgramId(programSlug) ? getChakraCatalogEntry(programSlug) : null;
  const hero = entry?.illustration.heroSource;

  return (
    <CaminoStack gap="sm" style={styles.wrap}>
      <View style={[styles.scrim, { backgroundColor: theme.colors.surfaceGlass }]} />
      <CaminoStack gap="xs" style={styles.copy}>
        <CaminoText variant="caption" color="textSecondary">
          {programEyebrow(programSlug, dayOrdinal)}
        </CaminoText>
        {hero ? (
          <Image
            source={hero}
            style={styles.emblem}
            resizeMode="contain"
            accessibilityIgnoresInvertColors
          />
        ) : null}
        <CaminoText variant="editorialTitle">{dayTitle}</CaminoText>
        {entry?.essence ? (
          <CaminoText variant="body" color="textSecondary">
            {entry.essence}
          </CaminoText>
        ) : null}
      </CaminoStack>
    </CaminoStack>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
    borderRadius: 16,
    overflow: 'hidden',
    paddingVertical: 8,
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    opacity: 0.35,
  },
  copy: {
    paddingHorizontal: 4,
  },
  emblem: {
    width: 56,
    height: 56,
    alignSelf: 'center',
    opacity: 0.92,
  },
});