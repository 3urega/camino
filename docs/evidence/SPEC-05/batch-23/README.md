# BATCH-23 — evidencia (catálogo 7 programas + marco seed)

| Issue | Documento | Estado |
|-------|-----------|--------|
| ISSUE-01 | [df-05-01-minimum-loadable-day.md](./df-05-01-minimum-loadable-day.md) · [issue-01-list-api.md](./issue-01-list-api.md) | completado |
| ISSUE-02 | [issue-02-seven-program-seed.md](./issue-02-seven-program-seed.md) | completado |
| ISSUE-03 | [seed-wave-plan.md](./seed-wave-plan.md) | completado |

**Batch:** [BATCH-23.md](../../../batches/BATCH-23.md) · **SPEC:** [SPEC-05](../../../specs/SPEC-05-content-scale-platform.md)

## Artefactos

| Archivo | Rol |
|---------|-----|
| `df-05-01-minimum-loadable-day.md` | Decisión jornada mínima cargable |
| `issue-01-list-api.md` | `GET /content/programs` |
| `issue-02-seven-program-seed.md` | Seed 7 programas + Plan B 3–7 |
| `seed-wave-plan.md` | Oleadas BATCH-24/25; estado seed actual |
| `README.md` | Este índice |

## Verificación cierre BATCH-23

| Comando | Fecha | Resultado |
|---------|-------|-----------|
| `pnpm lint` | 2026-12-21 | OK (ISSUE-02/03) |
| `pnpm typecheck` | 2026-12-21 | OK |
| `pnpm --filter @camino/api test:e2e -- content.e2e-spec` | 2026-12-21 | 15 tests OK (ISSUE-02) |