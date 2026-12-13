import { Platform } from 'react-native';
import { useEffect, useState } from 'react';

/** Native Skia JSI is always ready; web chakra FX spike is not supported here. */
export function isSkiaRuntimeReady(): boolean {
  return Platform.OS !== 'web';
}

export function useCanvasKitReady(): boolean {
  const [ready, setReady] = useState(() => isSkiaRuntimeReady());

  useEffect(() => {
    if (Platform.OS !== 'web') {
      setReady(true);
    }
  }, []);

  return ready;
}