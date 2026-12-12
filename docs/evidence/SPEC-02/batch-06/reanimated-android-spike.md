# ISSUE-01 — Reanimated spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/reanimated.tsx` (pestaña **Spike motion**).
- Librería: `react-native-reanimated` (versión del monorepo, ver `apps/mobile/package.json`).
- **Continua:** opacidad + escala en bucle (~1,2 s por ciclo).
- **Interacción:** CTA con `withSpring` al pulsar.

## Sesión manual

| Campo | Valor |
|-------|--------|
| Fecha | 2026-12-12 |
| Entorno | **Dispositivo físico Android** — **Expo Go** (QR Metro LAN; misma Wi‑Fi que el PC). |
| Marca y modelo | (no registrado — sesión vía Expo Go) |
| Android (API) | (no registrado) |
| Duración observada | Sesión de prueba en dispositivo (pestaña **Spike motion**; anillo + CTA) |
| Subjetivo (fluido / jank / crash) | **Fluido** — sin crash (validación responsable proyecto) |
| **Go/No-Go** STAGE-03 animación | **Go** |
| **RISK-02-02** (SPEC-02) | **Go** |

### Comprobaciones automáticas / auxiliares (mismo día)

| Comprobación | Resultado |
|--------------|-----------|
| `pnpm --filter @camino/mobile typecheck` | OK |
| Smoke web Metro `/reanimated` | OK (auxiliar; no sustituye Android) |

## Pasos

1. `pnpm dev:mobile` → emulador o Expo Go → pestaña **Spike motion**.
2. Dejar correr el anillo 1–2 min; pulsar el CTA varias veces.
3. Si hay jank severo o crash, anotar **No-Go** y plan B (DOC-07 reduced motion / animación mínima).

## Grabación (opcional)

- Ruta del video: `_recording-reanimated-spike.mp4` (colocar en esta carpeta si aplica).