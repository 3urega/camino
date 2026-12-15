# HOME-04 — Fidelidad mockup v1.2 (fases 1–4)

## Objetivo

Composición Home producto alineada con [`home_mockup.png`](../../design/proposals/v1.2/home_mockup.png): hero con plate `contain`, recorrido con símbolos/medallones, práctica vacía intencional, tab bar con tint `accent` y safe area.

## Cambios implementados

| Fase | Área | Archivos | Qué |
|------|------|----------|-----|
| 1 | Hero + CTA | `useHomeLayout.ts`, `HomeHeroSection.tsx`, `HeroScrimOverlay.tsx`, `HomeHeroChrome.tsx`, `HeroCtaButton.tsx`, `HomeScreen.tsx` | Scrim izquierdo; un CTA; `journeyOverlap` proporcional; sin info flotante duplicada |
| 2 | Recorrido | `ChakraJourneySymbol.tsx`, `ChakraJourneySection.tsx` | Carrusel 379+ px; línea conectora; `hero.png` en 1–2; medallón color + nombre en 3–7 (**sin** `ChakraProgramIcon`) |
| 3 | Práctica + tabs | `PracticeTodayCard.tsx`, `app/(tabs)/_layout.tsx` | Empty «Próximamente» + shell horizontal `ready`; tab bar `surfaceGlass` / web `backgroundElevated` + `paddingBottom` safe area |
| 4 | Evidencia | `screenshots/home-04-*.png` | Viewports 379, 393, 768, 1024 (web) |

## Checklist visual vs mockup (379×813)

| Elemento | Estado |
|----------|--------|
| Hero: árbol completo `contain`, sin yantra encima del plate | OK |
| Copy izquierda + scrim localizado | OK |
| CTA pastilla bronce con play | OK (revisar contraste en cliente) |
| Cabecera «Camino de Conciencia» + (i) dev | OK |
| «Tu recorrido» solapado + meta 7×21 | OK |
| Símbolos 1–2 con arte; 3–7 medallón + nombre | OK (pendiente PNG ornamental cliente) |
| Práctica empty no parece error | OK |
| Tab bar oscura, Inicio en `accent` | OK |
| Sin scroll horizontal de página | OK en captura web |

## Capturas

| Archivo | Viewport |
|---------|----------|
| `screenshots/home-04-mobile-379.png` | **379×813** (hito) |
| `screenshots/home-04-mobile-393.png` | 393×852 |
| `screenshots/home-04-tablet-768.png` | 768×1024 |
| `screenshots/home-04-wide-1024.png` | 1024×900 |

Generadas con `pnpm dev:mobile` (web) + Playwright CLI. Primera pasada en `:8088` con SSR en error (Metro); evidencia válida tras `expo start --web --clear` en `:8099`.

## Comprobaciones

| Check | Resultado |
|-------|-----------|
| `pnpm --filter @camino/mobile typecheck` | OK |
| `pnpm --filter @camino/mobile lint` | OK |
| Smoke Android hero + tab | **Pendiente** (dispositivo/emulador) |

## Pendientes explícitos

- Assets ornamentales chakras 3–7 cuando el cliente los entregue (sustituir medallones de texto).
- Revisión humana del hito **379×813** contra PDF/PNG mockup (especialmente CTA y densidad del carrusel).
- Integración API + checklist DF-04-04 actualizado en [HOME-06-api-integration.md](./HOME-06-api-integration.md) (BATCH-18).