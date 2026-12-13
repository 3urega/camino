import { Image, Pressable, ScrollView, View } from 'react-native';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { ChakraProgramIcon } from '@/components/ui/ChakraProgramIcon';
import { CHAKRA_CATALOG } from '@/features/home/catalog/chakraCatalog';
import { useCaminoTheme } from '@/theme';
import type { ProgramId } from '@/theme/tokens/program-themes';

export type ChakraJourneySectionProps = {
  activeProgramId: ProgramId;
  onSelectProgram: (id: ProgramId) => void;
};

export function ChakraJourneySection({
  activeProgramId,
  onSelectProgram,
}: ChakraJourneySectionProps) {
  const { theme } = useCaminoTheme();

  return (
    <CaminoStack gap="sm">
      <CaminoText variant="subtitle">Siete programas</CaminoText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: theme.spacing.md, paddingVertical: 4 }}>
        {CHAKRA_CATALOG.map((entry) => {
          const active = entry.id === activeProgramId;
          const hasArt = entry.illustration.availability === 'available';

          return (
            <Pressable
              key={entry.id}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={entry.name}
              onPress={() => onSelectProgram(entry.id)}
              style={{ alignItems: 'center', width: 72 }}>
              {hasArt && entry.illustration.heroSource ? (
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 28,
                    overflow: 'hidden',
                    opacity: active ? 1 : 0.65,
                    borderWidth: active ? 2 : 0,
                    borderColor: theme.colors.borderHairline,
                  }}>
                  <Image
                    source={entry.illustration.heroSource}
                    style={{ width: 56, height: 56 }}
                    resizeMode="cover"
                  />
                </View>
              ) : (
                <ChakraProgramIcon programId={entry.id} active={active} size="md" />
              )}
              <CaminoText variant="caption" style={{ marginTop: 6, textAlign: 'center' }}>
                {entry.name}
              </CaminoText>
            </Pressable>
          );
        })}
      </ScrollView>
    </CaminoStack>
  );
}