# WORKING-CONTEXT (caché agente)

tarea: BATCH-19-ISSUE-03 — Home CTA + Práctica de hoy → `/activity/muladhara/1` + evidencia cierre
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-19
  issue_id: BATCH-19-ISSUE-03

## Hechos estables (origen)

- Actividad producto: `features/activity/`, ruta `/activity/[programSlug]/[dayOrdinal]`
- Home aún: `router.push('/fundamentals')` en `HomeScreen.tsx` y `PracticeTodayCard` `onOpenPractice`
- Constantes: `SUGGESTED_DAY_ORDINAL`, `programIdToContentSlug` en `suggestedDay.ts`

## Orden lectura

1. `docs/issues/BATCH-19.md` ISSUE-03
2. `HOME-06-api-integration.md` (regresión Home)

## Comandos

`pnpm db:seed` · `pnpm dev:api` · `pnpm dev:mobile`