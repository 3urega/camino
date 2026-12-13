# Chakra energy FX spike (Visual Lab → mobile)

## Qué se integró

- Módulo: `apps/mobile/visuals/chakra-energy/` (`ChakraEnergyVisual`, escena FX-01–03).
- Utilidades Skia: `apps/mobile/lib/skia/{canvasKitReady,runtimeEffect}.ts`.
- Assets runtime: `apps/mobile/assets/chakras/{muladhara,svadhisthana}-keyed.png`.
- Spike: `apps/mobile/app/(tabs)/spikes/chakra-energy.tsx` (hub Spikes → «Chakra energy FX»).

Fuente Visual Lab: `visual-lab/src/experiments/sacred-geometry/chakra-yantras/` @ **ffc8523**.

## Cómo validar (Android)

1. Dev client con Skia (`expo run:android` o cliente ya usado en BATCH-07).
2. Modal Spikes → **Chakra energy FX (Visual Lab)**.
3. Probar Muladhara / Svadhisthana, intensidades Calm / Definitive / Radiant, toggle **Pausado**.

## Criterios

| Criterio | Estado |
|----------|--------|
| Preset definitive ≈ lab `energy-fx` | Pendiente revisión en dispositivo |
| `paused` congela animación | Pendiente revisión en dispositivo |
| PNG keyed sin damero | Esperado (mismos exports que lab) |
| Plasma + partículas SkSL | Pendiente revisión en dispositivo |
| `pnpm --filter @camino/mobile typecheck` | Ejecutado en implementación |
| `pnpm --filter @camino/mobile lint` | Ejecutado en implementación |

## Dispositivo probado

_Pendiente — rellenar modelo Android y notas de rendimiento tras prueba física._

## Siguiente paso producto

Incrustar `ChakraEnergyVisual` en `HomeHeroSection` vía `energySceneSlot` (sustituir o combinar con hero estático / `background.png`).