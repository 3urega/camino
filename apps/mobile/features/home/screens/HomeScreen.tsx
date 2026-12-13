import { Link, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { ChakraJourneySection } from '@/features/home/components/ChakraJourneySection';
import { GrowthDimensionsSection } from '@/features/home/components/GrowthDimensionsSection';
import { HomeHeaderSection } from '@/features/home/components/HomeHeaderSection';
import { HomeHeroSection } from '@/features/home/components/HomeHeroSection';
import { PracticeTodayCard } from '@/features/home/components/PracticeTodayCard';
import { resolveChakraHeroSource } from '@/features/home/assets/resolveChakraHeroSource';
import { useHomeActiveProgram } from '@/features/home/hooks/useHomeActiveProgram';
import { useCaminoTheme } from '@/theme';

export type HomeScreenProps = {
  /** Extra bottom padding when embedded in design preview (no product tab bar). */
  extraBottomPadding?: number;
};

export function HomeScreen({ extraBottomPadding = 0 }: HomeScreenProps) {
  const { theme } = useCaminoTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const glowBoost = useSharedValue(0);
  const { activeProgramId, selectProgram } = useHomeActiveProgram();

  const heroSource = resolveChakraHeroSource(activeProgramId);

  const bumpGlow = (on: boolean) => {
    glowBoost.value = withSpring(on ? 1 : 0, { damping: 16, stiffness: 180 });
  };

  const onContinue = () => {
    if (activeProgramId === 'muladhara') {
      router.push('/fundamentals');
      return;
    }
    router.push('/mi-camino');
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Link href="/modal" asChild>
        <Pressable
          accessibilityLabel="Información y desarrollo"
          style={[styles.infoButton, { top: insets.top + 8 }]}>
          {({ pressed }) => (
            <SymbolView
              name={{ ios: 'info.circle', android: 'info', web: 'info' }}
              size={22}
              tintColor={theme.colors.textSecondary}
              style={{ opacity: pressed ? 0.5 : 1 }}
            />
          )}
        </Pressable>
      </Link>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + theme.spacing.lg,
            paddingBottom: insets.bottom + theme.spacing['2xl'] + extraBottomPadding,
          },
        ]}>
        <CaminoStack gap="lg">
          <HomeHeaderSection />
          <HomeHeroSection
            programId={activeProgramId}
            heroSource={heroSource}
            glowBoost={glowBoost}
            onContinuePress={onContinue}
            onContinuePressIn={() => bumpGlow(true)}
            onContinuePressOut={() => bumpGlow(false)}
          />
          <PracticeTodayCard programId={activeProgramId} />
          <ChakraJourneySection
            activeProgramId={activeProgramId}
            onSelectProgram={(id) => void selectProgram(id)}
          />
          <GrowthDimensionsSection />
        </CaminoStack>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
  },
  infoButton: {
    position: 'absolute',
    right: 16,
    zIndex: 10,
    padding: 8,
  },
});