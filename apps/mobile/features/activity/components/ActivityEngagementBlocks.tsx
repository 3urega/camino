import type { EditorialContentBlock } from '@camino/contracts';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { CaminoButton } from '@/components/ui/CaminoButton';
import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoSurface } from '@/components/ui/CaminoSurface';
import { CaminoText } from '@/components/ui/CaminoText';
import {
  loadDayEngagement,
  saveDayEngagement,
  type JournalAnswers,
} from '@/features/activity/lib/dayEngagementStore';
import { useCaminoTheme } from '@/theme';

const JOURNAL_TITLE_MARK = 'diario de conciencia';

function parseJournalQuestions(body: string): { prompt: string; index: number }[] {
  const lines = body.split('\n');
  const questions: { prompt: string; index: number }[] = [];
  for (const line of lines) {
    const match = /^(\d+)\.\s+(.+)$/.exec(line.trim());
    if (match) {
      questions.push({ index: Number(match[1]), prompt: match[2] ?? '' });
    }
  }
  return questions;
}

export type ActivityJournalPanelProps = {
  programSlug: string;
  dayOrdinal: number;
  block: EditorialContentBlock;
};

export function ActivityJournalPanel({ programSlug, dayOrdinal, block }: ActivityJournalPanelProps) {
  const { theme } = useCaminoTheme();
  const questions = useMemo(() => parseJournalQuestions(block.body ?? ''), [block.body]);
  const [answers, setAnswers] = useState<JournalAnswers>({});
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    void loadDayEngagement(programSlug, dayOrdinal).then((state) => {
      if (state.journal) setAnswers(state.journal);
    });
  }, [programSlug, dayOrdinal]);

  const persist = useCallback(
    async (next: JournalAnswers) => {
      const state = await saveDayEngagement(programSlug, dayOrdinal, { journal: next });
      setAnswers(state.journal ?? next);
      setSavedAt(new Date().toLocaleTimeString());
    },
    [programSlug, dayOrdinal],
  );

  if (questions.length === 0) {
    return (
      <CaminoSurface muted bordered>
        <CaminoText variant="body" color="textSecondary">
          {block.body?.trim()}
        </CaminoText>
      </CaminoSurface>
    );
  }

  return (
    <CaminoSurface muted bordered>
      <CaminoStack gap="md">
        <CaminoText variant="subtitle">{block.title?.trim() ?? 'Diario'}</CaminoText>
        {questions.map((q) => {
          const key = String(q.index);
          return (
            <CaminoStack key={key} gap="xs">
              <CaminoText variant="label">{`${q.index}. ${q.prompt}`}</CaminoText>
              <TextInput
                multiline
                value={answers[key] ?? ''}
                onChangeText={(text) => setAnswers((prev) => ({ ...prev, [key]: text }))}
                placeholder="Tu respuesta…"
                placeholderTextColor={theme.colors.textMuted}
                style={[
                  styles.input,
                  {
                    borderColor: theme.colors.border,
                    color: theme.colors.text,
                    backgroundColor: theme.colors.surface,
                  },
                ]}
              />
            </CaminoStack>
          );
        })}
        <CaminoButton
          label="Guardar en diario"
          onPress={() => void persist(answers)}
        />
        {savedAt ? (
          <CaminoText variant="caption" color="textMuted">
            Guardado a las {savedAt} en este dispositivo.
          </CaminoText>
        ) : null}
      </CaminoStack>
    </CaminoSurface>
  );
}

export type ActivityChallengePanelProps = {
  programSlug: string;
  dayOrdinal: number;
  block: EditorialContentBlock;
};

export function ActivityChallengePanel({
  programSlug,
  dayOrdinal,
  block,
}: ActivityChallengePanelProps) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    void loadDayEngagement(programSlug, dayOrdinal).then((state) => {
      setCompleted(Boolean(state.challengeCompleted));
    });
  }, [programSlug, dayOrdinal]);

  const toggle = useCallback(async () => {
    const next = !completed;
    setCompleted(next);
    await saveDayEngagement(programSlug, dayOrdinal, { challengeCompleted: next });
  }, [completed, programSlug, dayOrdinal]);

  return (
    <CaminoSurface muted bordered>
      <CaminoStack gap="sm">
        <CaminoText variant="caption" color="textMuted">
          Reto
        </CaminoText>
        {block.title?.trim() ? (
          <CaminoText variant="subtitle">{block.title.trim()}</CaminoText>
        ) : null}
        {block.body?.trim() ? (
          <CaminoText variant="body" color="textSecondary" style={styles.body}>
            {block.body.trim()}
          </CaminoText>
        ) : null}
        <Pressable onPress={() => void toggle()} accessibilityRole="checkbox" accessibilityState={{ checked: completed }}>
          <CaminoText variant="label" color={completed ? 'accent' : 'text'}>
            {completed ? '✓ Reto marcado como completado' : 'Marcar reto como completado'}
          </CaminoText>
        </Pressable>
      </CaminoStack>
    </CaminoSurface>
  );
}

export type ActivityDayProgressPanelProps = {
  programSlug: string;
  dayOrdinal: number;
};

export function ActivityDayProgressPanel({ programSlug, dayOrdinal }: ActivityDayProgressPanelProps) {
  const [dayCompleted, setDayCompleted] = useState(false);

  useEffect(() => {
    void loadDayEngagement(programSlug, dayOrdinal).then((state) => {
      setDayCompleted(Boolean(state.dayCompleted));
    });
  }, [programSlug, dayOrdinal]);

  const toggle = useCallback(async () => {
    const next = !dayCompleted;
    setDayCompleted(next);
    await saveDayEngagement(programSlug, dayOrdinal, { dayCompleted: next });
  }, [dayCompleted, programSlug, dayOrdinal]);

  return (
    <CaminoSurface bordered>
      <CaminoStack gap="sm">
        <CaminoText variant="label">Seguimiento del día</CaminoText>
        <CaminoText variant="caption" color="textSecondary">
          El día no se marca como completado automáticamente al abrirlo o al escuchar un audio.
        </CaminoText>
        <CaminoButton
          label={dayCompleted ? 'Día completado — desmarcar' : 'Marcar día como completado'}
          variant={dayCompleted ? 'secondary' : 'primary'}
          onPress={() => void toggle()}
        />
      </CaminoStack>
    </CaminoSurface>
  );
}

export function isJournalBlock(block: EditorialContentBlock): boolean {
  return (block.title?.trim().toLowerCase() ?? '').includes(JOURNAL_TITLE_MARK);
}

const styles = StyleSheet.create({
  input: {
    minHeight: 72,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    textAlignVertical: 'top',
  },
  body: {
    lineHeight: 22,
  },
});