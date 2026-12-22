import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { ChakraJourneySection } from '@/features/home/components/ChakraJourneySection';
import { GrowthDimensionsSection } from '@/features/home/components/GrowthDimensionsSection';
import { HomeFixedLowerBackdrop } from '@/features/home/components/HomeFixedLowerBackdrop';
import { HomeHeroSection } from '@/features/home/components/HomeHeroSection';
import { PracticeTodayCard } from '@/features/home/components/PracticeTodayCard';
import { resolveChakraBackgroundSource } from '@/features/home/assets/resolveChakraBackgroundSource';
import { resolveChakraHeroSource } from '@/features/home/assets/resolveChakraHeroSource';
import { getChakraCatalogEntry } from '@/features/home/catalog/chakraCatalog';
import { useHomeLayout } from '@/features/home/hooks/useHomeLayout';
import { useHomeActiveProgram } from '@/features/home/hooks/useHomeActiveProgram';
import { useHomeJourneyCatalog } from '@/features/home/hooks/useHomeJourneyCatalog';
import { useHomeProgramSummary } from '@/features/home/hooks/useHomeProgramSummary';
import { loadActiveDayOrdinal } from '@/features/activity/lib/programDayProgressStore';
import {
  formatHomeActiveDayCaption,
  programHasEditorialApi,
  programIdToContentSlug,
} from '@/features/home/constants/suggestedDay';
import {
  productActivityHref,
  pushProductActivityDay,
} from '@/features/home/navigation/pushProductActivityDay';
import { useCaminoTheme } from '@/theme';

export type HomeScreenProps = {
  extraBottomPadding?: number;
};

export function HomeScreen({ extraBottomPadding = 0 }: HomeScreenProps) {
  const { theme } = useCaminoTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const glowBoost = useSharedValue(0);
  const { activeProgramId, selectProgram, hydrated } = useHomeActiveProgram();
  const { entries: journeyEntries } = useHomeJourneyCatalog();
  const programSummary = useHomeProgramSummary(activeProgramId, hydrated);
  const activeDayCaption =
    hydrated && programHasEditorialApi(activeProgramId)
      ? formatHomeActiveDayCaption(
          programSummary.suggestedOrdinal,
          programSummary.status === 'ready' ? programSummary.suggestedDayTitle : null,
        )
      : null;

  const heroSource = resolveChakraHeroSource(activeProgramId);
  const resolvedBackground = resolveChakraBackgroundSource(activeProgramId);
  const photoPlateAspect = getChakraCatalogEntry(activeProgramId).scene.photoPlateAspect;
  const layout = useHomeLayout(resolvedBackground ? photoPlateAspect : undefined);

  const bumpGlow = (on: boolean) => {
    glowBoost.value = withSpring(on ? 1 : 0, { damping: 16, stiffness: 180 });
  };

  const onContinue = () => {
    void (async () => {
      if (await pushProductActivityDay(router, activeProgramId)) {
        return;
      }
      router.push('/mi-camino');
    })();
  };

  const onOpenPractice = () => {
    void (async () => {
      if (await pushProductActivityDay(router, activeProgramId)) {
        return;
      }
      const ordinal = await loadActiveDayOrdinal(programIdToContentSlug(activeProgramId));
      router.push(productActivityHref(activeProgramId, ordinal));
    })();
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <HomeFixedLowerBackdrop programId={activeProgramId} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          paddingBottom:
            insets.bottom + layout.tabBarClearance + theme.spacing.xl + extraBottomPadding,
        }}
        showsVerticalScrollIndicator={false}>
        <HomeHeroSection
          programId={activeProgramId}
          heroSource={resolvedBackground ? null : heroSource}
          backgroundSource={resolvedBackground}
          activeDayCaption={activeDayCaption}
          topInset={insets.top}
          onDevInfoPress={() => router.push('/modal')}
          glowBoost={resolvedBackground ? undefined : glowBoost}
          onContinuePress={onContinue}
          onContinuePressIn={() => bumpGlow(true)}
          onContinuePressOut={() => bumpGlow(false)}
        />

        <View
          style={{
            width: '100%',
            marginTop: layout.sectionGap + layout.journeyOverlap,
            zIndex: 2,
          }}>
          <ChakraJourneySection
            entries={journeyEntries}
            activeProgramId={activeProgramId}
            onSelectProgram={(id) => void selectProgram(id)}
            journeyTileWidth={layout.journeyTileWidth}
            journeySymbolSizeActive={layout.journeySymbolSizeActive}
            journeySymbolSizeInactive={layout.journeySymbolSizeInactive}
          />
        </View>
        <View
          style={[
            styles.body,
            {
              paddingHorizontal: layout.gutter,
              maxWidth: layout.contentMaxWidth,
              alignSelf: 'center',
              width: '100%',
              zIndex: 2,
            },
          ]}>
          <CaminoStack gap="lg" style={{ paddingTop: theme.spacing.lg }}>
            <PracticeTodayCard programId={activeProgramId} onOpenPractice={onOpenPractice} />
            <GrowthDimensionsSection activeProgramId={activeProgramId} />
          </CaminoStack>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  body: {},
});