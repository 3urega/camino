import { getJson, removeKey, setJson } from '@/lib/local-store';

const PREF_PREFIX = 'pref:';

function prefKey(key: string): string {
  return `${PREF_PREFIX}${key}`;
}

/** User/device preferences (small JSON values). */
export async function getPreference<T>(key: string): Promise<T | null> {
  return getJson<T>(prefKey(key));
}

export async function setPreference<T>(key: string, value: T): Promise<void> {
  await setJson(prefKey(key), value);
}

export async function clearPreference(key: string): Promise<void> {
  await removeKey(prefKey(key));
}

/** Keys reserved for product (extend as needed). */
export const PreferenceKeys = {
  lastOpenedProgramSlug: 'lastOpenedProgramSlug',
  spikeStorageCheck: 'spikeStorageCheck',
  fundamentalsLastViewedAt: 'fundamentalsLastViewedAt',
} as const;