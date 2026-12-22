# BATCH-26 — Admin mínimo operativo

- **SPEC:** [SPEC-05](../specs/SPEC-05-content-scale-platform.md)
- **Estado:** in_progress
- **Objetivo:** Entregar **flujo editorial mínimo operativo** en `apps/admin` (DF-05-02): **lectura** de programas/jornadas/bloques vía API, **edición acotada** de campos permitidos, y **runbook** de operaciones dev (seed, media) sin CMS enterprise.

**Nota de planificación:** BATCH-25 (oleada editorial programas 4–7) sigue `planned` y se difiere por dependencia de inventario cliente; este batch no lo sustituye.

## Alcance

- Decisión **DF-05-02** (alcance admin: lectura + edición acotada + disparo seed documentado) en `docs/evidence/SPEC-05/batch-26/`.
- UI admin Next.js: navegación **programas → jornadas → detalle día** (modalidades/bloques) consumiendo endpoints de lectura existentes `GET /content/*`.
- Endpoints API de **escritura acotada** (p. ej. título de jornada, `title`/`body` de bloque editorial) con validación Zod; dominio en API, no en admin.
- Pantalla o acción admin para **guardar** cambios acotados con feedback y manejo de error.
- Runbook operativo: `pnpm db:seed`, sync media fixtures, verificación post-cambio (curl o admin refresh).
- Evidencia índice `docs/evidence/SPEC-05/batch-26/` y pruebas API/admin donde aplique.
- `pnpm lint` y `pnpm typecheck` en cierre de batch.

## Exclusiones

- Autenticación multi-usuario / RBAC producción (admin dev-local documentado).
- Workflow publicación/versionado editorial completo (BC-2 enterprise).
- Oleada editorial programas 4–7 → **BATCH-25**.
- Mobile multi-programa → **BATCH-27**.
- IMPORT masivo DOC-03.x desde CSV sin diseño explícito en SPEC.

## Issues

Ver [`docs/issues/BATCH-26.md`](../issues/BATCH-26.md) cuando exista.

## Fuentes

- SPEC-05 § Admin mínimo (BATCH-26), DF-05-02
- [STAGE-05.md](../planning/stages/STAGE-05.md) §2 Admin mínimo
- [APPLICATION-CATALOG.md](../02-architecture/APPLICATION-CATALOG.md) §7
- [MEDIA-ASSET-POLICY.md](../03-engineering/MEDIA-ASSET-POLICY.md)
- `apps/admin/`, `apps/api/src/content/`