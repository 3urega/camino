import type { EditorialMediaRef } from '@camino/contracts';

import { resolveMediaUrl } from '@/lib/media-url';

export function resolveEditorialMediaUrl(ref: EditorialMediaRef): string | null {
  const path = ref.relativePath?.trim();
  if (!path) {
    return null;
  }
  try {
    return resolveMediaUrl(path);
  } catch {
    return null;
  }
}