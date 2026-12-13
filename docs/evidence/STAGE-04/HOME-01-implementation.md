# HOME-01 — Implementación Home producto

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Alcance** | Primera Home real en `apps/mobile` (no backend) |

## Componentes

| Capa | Ruta |
|------|------|
| Pantalla | `apps/mobile/features/home/screens/HomeScreen.tsx` |
| Catálogo | `features/home/catalog/chakraCatalog.ts` |
| Assets | `features/home/assets/resolveChakraHeroSource.ts` |
| Hero | `features/home/components/HomeHeroSection.tsx` |
| Journey | `features/home/components/ChakraJourneySection.tsx` |
| Práctica | `features/home/components/PracticeTodayCard.tsx` (API editorial día 1) |
| Dimensiones | `features/home/components/GrowthDimensionsSection.tsx` |
| Entrada | `app/(tabs)/index.tsx` |

## Assets

| Programa | Archivo app | Fuente |
|----------|-------------|--------|
| Muladhara | `assets/programs/muladhara/hero.png` | Visual Lab `muladhara-keyed.png` |
| Svadhisthana | `assets/programs/svadhisthana/hero.png` | Visual Lab `svadhisthana-keyed.png` |
| 3–7 | Placeholder (`ChakraProgramIcon`) | Sin ilustración inventada |

Inventario: [`docs/design/assets/chakra-yantras/README.md`](../../design/assets/chakra-yantras/README.md).

## Navegación

- Tab bar: **Inicio · Mi camino · Diario · Biblioteca** (stubs en `mi-camino.tsx`, `diario.tsx`, `biblioteca.tsx`).
- **Spikes:** `href: null` — acceso desde modal (icono info en Home) → «Abrir Spikes».
- CTA «Continuar mi camino»: `muladhara` → `/fundamentals`; otros → `/mi-camino` (stub).

## Añadir chakra 3–7

1. Export keyed PNG a `apps/mobile/assets/programs/<id>/hero.png`.
2. Añadir `require` en `chakraCatalog.ts` → `HERO_ASSETS`.
3. Sin cambios en `HomeHeroSection` (un solo hero parametrizado).

## Validación manual (pendiente capturas en dispositivo)

- [ ] Hero Muladhara/Svadhisthana: alpha y bordes en Android físico
- [ ] Scroll Home con tab bar
- [ ] Cambio de programa activo en journey (sin bloqueo)
- [ ] Práctica de hoy con API + seed (`muladhara`); error sin API
- [ ] Legibilidad sobre scrim

## Automático

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```

## Preview diseño

`HomeReferenceBlock` reutiliza `HomeScreen` (`/design-preview`).