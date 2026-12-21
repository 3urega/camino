# WORKING-CONTEXT (caché agente)

tarea: recorrido de jornada con fases editoriales (reorden en presentación)
alineado_con:
  batch_id: BATCH-23
  issue_id: BATCH-23-ISSUE-02
  next_action: execute_issue
nota: el pointer sigue en ISSUE-02; esta caché cubre el trabajo de UI pedido en sesión, fuera de ese issue.

## Hecho en esta sesión

- Fases y reorden: `apps/mobile/features/activity/lib/journeyPhases.ts` + `journeySteps.ts` (familias A/B/C del plan)
- UI: fase actual en `ActivityDayBody`, índice agrupado en `ActivityJourneyIndex`
- Persistencia del paso por `block.id` en `useJourneyStepIndex` (migra índice numérico antiguo)
- Sin cambios de API, seed ni contenido editorial
- Decisiones D1–D21 del modelo siguen pendientes

## ISSUE-01 hecho

- `GET /content/programs`, DF-05-01, contratos/Zod
- Evidencia: `docs/evidence/SPEC-05/batch-23/issue-01-list-api.md`
