# BATCH-24-ISSUE-03 — Manipura dependencia editorial (oleada D)

| Campo | Valor |
|-------|--------|
| Batch | BATCH-24 |
| Issue | BATCH-24-ISSUE-03 |
| Fecha | 2026-12-21 |
| SPEC | SPEC-05 · DF-05-03 Plan B |

## Resultado

Tras `pnpm db:seed`, el programa `manipura` expone **un** ordinal editorial (día **1**) con estructura mínima Plan B (`[editorial-pending]`). Cumple **DF-05-01** (≥1 modalidad, bloques no vacíos). Los ordinales **2–21** no se crean (política **skip** hasta inventario **Recibido**).

No se añadieron módulos `manipura-day-*.ts` ni texto pedagógico inventado.

## Inventario revisado

| Fuente | Hallazgo |
|--------|----------|
| `docs/00-product-definition/` | No existe **DOC-03.3** ni inventario Manipura con estado Recibido (sí DOC-03.1 Muladhara, DOC-03.2 Svadhisthana). |
| Repo `apps/api/prisma/seed/` | Sin `manipura-day-*.ts`. |
| Oleada D | [seed-wave-plan batch-23](../batch-23/seed-wave-plan.md): sustituir Plan B solo con DOC/inventario. |
| [CONTENT-DATABASE-AUDIT.md](../../../analysis/CONTENT-DATABASE-AUDIT.md) §2.4 | Tabla histórica pre–7 programas; tras BATCH-23 el seed carga programa 3 con día 1 shell. Auditoría detallada post–oleada SVA: pendiente ISSUE-04. |

Decisión producto (2026-12-21): **sin fichas Manipura** en esta iteración → cierre por **editorial-dependency** según Scope de la issue.

## DF-05-03 — ordinales Manipura

| Ordinal | Estado seed | Marcador / notas |
|---------|-------------|------------------|
| 1 | Plan B activo | `[editorial-pending]` en [`plan-b-program-day-1.ts`](../../../../apps/api/prisma/seed/plan-b-program-day-1.ts); sembrado vía bucle `PLAN_B_PROGRAMS` en [`seed.ts`](../../../../apps/api/prisma/seed.ts) |
| 2–21 | No sembrado | Bloqueado hasta fichas **Recibido** en DOC-03.3 o evidencia enlazada |

## Criterio de reapertura (futuro seed editorial)

1. Crear **DOC-03.3** (o §4 equivalente) con títulos y trazabilidad Recibido.
2. Añadir `manipura-day-NN.ts` siguiendo layout Svadhisthana / Muladhara.
3. Cablear en `seed.ts` y **retirar** `manipura` de `PLAN_B_PROGRAMS` para los ordinales sustituidos.
4. Ampliar e2e con smoke por rango sembrado.

## Implementación técnica (este issue)

- **Sin cambios de lógica** en seed (Plan B se mantiene).
- E2e: aserciones explícitas `GET /content/programs/manipura` y día 1 con `[editorial-pending]`.

## Verificación

```bash
pnpm db:seed
pnpm --filter @camino/api test:e2e -- content.e2e-spec
pnpm lint
pnpm typecheck
```

**21/21** tests `content.e2e-spec` (2026-12-21), incl. 2 smoke `manipura` Plan B. `pnpm lint` y `pnpm typecheck` OK en raíz.