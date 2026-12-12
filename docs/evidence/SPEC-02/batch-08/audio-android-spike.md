# ISSUE-01 — Audio spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/spike-audio.tsx`
- Dependencia: `expo-audio` (~58.x)
- URL de prueba: `apps/mobile/lib/spike-audio-url.ts` → MDN cc0 sample (HTTPS)

## Sesión manual (rellenar al probar)

| Campo | Valor |
|-------|--------|
| Fecha | |
| Entorno | Emulador / dispositivo físico / Expo Go |
| Play / pause | OK / fallo |
| Duración prueba | ~1–2 min |
| Interrupción (opcional) | sin crash / notas |
| **Go/No-Go** RISK-02-04 (audio) | Go / Go with conditions / No-Go |

## Pasos

1. `pnpm install` en raíz si acabas de clonar.
2. `pnpm dev:mobile` → Android.
3. Pestaña **Spike audio** → Play, Pause, repetir.
4. Anotar veredicto arriba.

## Plan B (si No-Go)

Documentar alternativa (p. ej. otra API Expo o `react-native-track-player`) en esta ficha — SPEC-02 BATCH-08.