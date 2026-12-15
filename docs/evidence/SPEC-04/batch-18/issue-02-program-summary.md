# BATCH-18-ISSUE-02 — Program summary y día sugerido (Home)

## Implementación

| Pieza | Ruta |
|-------|------|
| Ordinal + slug API | `apps/mobile/features/home/constants/suggestedDay.ts` — `SUGGESTED_DAY_ORDINAL`, `programHasEditorialApi`, `suggestedDayTitleFromProgram` |
| Hook | `apps/mobile/features/home/hooks/useHomeProgramSummary.ts` — `fetchEditorialProgram` solo si `programId === 'muladhara'` |
| Hero | `HomeHeroSection` — caption bajo `01 / 07 · MULADHARA` con `suggestedDayTitle` (photo plate) |
| Orquestación | `HomeScreen` — `useHomeProgramSummary(activeProgramId)` tras hidratar preferencias |

## API esperada

`GET /content/programs/muladhara` → `days` incluye `ordinal: 1`, `title`: *Habitar el presente y reconocer nuestra seguridad interior* (DOC-03.1 §4.1).

## Prueba manual

```bash
pnpm db:seed && pnpm dev:api && pnpm dev:mobile
```

1. **Muladhara** en Inicio: bajo la fila de progreso del hero aparece el título del día 1 desde API.
2. Cambiar chakras 2–7 en «Tu recorrido»: sin fetch de programa (hook `idle`); hero sin título API.
3. `lastOpenedProgramSlug` sigue actualizándose al elegir programa en el carrusel.

## Verificación

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```