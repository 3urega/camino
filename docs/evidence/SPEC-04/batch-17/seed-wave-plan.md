# Plan de oleadas — seed Muladhara 21×4

| Campo | Valor |
|-------|--------|
| Programa | `muladhara` (DOC-03.1) |
| Demo cerrado (BATCH-17) | Día **1** × 4 modalidades |
| Fuente inventario | [DOC-03.1](../../../00-product-definition/DOC-03.1.md) §3.1 índice, §4 inventario |

## Objetivo

Acercarse a **21 jornadas × 4 modalidades** sin bloquear el demo ni volcar todo DOC-03.1 en un único PR.

## Inventario editorial (resumen)

Según índice DOC-03.1 §3.1 (2026-12-15): días **1–21** con estado **Recibido**. La limitación actual es **ingeniería de seed**, no ausencia de texto en catálogo.

## Oleadas propuestas

| Oleada | Ordinales | Etapa (DOC-03.1) | Entregable técnico | Fuera de BATCH-17 |
|--------|-----------|------------------|--------------------|-------------------|
| **0** | 1 | — | Demo E2E (hecho) | — |
| **1** | 2–7 | Etapa 1 — Reconocer | Módulos `seed/muladhara-day-NN.ts`, ampliar `seed.ts` para upsert multi-día sin borrar días no tocados | Sí — batch/issue posteriores (STAGE-04 o post-MVP) |
| **2** | 8–14 | Etapa 2 — Comprender y transformar | Igual; revisar media por día según MEDIA-ASSET-POLICY | Sí |
| **3** | 15–21 | Etapa 3 — Integrar | Igual; día 21 cierre programa | Sí |

### Criterios de aceptación por oleada (cuando se ejecute)

1. Cada ordinal seedeado tiene **4 modalidades** y bloques trazables a DOC-03.1 §4.NN.
2. `GET /content/programs/muladhara` lista todos los ordinales seedeados.
3. `GET .../days/:ordinal` válido para cada ordinal de la oleada.
4. E2e: al menos smoke por oleada (conteo modalidades + ausencia de placeholder).
5. `pnpm db:seed` idempotente para el alcance de la oleada.

### No incluido en ninguna oleada automática

- Programas 2–7 (STAGE-05).
- Admin CMS / import CSV masivo.
- Texto inventado en código si DOC-03.1 marca día no recibido.

## Plan B — días parciales en inventario

Si en el futuro un día figura **pendiente** o contenido parcial en DOC-03.1:

| Política | Uso |
|----------|-----|
| **Skip (recomendado)** | No crear fila `EditorialDay` para ese ordinal hasta contenido **Recibido** completo. La API devuelve 404 para ese ordinal. |
| **No placeholder producto** | No usar cuerpos «placeholder» ni «fixture» en seed de producto (alineado SPEC-04 / HOME). |
| **Spike aislado** | Fixtures técnicos solo bajo rutas spike/evidencia, nunca sustituyendo `muladhara` demo en seed principal. |

## Dependencias

- Esquema Prisma editorial (SPEC-03 BATCH-14): sin cambio estructural previsto.
- Media: reutilizar fixtures dev `apps/api/public/media/muladhara/{NN}/{modality}/...` según existan; si falta AV, omitir `mediaRefs` (como días 2–4 modalidades en demo día 1).
- Mobile: BATCH-18+ asumen día **1** sugerido hasta que exista lógica de «jornada actual» en progreso local.

## Siguiente paso sugerido

Tras cerrar **BATCH-17**, priorizar **BATCH-18** (Home + API día demo). Oleada **1** (días 2–7) como issue/batch dedicado cuando STAGE-04 exija más jornadas en API.