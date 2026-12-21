# WORKING-CONTEXT (caché agente)

tarea: cerrar ISSUE-01 — fix e2e sort numérico SVA 1–14
alineado_con:
  batch_id: BATCH-24
  issue_id: BATCH-24-ISSUE-01
  next_action: execute_issue

## Hecho

- `svadhisthana-day-8.ts` … `14.ts`, `seed.ts`, DOC-03.2 §4 días 8–14

## Pendiente (1 línea)

`content.e2e-spec.ts` ~185: `.sort((a, b) => a - b)` en lugar de `.sort()`; luego e2e verde y cerrar ISSUE-01.

## Después

ISSUE-02 (días 15–21; fichas ya en chat)