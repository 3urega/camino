# WORKING-CONTEXT (caché agente)

tarea: BATCH-26-ISSUE-03 PATCH editorial acotado + formulario guardar en admin
alineado_con:
  batch_id: BATCH-26
  issue_id: BATCH-26-ISSUE-03
  next_action: execute_issue

## Hecho (ISSUE-02)

- Rutas: `/programs/[slug]`, `/programs/[slug]/days/[ordinal]`
- Componentes: `ProgramDaysCatalog`, `DayDetailView`
- Fetch: `fetchEditorialProgram`, `fetchEditorialDay` en `apps/admin/lib/content-api.ts`
- Evidencia: `docs/evidence/SPEC-05/batch-26/issue-02-day-detail-browser.md`

## Siguiente lectura

1. `docs/issues/BATCH-26.md` ISSUE-03 (PATCH día/bloque, `ADMIN_WRITE_ENABLED`)
2. `apps/api/prisma/schema.prisma` — `EditorialDay`, `EditorialContentBlock`
3. `apps/admin/components/DayDetailView.tsx` — añadir edición inline en ISSUE-03
4. DF-05-02: `docs/evidence/SPEC-05/batch-26/df-05-02-admin-minimum-scope.md`