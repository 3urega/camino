import { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { ActivityJourneyIndexAccordion } from '@/features/activity/components/ActivityJourneyIndexAccordion';
import { ActivityJourneyOverview } from '@/features/activity/components/ActivityJourneyOverview';
import { visiblePhaseCount } from '@/features/activity/lib/journeyUiDerivations';
import type { JourneyStep } from '@/features/activity/lib/journeySteps';
import { useCaminoTheme } from '@/theme';

export type JourneyModalTab = 'overview' | 'index';

export type ActivityJourneyModalProps = {
  visible: boolean;
  programSlug: string;
  steps: JourneyStep[];
  currentIndex: number;
  initialTab?: JourneyModalTab;
  reduceMotion?: boolean;
  onClose: () => void;
  onSelectStep: (index: number) => void;
  onContinue: () => void;
};

export function ActivityJourneyModal({
  visible,
  programSlug,
  steps,
  currentIndex,
  initialTab = 'overview',
  reduceMotion,
  onClose,
  onSelectStep,
  onContinue,
}: ActivityJourneyModalProps) {
  const { theme } = useCaminoTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [tab, setTab] = useState<JourneyModalTab>(initialTab);
  const phases = visiblePhaseCount(steps);

  const contentMaxWidth = width >= 768 ? 560 : undefined;

  const headerSubtitle = useMemo(() => {
    if (tab === 'index') {
      return `${steps.length} pasos en ${phases} fases`;
    }
    return `${phases} fases · ${steps.length} pasos`;
  }, [phases, steps.length, tab]);

  const pickStep = (index: number) => {
    onSelectStep(index);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType={reduceMotion ? 'none' : 'slide'}
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <View
        style={[
          styles.root,
          {
            backgroundColor: theme.colors.background,
            paddingTop: insets.top + 8,
            paddingBottom: insets.bottom + 12,
          },
        ]}>
        <View style={[styles.inner, contentMaxWidth ? { maxWidth: contentMaxWidth, alignSelf: 'center', width: '100%' } : null]}>
          <View style={styles.topBar}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Cerrar recorrido"
              onPress={onClose}
              hitSlop={12}>
              <CaminoText variant="label" color="accent">
                Cerrar
              </CaminoText>
            </Pressable>
          </View>

          <CaminoStack gap="xs" style={{ paddingHorizontal: 20 }}>
            <CaminoText variant="editorialTitle">
              {tab === 'index' ? 'Índice de la jornada' : 'Recorrido del día'}
            </CaminoText>
            <CaminoText variant="caption" color="textSecondary">
              {headerSubtitle}
            </CaminoText>
          </CaminoStack>

          <View style={[styles.tabs, { borderColor: theme.colors.borderHairline }]}>
            <TabButton
              label="Recorrido"
              selected={tab === 'overview'}
              onPress={() => setTab('overview')}
            />
            <TabButton
              label="Índice"
              selected={tab === 'index'}
              onPress={() => setTab('index')}
            />
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24, gap: 16 }}>
            {tab === 'overview' ? (
              <ActivityJourneyOverview
                programSlug={programSlug}
                steps={steps}
                currentIndex={currentIndex}
                onSelectPhase={pickStep}
              />
            ) : (
              <ActivityJourneyIndexAccordion
                programSlug={programSlug}
                steps={steps}
                currentIndex={currentIndex}
                onSelectStep={pickStep}
                reduceMotion={reduceMotion}
              />
            )}
          </ScrollView>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continuar el recorrido en el paso actual"
            onPress={() => {
              onContinue();
              onClose();
            }}
            style={({ pressed }) => [
              styles.cta,
              {
                backgroundColor: theme.colors.accent,
                marginHorizontal: 20,
                opacity: pressed ? 0.9 : 1,
              },
            ]}>
            <CaminoText variant="button" color="onAccent">
              Continuar el recorrido
            </CaminoText>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function TabButton({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { theme } = useCaminoTheme();
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[
        styles.tab,
        selected
          ? { borderBottomColor: theme.colors.accent, borderBottomWidth: 2 }
          : { borderBottomColor: 'transparent', borderBottomWidth: 2 },
      ]}>
      <CaminoText variant="label" color={selected ? 'accent' : 'textSecondary'}>
        {label}
      </CaminoText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  inner: {
    flex: 1,
  },
  topBar: {
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  tabs: {
    flexDirection: 'row',
    marginTop: 16,
    marginHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  scroll: {
    flex: 1,
    marginTop: 12,
  },
  cta: {
    minHeight: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
});