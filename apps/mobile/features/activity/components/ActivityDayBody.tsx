import type { EditorialDayDetailResponse } from '@camino/contracts';
import { useMemo } from 'react';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import {
  ActivityChallengePanel,
  ActivityDayProgressPanel,
  ActivityJournalPanel,
  isJournalBlock,
} from '@/features/activity/components/ActivityEngagementBlocks';
import { ActivityEditorialBlock } from '@/features/activity/components/ActivityEditorialBlock';
import { ActivityModalityPicker } from '@/features/activity/components/ActivityModalityPicker';
import { useProgramDepthLevel } from '@/features/activity/hooks/useProgramDepthLevel';
import { blocksForActivityView } from '@/features/activity/lib/dayPedagogyLayout';
import {
  modalityChipLabel,
  sortModalities,
} from '@/features/activity/lib/modalityOrder';

export type ActivityDayBodyProps = {
  programSlug: string;
  day: EditorialDayDetailResponse;
  stale?: boolean;
};

function programDisplayName(slug: string): string {
  if (slug === 'svadhisthana') return 'Svadhisthana';
  if (slug === 'muladhara') return 'Muladhara';
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

export function ActivityDayBody({ programSlug, day, stale }: ActivityDayBodyProps) {
  const sortedModalities = useMemo(() => sortModalities(day.modalities), [day.modalities]);
  const { selectedSlug, selectSlug, hydrated } = useProgramDepthLevel(programSlug, day.modalities);

  const { activeModality, blocks } = useMemo(
    () => blocksForActivityView(day.modalities, selectedSlug),
    [day.modalities, selectedSlug],
  );

  const dayTitle = day.title?.trim() || `Día ${day.ordinal}`;
  const dayMeta = `Día ${String(day.ordinal).padStart(2, '0')}`;

  if (!hydrated && sortedModalities.length > 0) {
    return (
      <CaminoText variant="body" color="textSecondary">
        Cargando preferencias…
      </CaminoText>
    );
  }

  return (
    <CaminoStack gap="md">
      <CaminoStack gap="xs">
        <CaminoText variant="caption" color="textSecondary">
          {programDisplayName(programSlug)} · {dayMeta}
        </CaminoText>
        <CaminoText variant="editorialTitle">{dayTitle}</CaminoText>
        {stale ? (
          <CaminoText variant="caption" color="textSecondary">
            Mostrando contenido en caché (sin conexión reciente).
          </CaminoText>
        ) : null}
      </CaminoStack>

      {sortedModalities.length > 0 ? (
        <ActivityModalityPicker
          modalities={sortedModalities}
          selectedSlug={activeModality?.slug ?? selectedSlug}
          onSelect={(slug) => void selectSlug(slug)}
        />
      ) : null}

      {activeModality ? (
        <CaminoStack gap="sm">
          <CaminoText variant="label">{modalityChipLabel(activeModality)}</CaminoText>
          {blocks.length === 0 ? (
            <CaminoText variant="body" color="textSecondary">
              Sin bloques en esta modalidad.
            </CaminoText>
          ) : (
            blocks.map((block) => {
              if (block.kind === 'challenge') {
                return (
                  <ActivityChallengePanel
                    key={block.id}
                    programSlug={programSlug}
                    dayOrdinal={day.ordinal}
                    block={block}
                  />
                );
              }
              if (isJournalBlock(block)) {
                return (
                  <ActivityJournalPanel
                    key={block.id}
                    programSlug={programSlug}
                    dayOrdinal={day.ordinal}
                    block={block}
                  />
                );
              }
              return <ActivityEditorialBlock key={block.id} block={block} />;
            })
          )}
        </CaminoStack>
      ) : null}

      {sortedModalities.length > 0 ? (
        <ActivityDayProgressPanel programSlug={programSlug} dayOrdinal={day.ordinal} />
      ) : null}
    </CaminoStack>
  );
}