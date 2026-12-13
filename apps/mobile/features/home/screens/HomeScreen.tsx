import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { ChakraJourneySection } from '@/features/home/components/ChakraJourneySection';
import { GrowthDimensionsSection } from '@/features/home/components/GrowthDimensionsSection';
import { HomeHeroSection } from '@/features/home/components/HomeHeroSection';
import { PracticeTodayCard } from '@/features/home/components/PracticeTodayCard';
import { resolveChakraBackgroundSource } from '@/features/home/assets/resolveChakraBackgroundSource';
import { resolveChakraHeroSource } from '@/features/home/assets/resolveChakraHeroSource';
import { useHomeLayout } from '@/features/home/hooks/useHomeLayout';
import { useHomeActiveProgram } from '@/features/home/hooks/useHomeActiveProgram';
import { useCaminoTheme } from '@/theme';

export type HomeScreenProps = {
  /** Extra bottom padding when embedded in design preview (no product tab bar). */
  extraBottomPadding?: number;
};

export function HomeScreen({ extraBottomPadding = 0 }: HomeScreenProps) {
  const { theme } = useCaminoTheme();
  const insets = useSafeAreaInsets();
  const layout = useHomeLayout();
  const router = useRouter();
  const glowBoost = useSharedValue(0);
  const { activeProgramId, selectProgram } = useHomeActiveProgram();

  const heroSource = resolveChakraHeroSource(activeProgramId);
  const backgroundSource = resolveChakraBackgroundSource(activeProgramId);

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

  const infoButtonStyle = StyleSheet.flatten([
    styles.infoButton,
    { top: insets.top + 8 },
  ]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Pressable
        accessibilityLabel="Información y desarrollo"
        accessibilityRole="button"
        style={infoButtonStyle}
        onPress={() => router.push('/modal')}>
        {({ pressed }) => (
          <SymbolView
            name={{ ios: 'info.circle', android: 'info', web: 'info' }}
            size={22}
            tintColor={theme.colors.textSecondary}
            style={{ opacity: pressed ? 0.5 : 1 }}
          />
        )}
      </Pressable>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: insets.bottom + theme.spacing['2xl'] + extraBottomPadding,
        }}
        showsVerticalScrollIndicator={false}>
        <HomeHeroSection
          programId={activeProgramId}
          heroSource={backgroundSource ? null : heroSource}
          backgroundSource={backgroundSource}
          topInset={insets.top}
          glowBoost={backgroundSource ? undefined : glowBoost}
          onContinuePress={onContinue}
          onContinuePressIn={() => bumpGlow(true)}
          onContinuePressOut={() => bumpGlow(false)}
        />

        <View
          style={[
            styles.body,
            {
              paddingHorizontal: layout.gutter,
              maxWidth: layout.contentMaxWidth,
              alignSelf: 'center',
              width: '100%',
              marginTop: backgroundSource ? -112 : 4,
              zIndex: 3,
            },
          ]}>
          <CaminoStack gap="lg" style={{ paddingTop: 0 }}>
            <ChakraJourneySection
              activeProgramId={activeProgramId}
              onSelectProgram={(id) => void selectProgram(id)}
            />
            <PracticeTodayCard programId={activeProgramId} onOpenPractice={onContinue} />
            <GrowthDimensionsSection />
          </CaminoStack>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {},
  infoButton: {
    position: 'absolute',
    right: 16,
    zIndex: 10,
    padding: 8,
  },
});