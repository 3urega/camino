# Plan de oleadas — SPEC-05 (continuación batch-17)

| Campo | Valor |
|-------|--------|
| SPEC | SPEC-05 |
| Batch | BATCH-23-ISSUE-03 |
| Fecha | 2026-12-21 |
| Predecesor | [SPEC-04 batch-17 seed-wave-plan](../../SPEC-04/batch-17/seed-wave-plan.md) |

## Objetivo

Documentar **qué hay ya en seed** tras BATCH-23 y **qué oleadas** corresponden a BATCH-24/25, sin duplicar trabajo ya hecho en Muladhara 2–21 ni en Svadhisthana 1–7.

## Estado base (post BATCH-23)

| journeyOrder | slug | Días en seed | Tipo | Fuente en repo |
|--------------|------|--------------|------|----------------|
| 1 | `muladhara` | **1–21** | Editorial completo | `prisma/seed/muladhara-day-*.ts`, [`seed.ts`](../../../../apps/api/prisma/seed.ts) |
| 2 | `svadhisthana` | **1–7** | Editorial (etapa Reconocer) | `prisma/seed/svadhisthana-day-*.ts` |
| 3 | `manipura` | **1** | Plan B (DF-05-03) | [`plan-b-program-day-1.ts`](../../../../apps/api/prisma/seed/plan-b-program-day-1.ts) |
| 4 | `anahata` | **1** | Plan B | idem |
| 5 | `vishuddha` | **1** | Plan B | idem |
| 6 | `ajna` | **1** | Plan B | idem |
| 7 | `sahasrara` | **1** | Plan B | idem |

- Catálogo API: **7 programas** (`GET /content/programs`) — [issue-02-seven-program-seed.md](./issue-02-seven-program-seed.md).
- Jornada mínima cargable: [df-05-01-minimum-loadable-day.md](./df-05-01-minimum-loadable-day.md).
- Inventario real en BD: [CONTENT-DATABASE-AUDIT.md](../../../analysis/CONTENT-DATABASE-AUDIT.md).

## Adelantos respecto al plan SPEC-04 batch-17

Las oleadas 1–3 del plan Muladhara (días 2–21) **ya están implementadas** en el seed actual (trabajo previo STAGE-04 / contenido integrado). BATCH-24 **no** debe re-sembrar ordinales MUL 2–21 salvo **corrección editorial** o alineación con inventario actualizado.

Svadhisthana días **1–7** están cargados; el hueco principal del programa 2 es **días 8–21**.

## Oleadas propuestas — BATCH-24

Alcance SPEC-05: ampliación Muladhara (mantenimiento) + programas **2–3** según inventario.

| Oleada | Alcance | Entregable técnico | Notas |
|--------|---------|-------------------|--------|
| **A** | Svadhisthana **8–14** | Módulos `seed/svadhisthana-day-NN.ts`, ampliar `seed.ts` | DOC-03.2 u oleada acordada; smoke e2e por rango |
| **B** | Svadhisthana **15–21** | Idem | Cierre de etapa / programa 2 si inventario lo permite |
| **C** | Programa 2 **refuerzo** | Solo si auditoría pide parches en 1–7 | No repetir días ya correctos |
| **D** | Programa 3 **manipura** | Sustituir Plan B día 1 → días editoriales reales cuando exista DOC/inventario | Sin inventar 21×4 en un solo issue |

### Criterios de aceptación por oleada (cuando se ejecute BATCH-24)

1. Cada ordinal nuevo tiene modalidades y bloques trazables a documentación de producto (no texto masivo inventado en código).
2. `GET /content/programs/:slug` lista ordinales seedeados.
3. `GET .../days/:ordinal` válido; modalidades `length ≥ 1` (DF-05-01).
4. E2e smoke por oleada (conteo programas/días según alcance del issue).
5. `pnpm db:seed` idempotente para el alcance de la oleada.

**Fuera de BATCH-24:** programas 4–7 editorial completo (BATCH-25); admin (BATCH-26); mobile multi-programa (BATCH-27).

## Oleadas propuestas — BATCH-25

Programas **4–7** (`anahata`, `vishuddha`, `ajna`, `sahasrara`): pasar de shell Plan B a jornadas editoriales según inventario cliente.

| Oleada | Alcance | Criterio |
|--------|---------|----------|
| **1** | Programas 4–5, días según inventario | Reemplazar `[editorial-pending]`; 21×4 solo con material |
| **2** | Programas 6–7, idem | Registrar dependencias editoriales en evidencia |

Objetivo global SPEC-05: **7×21×4** solo donde el material lo permita; el cierre SPEC-05 (BATCH-28) debe declarar % alcanzado y remanente.

## Plan B y skip (heredado batch-17)

| Política | Uso |
|----------|-----|
| **Skip** | No crear `EditorialDay` para ordinal sin contenido **Recibido** en catálogo |
| **Plan B shell** | Un día 1 con `[editorial-pending]` solo hasta BATCH-25 (ya aplicado en 3–7) |
| **No placeholder producto** | Sin cuerpos «lorem» ni pedagogía fingida en seed de producto |

## Dependencias

- Esquema Prisma editorial (SPEC-03): sin cambio estructural previsto para oleadas.
- Media: [MEDIA-ASSET-POLICY.md](../../../03-engineering/MEDIA-ASSET-POLICY.md); omitir `mediaRefs` si no hay asset.
- Mobile: expansión `programHasEditorialApi` y Home → **BATCH-27** (no BATCH-24).

## Siguiente paso

Generar **BATCH-24** (`/next-batch`) priorizando oleada **A** (Svadhisthana 8–14) salvo decisión de producto contraria.