---
name: next-etapa
description: Generate the next stage planning document (docs/planning/stages/STAGE-NN.md) from GLOBAL-PLAN and PROJECT-STATE after reading source-of-truth docs. Use when the user invokes /next-etapa.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Codely <support@codely.com> (https://codely.com)
  version: "1.0"
  license: MIT
---

# /next-etapa — Planning de etapa

> [!CRITICAL]
> Genera el documento de etapa directamente tras leer fuentes. No pidas aprobación previa. No sobrescribas un `STAGE-NN.md` existente. No hagas commit.

## Antes de escribir

Lee, en este orden:

1. [`.agents/skills/eurega-workflow/references/source-authority.md`](../eurega-workflow/references/source-authority.md)
2. `docs/governance/continuity/PROJECT-STATE.md`
3. `docs/planning/GLOBAL-PLAN.md` (tabla §3 y criterios de la etapa objetivo)
4. `AGENTS.md` — router para DOCs adicionales que GLOBAL-PLAN implique (p. ej. STACK §12 para STAGE-02)
5. [`references/stage-template.md`](../eurega-workflow/references/stage-template.md)

Si hay **conflicto** entre pointer y GLOBAL-PLAN, detente (§ source-authority).

## Elegir la etapa

1. Lista las filas STAGE-NN de GLOBAL-PLAN §3 en orden.
2. Prioridad:
   - Si `current.stage_id` está **in_progress** y **no** existe `docs/planning/stages/<stage_id>.md` → esa etapa (retrofill).
   - Si no, la **primera** etapa de la tabla sin archivo `docs/planning/stages/STAGE-NN.md`.
3. Si todas tienen archivo → detente e informa.

## Contenido del artefacto

Ruta: `docs/planning/stages/STAGE-NN.md`

Rellenar plantilla con:

- Propósito y resultado alineados a la **fila** de GLOBAL-PLAN (no inventar etapas).
- SPECs conocidas: enlazar archivos existentes en `docs/specs/`; marcar estado `completed`, `approved`, `draft` o `planned` según disco y PROJECT-STATE.
- STAGE-01: si la SPEC es SPEC-01 y está completed, reflejarlo.
- Fuentes consultadas: lista real de archivos leídos.

## Actualizar PROJECT-STATE

Seguir [pointer-transitions.md](../eurega-workflow/references/pointer-transitions.md):

- `current.stage_id` → etapa documentada
- `current.stage_document` → `docs/planning/stages/STAGE-NN.md`
- `next_action` → `plan_next_spec` si queda SPEC por generar; si todas las SPECs del checklist ya existen en disco, → `plan_next_batch` o mantener acción coherente con SPEC activa

No cambies `spec_id` salvo que el pointer estuviera incoherente y lo documentes en la nota bajo el YAML.

## Paradas (no escribir)

- `docs/planning/stages/STAGE-NN.md` ya existe
- No hay fila en GLOBAL-PLAN para esa STAGE
- Falta GLOBAL-PLAN o PROJECT-STATE

## Al terminar (mensaje al usuario)

En español, breve: qué archivo se creó, qué SPECs lista el checklist, **siguiente comando** (`/next-spec` o `/next-batch`).