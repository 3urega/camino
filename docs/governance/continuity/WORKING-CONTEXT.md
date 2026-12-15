# WORKING-CONTEXT (caché agente)

tarea: `/next-issue` → BATCH-21-ISSUE-03 (Home + evidencia cierre batch-21)
alineado_con:
  stage_id: STAGE-04
  spec_id: SPEC-04
  batch_id: BATCH-21
  issue_id: BATCH-21-ISSUE-03

## Hechos estables

- `useDayProgress`: `apps/mobile/features/activity/hooks/useDayProgress.ts`
- Escritura `dayStarted`: `ActivityDayScreen.tsx` cuando `ready`

## Orden ISSUE-03

1. `PracticeTodayCard.tsx` + `suggestedDay.ts` / slug programa
2. Evidencia: `issue-03-home-progress.md`, README batch-21, root typecheck/lint

## Comandos

`pnpm lint` · `pnpm typecheck` (raíz)