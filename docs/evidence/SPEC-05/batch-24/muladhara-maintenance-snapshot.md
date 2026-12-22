# Muladhara — snapshot de mantenimiento (BATCH-24)

| Campo | Valor |
|-------|--------|
| Batch | BATCH-24 |
| Issue | BATCH-24-ISSUE-04 |
| Fecha | 2026-12-22 |
| Política | **Sin re-seed** 2–21; mantenimiento y regresión únicamente |

## Confirmación editorial en repo

| Programa | Ordinales en seed | Modalidades | Layout | Fuente |
|----------|-------------------|-------------|--------|--------|
| `muladhara` | **1–21** | 4 c/u | Día 1 por modalidad; 2–21 shared-on-principiante | DOC-03.1 §4, módulos `apps/api/prisma/seed/muladhara-day-*.ts` + `muladhara-shared-day.ts` |

No se crearon issues de parche ni cambios en módulos Muladhara durante ISSUE-01–03 de BATCH-24.

## Alineación con auditoría de BD

Referencia: [`CONTENT-DATABASE-AUDIT.md`](../../../analysis/CONTENT-DATABASE-AUDIT.md) (informe 2026-12-21).

- **21 jornadas** × **4 modalidades**; bloques por día coherentes con layout compartido (15–18 bloques según cierre/referencias/idea).
- Hallazgos ya documentados en auditoría (sin reabrir en este batch): meditaciones placeholder en MUL 13–20, `sortOrder` práctica en 20, multimedia solo en MUL día 1 principiante.
- **Manipura / Svadhisthana** ampliados en BATCH-24; Muladhara permanece la línea base de regresión.

## Regresión API (e2e)

Ejecutado **2026-12-22**:

```bash
pnpm --filter @camino/api test:e2e -- content.e2e-spec
```

| Prueba relevante MUL | Resultado |
|----------------------|-----------|
| `GET .../muladhara` days 1–21 | PASS |
| Day 2 shared-on-principiante | PASS |
| Day 21 experto | PASS |

**21/21** tests en `content.e2e-spec.ts`.

## Verificación monorepo

**2026-12-22:** `pnpm lint` y `pnpm typecheck` en raíz — OK.

## Pendientes fuera de BATCH-24

- Experiencia móvil agrupada (ORIENTATION D2) es evolución de producto; no altera seed ni contrato API.
- Re-seed Muladhara solo si DOC-03.1 o auditoría exigen parche explícito (nueva issue).