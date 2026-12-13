import { Skia, type SkRuntimeEffect } from '@shopify/react-native-skia';
import { useEffect, useState } from 'react';

import { isSkiaRuntimeReady } from './canvasKitReady';

const MAX_COMPILE_ATTEMPTS = 240;

export function tryCompileRuntimeEffect(sksl: string, logTag: string): SkRuntimeEffect | null {
  if (!isSkiaRuntimeReady()) {
    return null;
  }
  try {
    const effect = Skia.RuntimeEffect.Make(sksl) as SkRuntimeEffect | null;
    if (!effect && __DEV__) {
      console.error(`[${logTag}] Skia.RuntimeEffect.Make returned null`);
    }
    return effect;
  } catch (error) {
    if (__DEV__) {
      console.warn(`[${logTag}] RuntimeEffect compile skipped`, error);
    }
    return null;
  }
}

export function useSkiaRuntimeEffect(sksl: string, logTag: string): SkRuntimeEffect | null {
  const [effect, setEffect] = useState<SkRuntimeEffect | null>(null);

  useEffect(() => {
    if (effect) {
      return;
    }
    let cancelled = false;
    let attempts = 0;
    const attempt = () => {
      if (cancelled || attempts > MAX_COMPILE_ATTEMPTS) {
        return;
      }
      attempts += 1;
      const next = tryCompileRuntimeEffect(sksl, logTag);
      if (next) {
        setEffect(next);
        return;
      }
      requestAnimationFrame(attempt);
    };
    attempt();
    return () => {
      cancelled = true;
    };
  }, [effect, sksl, logTag]);

  return effect;
}