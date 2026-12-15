import { Stack } from 'expo-router';

/** Stack de experimentos SPEC-02 en raíz del router (`/spikes/...`), fuera de tabs. */
export default function SpikesStackLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Spikes SPEC-02' }} />
      <Stack.Screen name="two" options={{ title: 'Spike API' }} />
      <Stack.Screen name="reanimated" options={{ title: 'Spike motion' }} />
      <Stack.Screen name="skia-home" options={{ title: 'Skia Home' }} />
      <Stack.Screen name="skia-activity" options={{ title: 'Skia Actividad' }} />
      <Stack.Screen name="chakra-energy" options={{ title: 'Chakra energy FX' }} />
      <Stack.Screen name="spike-audio" options={{ title: 'Spike audio' }} />
      <Stack.Screen name="spike-video" options={{ title: 'Spike video' }} />
      <Stack.Screen name="media-api" options={{ title: 'Media API' }} />
      <Stack.Screen name="storage-check" options={{ title: 'Storage check' }} />
      <Stack.Screen name="content-api" options={{ title: 'Content API' }} />
    </Stack>
  );
}