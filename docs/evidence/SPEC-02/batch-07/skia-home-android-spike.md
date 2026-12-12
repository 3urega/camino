# ISSUE-01 — Skia Home spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/skia-home.tsx` (pestaña **Spike Skia**).
- Dependencia: `@shopify/react-native-skia` (ver `apps/mobile/package.json`).
- Referencia visual: `docs/design/proposals/v1.2/home_mockup.png` (composición aproximada, no pixel-perfect).

## Notas de implementación

- Fondo: `Canvas` con gradiente + orbes difuminados (`BlurMask`).
- UI mock: bloques `View`/`Text` RN encima del canvas.
- Interacción ligera: botón «Cambiar atmósfera» alterna paleta del gradiente.
- **Web:** mensaje de fallback (validación RISK-02-03 en **Android**).

Skia usa módulo nativo: preferible **development build** / emulador con binarios compatibles; si Expo Go no carga Skia, documentar y usar `npx expo run:android` según docs Expo.

## Sesión manual (rellenar al probar)

| Campo | Valor |
|-------|--------|
| Fecha | |
| Entorno | Emulador / dispositivo físico / Expo Go |
| Marca y modelo | |
| Android (API) | |
| Duración observada | 1–2 min |
| Legibilidad texto sobre fondo | OK / difícil |
| Subjetivo (fluido / jank / crash al abrir) | |
| **Go/No-Go** RISK-02-03 (Home Skia) | Go / Go with conditions / No-Go |

## Pasos

1. `pnpm install` (raíz) tras añadir Skia.
2. `pnpm dev:mobile` → Android (`a`).
3. Pestaña **Spike Skia** → comprobar que abre sin crash.
4. Interactuar con «Cambiar atmósfera» y revisar tarjeta blanca legible.
5. Registrar veredicto y plan B (WebP estático + overlays RN) si No-Go.

## Captura

- `_screenshot-skia-home.png` — opcional, en esta carpeta.