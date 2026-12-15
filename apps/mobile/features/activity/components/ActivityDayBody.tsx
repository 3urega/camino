import type { EditorialDayDetailResponse } from '@camino/contracts';
import { useEffect, useMemo, useState } from 'react';

import { CaminoStack } from '@/components/ui/CaminoStack';
import { CaminoText } from '@/components/ui/CaminoText';
import { ActivityEditorialBlock } from '@/features/activity/components/ActivityEditorialBlock';
import { ActivityModalityPicker } from '@/features/activity/components/ActivityModalityPicker';
import {
  defaultModalitySlug,
  modalityChipLabel,
  sortModalities,
} from '@/features/activity/lib/modalityOrder';

export type ActivityDayBodyProps = {
  programSlug: string;
  day: EditorialDayDetailResponse;
  stale?: boolean;
};

function programDisplayName(slug: string): string {
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

export function ActivityDayBody({ programSlug, day, stale }: ActivityDayBodyProps) {
  const sortedModalities = useMemo(() => sortModalities(day.modalities), [day.modalities]);
  const [selectedSlug, setSelectedSlug] = useState(() => defaultModalitySlug(day.modalities) ?? '');

  useEffect(() => {
    const next = defaultModalitySlug(day.modalities);
    if (next) setSelectedSlug(next);
  }, [day.modalities]);

  const activeModality =
    sortedModalities.find((m) => m.slug === selectedSlug) ?? sortedModalities[0] ?? null;

  const dayTitle = day.title?.trim() || `Día ${day.ordinal}`;
  const dayMeta = `Día ${String(day.ordinal).padStart(2, '0')}`;

  const blocks = activeModality
    ? [...activeModality.blocks].sort((a, b) => a.sortOrder - b.sortOrder)
    : [];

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
          onSelect={setSelectedSlug}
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
            blocks.map((block) => <ActivityEditorialBlock key={block.id} block={block} />)
          )}
        </CaminoStack>
      ) : null}
    </CaminoStack>
  );
}