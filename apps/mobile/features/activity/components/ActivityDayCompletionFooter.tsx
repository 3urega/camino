import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import Animated, { FadeOut, SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoText } from '@/components/ui/CaminoText';
import {
  loadDayEngagement,
  saveDayEngagement,
} from '@/features/activity/lib/dayEngagementStore';
import { isOnLastStepOfClosePhase } from '@/features/activity/lib/journeyUiDerivations';
import type { JourneyStep } from '@/features/activity/lib/journeySteps';
import { closeJourneyDay } from '@/features/activity/lib/programDayProgressStore';
import { fetchEditorialProgram } from '@/lib/content-api';
import { useCaminoTheme } from '@/theme';

export type ActivityDayCompletionFooterProps = {
  programSlug: string;
  dayOrdinal: number;
  modalitySlug: string;
  steps: JourneyStep[];
  currentIndex: number;
};

/**
 * CTA de cierre de jornada: solo en la última ficha de la fase «Cerrar».
 */
export function ActivityDayCompletionFooter({
  programSlug,
  dayOrdinal,
  modalitySlug,
  steps,
  currentIndex,
}: ActivityDayCompletionFooterProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useCaminoTheme();
  const router = useRouter();
  const [dayCompleted, setDayCompleted] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [closing, setClosing] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const onLastCloseStep = isOnLastStepOfClosePhase(steps, currentIndex);
  const visible = hydrated && onLastCloseStep;

  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => sub.remove();
  }, []);

  useEffect(() => {
    let cancelled = false;
    setHydrated(false);
    void loadDayEngagement(programSlug, dayOrdinal).then((state) => {
      if (cancelled) return;
      setDayCompleted(Boolean(state.dayCompleted));
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, [programSlug, dayOrdinal]);

  const closeDay = async () => {
    if (closing || dayCompleted) return;
    setClosing(true);
    try {
      const programResult = await fetchEditorialProgram(programSlug);
      const maxOrdinal =
        programResult.ok && programResult.data.days.length > 0
          ? Math.max(...programResult.data.days.map((d) => d.ordinal))
          : dayOrdinal;

      const { nextOrdinal, hasNextDayInProgram } = await closeJourneyDay(
        programSlug,
        dayOrdinal,
        modalitySlug,
        { nextOrdinalInProgram: maxOrdinal },
      );

      setDayCompleted(true);

      if (hasNextDayInProgram) {
        router.replace({
          pathname: '/activity/[programSlug]/[dayOrdinal]',
          params: {
            programSlug,
            dayOrdinal: String(nextOrdinal),
          },
        });
        return;
      }

      router.back();
    } finally {
      setClosing(false);
    }
  };

  if (!visible) {
    return null;
  }

  return (
    <Animated.View
      entering={reduceMotion ? undefined : SlideInDown.duration(320).springify().damping(18)}
      exiting={FadeOut.duration(180)}
      style={[
        styles.wrap,
        {
          paddingBottom: Math.max(insets.bottom, 12),
          borderTopColor: theme.colors.borderHairline,
          backgroundColor: theme.colors.backgroundElevated,
        },
      ]}>
      <CaminoText variant="caption" color="textSecondary" style={styles.hint}>
        {dayCompleted
          ? 'Jornada cerrada. La siguiente práctica ya está activa en tu Camino.'
          : 'Has llegado al cierre. Cuando estés listo, cierra esta jornada para continuar.'}
      </CaminoText>
      {dayCompleted ? null : (
        <CaminoButton
          label={closing ? 'Cerrando…' : 'Cerrar jornada'}
          variant="primary"
          disabled={closing}
          onPress={() => void closeDay()}
          accessibilityLabel="Cerrar jornada y activar la siguiente"
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
  },
  hint: {
    textAlign: 'center',
    lineHeight: 18,
  },
});