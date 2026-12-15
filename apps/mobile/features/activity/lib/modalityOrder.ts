import type { EditorialDayModality } from '@camino/contracts';

const PEDAGOGICAL_SLUG_ORDER = ['principiante', 'medio', 'avanzado', 'experto'] as const;

function slugRank(slug: string): number {
  const index = PEDAGOGICAL_SLUG_ORDER.indexOf(slug as (typeof PEDAGOGICAL_SLUG_ORDER)[number]);
  return index === -1 ? PEDAGOGICAL_SLUG_ORDER.length : index;
}

export function sortModalities(modalities: EditorialDayModality[]): EditorialDayModality[] {
  return [...modalities].sort((a, b) => {
    const rankDiff = slugRank(a.slug) - slugRank(b.slug);
    if (rankDiff !== 0) return rankDiff;
    return a.slug.localeCompare(b.slug);
  });
}

export function defaultModalitySlug(modalities: EditorialDayModality[]): string | null {
  const sorted = sortModalities(modalities);
  return sorted[0]?.slug ?? null;
}

export function modalityChipLabel(modality: EditorialDayModality): string {
  const title = modality.title?.trim();
  if (title) return title;
  return modality.slug.charAt(0).toUpperCase() + modality.slug.slice(1);
}