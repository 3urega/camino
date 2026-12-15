# BATCH-18-ISSUE-01 — Home «Práctica de hoy» + API

## Cambio

- `PracticeTodayCard` usa `fetchEditorialDay(programIdToContentSlug(id), SUGGESTED_DAY_ORDINAL)` con ordinal **1** (DF-04-01).
- Eliminada heurística `isFixtureContent`; el seed BATCH-17 muestra estado **ready** con teaser (bloque `teaching` de principiante preferido).
- HTTP **404** → empty editorial (programas 2–7 sin seed); red/timeout → error con reintentar.

## Prueba manual

```bash
pnpm db:seed
pnpm dev:api
pnpm dev:mobile
```

1. **Inicio** con Muladhara activo: tarjeta con título *Habitar el presente…* y texto de enseñanza.
2. API apagada: mensaje de error + reintentar (sin crash).
3. En recorrido, elegir otro chakra sin API: «Próximamente».
4. Tap en tarjeta ready → `/fundamentals` (stack raíz).

## Archivos

- `apps/mobile/features/home/components/PracticeTodayCard.tsx`
- `apps/mobile/features/home/constants/suggestedDay.ts`

## Verificación

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```