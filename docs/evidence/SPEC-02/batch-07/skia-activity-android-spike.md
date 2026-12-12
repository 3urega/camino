# ISSUE-02 — Skia Activity spike (Android)

## Código

- Pantalla: `apps/mobile/app/(tabs)/skia-activity.tsx` (pestaña **Skia Act.**).
- Reutiliza `@shopify/react-native-skia` instalado en ISSUE-01.
- Referencia: `docs/design/proposals/v1.2/pantalla_actividad_mockup.png`.

## Comportamiento del spike

- Fondo Skia **atenuado** (gradiente oscuro + overlay opcional) que simula fase práctica.
- **Núcleo** central en panel RN blanco con texto y bloques placeholder legibles.
- Toggle «Atenuar / Aclarar fondo» para contrastar legibilidad sin animación de producto.

## Sesión manual (rellenar al probar)

| Campo | Valor |
|-------|--------|
| Fecha | 2026-12-12 |
| Entorno | Android (validación responsable proyecto) |
| Legibilidad núcleo con fondo atenuado | OK |
| Transición atenuar/aclarar | Fluida |
| **Go/No-Go** RISK-02-03 (política Skia global) | **Go** |

## Política RISK-02-03 (tras Home + Actividad)

| Escenario | Decisión | Plan B si No-Go |
|-----------|----------|-----------------|
| Home Skia + Actividad Skia | **Go** (Skia viable en `apps/mobile` para STAGE-03) | WebP + overlays RN (no requerido) |

## Pasos

1. `pnpm dev:mobile` → Android.
2. Probar **Skia Home** y **Skia Act.** en la misma sesión.
3. Completar también `skia-home-android-spike.md` si faltaba Go/No-Go.
4. Documentar plan B en esta tabla si aplica.

## Captura

- `_screenshot-skia-activity.png` — opcional.