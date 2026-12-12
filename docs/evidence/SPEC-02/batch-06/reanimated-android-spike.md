# ISSUE-01 — Reanimated spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/reanimated.tsx` (pestaña **Spike motion**).
- Librería: `react-native-reanimated` (versión del monorepo, ver `apps/mobile/package.json`).
- **Continua:** opacidad + escala en bucle (~1,2 s por ciclo).
- **Interacción:** CTA con `withSpring` al pulsar.

## Sesión manual (rellenar al probar)

| Campo | Valor |
|-------|--------|
| Fecha | |
| Entorno | Emulador Android Studio / dispositivo físico |
| Marca y modelo | |
| Android (API) | |
| Duración observada | 1–2 min |
| Subjetivo (fluido / jank / crash) | |
| **Go/No-Go** STAGE-03 animación | Go / No-Go |

## Pasos

1. `pnpm dev:mobile` → emulador o Expo Go → pestaña **Spike motion**.
2. Dejar correr el anillo 1–2 min; pulsar el CTA varias veces.
3. Si hay jank severo o crash, anotar **No-Go** y plan B (DOC-07 reduced motion / animación mínima).

## Grabación (opcional)

- Ruta del video: `_recording-reanimated-spike.mp4` (colocar en esta carpeta si aplica).