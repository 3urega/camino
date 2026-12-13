import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY_PREFIX = 'camino:store:';

function storageKey(key: string): string {
  return `${KEY_PREFIX}${key}`;
}

/** Generic JSON key-value store (BATCH-15, DF-03-02). */
export async function getJson<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(storageKey(key));
  if (raw == null) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setJson(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(storageKey(key), JSON.stringify(value));
}

export async function removeKey(key: string): Promise<void> {
  await AsyncStorage.removeItem(storageKey(key));
}