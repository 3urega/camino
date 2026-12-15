import type { EditorialDayModality } from '@camino/contracts';

const LEVEL_SPECIFIC_KINDS = new Set(['practice', 'meditation']);

/**
 * Programs seeded with common blocks only on `principiante` and level-specific
 * practice/meditation on other modalities (DOC-03.2+ template).
 */
export function usesSharedDayPedagogy(modalities: EditorialDayModality[]): boolean {
  const medio = modalities.find((m) => m.slug === 'medio');
  if (!medio) return false;
  return !medio.blocks.some((b) => b.kind === 'teaching' || b.kind === 'affirmation' || b.kind === 'challenge');
}

export function sharedBlocksFromModalities(modalities: EditorialDayModality[]) {
  const anchor =
    modalities.find((m) => m.slug === 'principiante') ?? modalities[0];
  if (!anchor) return [];
  return [...anchor.blocks]
    .filter((b) => !LEVEL_SPECIFIC_KINDS.has(b.kind))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function levelBlocksForModality(modality: EditorialDayModality | null) {
  if (!modality) return [];
  return [...modality.blocks]
    .filter((b) => LEVEL_SPECIFIC_KINDS.has(b.kind))
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function blocksForActivityView(
  modalities: EditorialDayModality[],
  selectedSlug: string,
) {
  const sorted = [...modalities];
  const active =
    sorted.find((m) => m.slug === selectedSlug) ?? sorted[0] ?? null;

  if (!usesSharedDayPedagogy(modalities)) {
    const blocks = active ? [...active.blocks].sort((a, b) => a.sortOrder - b.sortOrder) : [];
    return { activeModality: active, blocks };
  }

  const shared = sharedBlocksFromModalities(modalities);
  const level = levelBlocksForModality(active);
  return { activeModality: active, blocks: [...shared, ...level] };
}