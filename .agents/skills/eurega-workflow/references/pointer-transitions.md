# PROJECT-STATE — transiciones y `next_action`

Archivo: `docs/governance/continuity/PROJECT-STATE.md`. Mantener el bloque YAML existente; actualizar solo valores y la nota breve bajo el YAML.

## Campos `current` (referencia)

| Campo | Uso |
|-------|-----|
| `stage_id` | STAGE-NN |
| `stage_document` | `docs/planning/stages/STAGE-NN.md` si existe; si no, `docs/planning/GLOBAL-PLAN.md` |
| `spec_id` | SPEC-NN |
| `spec_document` | ruta al markdown de la SPEC |
| `batch_id` | BATCH-NN o `null` |
| `batch_document` | `docs/batches/BATCH-NN.md` o `null` |
| `issue_id` | p. ej. `BATCH-05-ISSUE-01` o `null` |
| `issue_document` | `docs/issues/BATCH-NN.md` o `null` |
| `next_action` | ver tabla abajo |

## Campos `status` (valores usados en Camino)

| Campo | Valores |
|-------|---------|
| `stage` | `completed`, `in_progress` |
| `spec` | `completed`, `approved`, `draft`, `in_progress` |
| `batch` | `null`, `planned`, `in_progress`, `completed` |
| `issue` | `null`, `pending`, `in_progress`, `completed` |

## `next_action` — valores y cuándo

| Valor | Significado |
|-------|-------------|
| `plan_next_stage` | Tras cerrar etapa; planificar la siguiente |
| `plan_stage_NN` | Crear planning de etapa (`/next-etapa`) |
| `plan_next_spec` | Generar siguiente SPEC (`/next-spec`) |
| `approve_spec` | SPEC generada; esperar aprobación humana |
| `plan_next_batch` | SPEC aprobada; crear siguiente batch |
| `start_batch_NN` | Batch conocido pero sin archivo/issues aún |
| `publish_issues` | Issues en repo pero GitHub falló o no se publicó; reintentar `/publish-github-issues` |
| `execute_issue` | Implementar issue actual (`/next-issue`) |
| `complete_batch` | Cerrar batch en checklist SPEC |
| `complete_spec` | Cerrar SPEC y etapa si aplica |

## Transiciones típicas (skills)

| Tras skill | `next_action` sugerido |
|------------|------------------------|
| `/next-etapa` | `plan_next_spec` (o `approve_spec` si la SPEC ya existe en disco) |
| `/next-spec` | `approve_spec` |
| Usuario aprueba SPEC | `plan_next_batch` o `start_batch_NN` |
| `/next-batch` (fin) | `execute_issue` |
| `/next-issue` (issue hecha) | `execute_issue` (siguiente) o `complete_batch` |

## Integridad

- `batch_document` debe existir en disco si `batch_id` no es `null` (salvo transición intermedia documentada en la nota).
- `issue_document` apunta al **archivo** de issues del batch, no a un issue por archivo.
- Actualizar pointer en la **misma** sesión que se crea el artefacto hijo.