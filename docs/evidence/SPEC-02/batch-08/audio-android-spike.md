# ISSUE-01 — Audio spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/spikes/spike-audio.tsx` — **Spikes** → **Spike audio**
- Dependencia: `expo-audio` (~58.x)
- URL de prueba: `apps/mobile/lib/spike-audio-url.ts` → MDN cc0 sample (HTTPS)

## Sesión manual (rellenar al probar)

| Campo | Valor |
|-------|--------|
| Fecha | 2026-12-12 |
| Entorno | Dispositivo físico Android — Expo Go |
| Play / pause | OK |
| Duración prueba | Sesión de prueba |
| Interrupción (opcional) | sin crash |
| **Go/No-Go** RISK-02-04 (audio) | **Go** (cierre consolidado en [`CLOSURE-REPORT.md`](../CLOSURE-REPORT.md)) |

## Pasos

1. `pnpm install` en raíz si acabas de clonar.
2. `pnpm dev:mobile` → Android.
3. Pestaña **Spike audio** → Play, Pause, repetir.
4. Anotar veredicto arriba.

## Plan B (si No-Go)

Documentar alternativa (p. ej. otra API Expo o `react-native-track-player`) en esta ficha — SPEC-02 BATCH-08.