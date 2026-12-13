# HOME-03 — Paridad mockup v1.2 y color tipográfico

## Objetivo

Alinear la Home de producto con mockup [`home_mockup.png`](../../design/proposals/v1.2/home_mockup.png): hero (copy, scrim, CTA), secciones en `CaminoSurface` glass, tab bar oscura en web y colores de texto vía tokens DS (`text`, `textMuted`, `accent`, `onAccent`).

## Cambios por área

| Área | Archivos | Qué |
|------|----------|-----|
| Hero copy / color | `HomeHeroSection.tsx` | «Tu camino / comienza aquí»; eyebrow `textMuted`; CTA `HeroCtaButton` |
| CTA hero | `HeroCtaButton.tsx` | Pastilla dorada translúcida + play |
| Scrim | `HeroScrimOverlay.tsx` | Banda inferior más baja y opacidad menor en `photoPlate` |
| Altura hero móvil | `useHomeLayout.ts` | Cap ~55 % viewport en plate compact |
| Top bar | `HomeTopBar.tsx`, `HomeScreen.tsx` | Wordmark + campana/ajustes; `(i)` dev en barra |
| Tu recorrido | `ChakraJourneySection.tsx` | Glass, meta «7 programas · 21 días», timeline |
| Práctica | `PracticeTodayCard.tsx` | Glass; fila thumbnail+play cuando hay dato |
| Dimensiones | `GrowthDimensionsSection.tsx` | Tres tarjetas glass |
| Tab bar web | `_layout.tsx`, `useColorScheme.web.ts` | `backgroundElevated`; scheme dark en web |

## Checklist mockup vs app

| Elemento | Estado |
|----------|--------|
| Título hero dos líneas + «comienza aquí» | Hecho |
| Eyebrow gris cálido (`textMuted`) | Hecho |
| Progreso `01/07` en `accent` | Hecho |
| CTA pastilla con play | Hecho |
| Sin panel opaco sobre foto | Hecho |
| Cabecera logo textual + iconos | Hecho (sin raster logo) |
| Tarjeta glass «Tu recorrido» + timeline | Hecho |
| Práctica glass fila horizontal | Hecho si API ≠ fixture |
| Tres dimensiones en glass | Hecho |
| Tab bar oscura en web | Hecho |

## Comprobaciones

| Check | Resultado |
|-------|-----------|
| `pnpm --filter @camino/mobile typecheck` | OK |
| `pnpm --filter @camino/mobile lint` | OK |
| Capturas `screenshots/home-03-*.png` | Pendiente: `pnpm dev:mobile` → web 390×844 y 768 |
| Android hero + tab bar | Pendiente smoke dispositivo |

## Notas

- Práctica sigue en estado `empty` cuando la API devuelve fixture/placeholder (comportamiento HOME-02).
- Yantra Skia no se superpone al plate Muladhara (decisión HOME-02).