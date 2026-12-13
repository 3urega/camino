import { Image } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

/** URI del plate en web (Metro suele exponer `{ uri }` sin `Image.resolveAssetSource`). */
export function resolvePlateImageUri(source: ImageSourcePropType): string {
  if (typeof source === 'object' && source !== null) {
    const candidate = source as { uri?: unknown };
    if (typeof candidate.uri === 'string' && candidate.uri.length > 0) {
      return candidate.uri;
    }
  }
  if (typeof source === 'number') {
    const resolve = Image.resolveAssetSource;
    if (typeof resolve === 'function') {
      return resolve(source)?.uri ?? '';
    }
  }
  return '';
}