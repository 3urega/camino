# WORKING-CONTEXT (caché agente)

tarea: BATCH-26-ISSUE-02 detalle jornada en admin (días + modalidades/bloques)
alineado_con:
  batch_id: BATCH-26
  issue_id: BATCH-26-ISSUE-02
  next_action: execute_issue

## Hecho (ISSUE-01)

- DF-05-02: `docs/evidence/SPEC-05/batch-26/df-05-02-admin-minimum-scope.md`
- Admin: `/programs`, stub `/programs/[slug]`, `ProgramsCatalog` → `GET /content/programs`
- Rutas: `apps/admin/app/programs/`, `lib/content-api.ts`

## Siguiente lectura

1. `docs/issues/BATCH-26.md` ISSUE-02
2. `GET /content/programs/:slug` y `.../days/:ordinal` (sin cambios API)
3. `apps/admin/app/programs/[slug]/` — sustituir stub por listado días + ruta día