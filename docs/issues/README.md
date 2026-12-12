# Borradores de issues (docs/issues/)

Borradores **locales** del monorepo **Camino de Conciencia** antes y durante la sincronización con GitHub.

La fuente de verdad del desglose es el repositorio (no el tracker). El puntero vivo está en [`docs/governance/continuity/PROJECT-STATE.md`](../governance/continuity/PROJECT-STATE.md).

## Flujo (3 pasos)

| Paso | Comando / skill | Salida |
|------|------------------|--------|
| 1 | `/next-batch` o `/create-batch-issues <n>` | `docs/issues/BATCH-NN.md` **y** issues en GitHub (paso 2 encadenado) |
| 2 | `/publish-github-issues <n>` *(solo si falló el paso 1)* | Reintentar `scripts/publish-github-issues.ps1` |
| 3 | `/next-issue` | Implementar → cerrar en GitHub → actualizar documento y pointer |

```text
SPEC + BATCH  →  docs/issues/BATCH-NN.md  →  GitHub  →  /next-issue  →  close  →  marcar cerrado en repo
```

## Archivos

| Patrón | Propósito |
|--------|-----------|
| `BATCH-NN.md` | **Un documento por batch**: cabecera (SPEC, batch, `Publication`) + lista con checkboxes + **una sección por issue** (`BATCH-NN-ISSUE-XX`). Cuerpo en **inglés** según [issue-contract](../../.agents/skills/create-batch-issues/references/issue-contract.md). |
| `manifest.BATCH-NN.json` | *(Opcional)* `repo`, `specDocument`, `batchDocument`, `issueDocument` para `publish-github-issues.ps1 -Manifest`. Ejemplo: [`manifest.BATCH-05.json`](manifest.BATCH-05.json). |
| `README.md` | Este índice operativo |

**Diferencia con otros repos Eurega:** aquí **no** hay un `.md` por issue suelta; todas las issues del batch viven en el mismo `BATCH-NN.md`. No crear `docs/issues/ISSUE-01.md` ni archivos sueltos por título.

### Cómo construir cada issue (paso 1)

Guía completa adaptada al flujo Camino (equivalente a *plan-to-issues* en otros repos): **[`how-to-build-each-issue.md`](how-to-build-each-issue.md)** — cuándo usar, entradas (SPEC + batch), plantilla sección a sección, corte vertical, manifest opcional y qué no hacer.

Resumen del contrato (texto de las issues en **inglés**):

| Sección | Qué va ahí |
|---------|------------|
| **Result** | 1–3 frases observables al cerrar la issue |
| **Scope** / **Out of scope** | Corte vertical y límites (equivalente a alcance In/Fuera) |
| **Contracts** | Solo contratos que la SPEC ya declare y esta issue cambie |
| **Acceptance criteria** | Checkboxes comprobables, no lista de tareas |
| **Verification** | Comandos `pnpm` y tests que demuestran los criterios |
| **References** | SPEC, batch, `AGENTS.md`, rutas de código |
| **Record** | Origen, publicación, URL GitHub cuando exista |

Contrato formal: [issue-contract.md](../../.agents/skills/create-batch-issues/references/issue-contract.md). Corte y **varias etapas vs varias issues** (vertical slicing en ambos niveles): [issue-guidelines.md](../../.agents/skills/create-batch-issues/references/issue-guidelines.md). Ejemplo multi-issue: [`BATCH-05.md`](BATCH-05.md).

### Cabecera del documento

- `Publication: pending` — aún no hay issues en GitHub (o no enlazadas).
- `Publication: published` — cada issue lleva en su sección **Record** la URL de GitHub (`https://github.com/.../issues/N`).
- `Status` del documento: `draft` hasta que el batch cierre; las issues individuales pasan `pending` → `in_progress` → `done`.

## Inventario actual

| Archivo | Batch | SPEC | Publicación |
|---------|-------|------|-------------|
| [`BATCH-05.md`](BATCH-05.md) | BATCH-05 API OpenAPI + móvil | SPEC-02 | `published` ([#1](https://github.com/3urega/camino/issues/1), [#2](https://github.com/3urega/camino/issues/2)) |
| [`BATCH-06.md`](BATCH-06.md) | BATCH-06 Reanimated Android | SPEC-02 | `published` ([#3](https://github.com/3urega/camino/issues/3) cerrada) |
| [`BATCH-07.md`](BATCH-07.md) | BATCH-07 Skia Home + actividad | SPEC-02 | `published` ([#4](https://github.com/3urega/camino/issues/4), [#5](https://github.com/3urega/camino/issues/5) cerradas) |
| [`BATCH-08.md`](BATCH-08.md) | BATCH-08 Audio + vídeo | SPEC-02 | `published` ([#6](https://github.com/3urega/camino/issues/6), [#7](https://github.com/3urega/camino/issues/7)) |

## Publicar en GitHub

Requisitos: CLI [`gh`](https://cli.github.com/) autenticada (`gh auth login`) y permisos de crear issues en el remoto del monorepo.

Guía completa: [`.agents/skills/publish-github-issues/SKILL.md`](../../.agents/skills/publish-github-issues/SKILL.md) (auth, script, verificación, dedupe, actualizar batch y pointer). Se ejecuta **automáticamente** al final de `create-batch-issues` / `next-batch`.

Manual o reintento (`next_action: publish_issues`):

```powershell
powershell -NoProfile -File scripts/publish-github-issues.ps1 -IssueDocument docs/issues/BATCH-05.md
```

Reglas previstas para la publicación:

1. SPEC del batch **approved** y `docs/issues/BATCH-NN.md` ya creado (paso 1).
2. **Una issue de GitHub** = un `BATCH-NN-ISSUE-XX` (título incluye el id).
3. Cuerpo en GitHub derivado del contrato + enlaces a `docs/batches/BATCH-NN.md`, SPEC y rutas de código citadas en Scope.
4. **No duplicar:** si ya hay issue con el mismo id en el Record, enlazar en lugar de crear otra.
5. Tras publicar: `Publication: published`, URLs en **Record**, `PROJECT-STATE` → `next_action: execute_issue` (salvo que se indique otra cosa).

## Después de cerrar en GitHub

1. Marcar la issue en la **List** del `BATCH-NN.md` (`[x]`) y `Status: done` en su sección.
2. Dejar la URL en **Record** (historial del spike / trazabilidad).
3. Actualizar `PROJECT-STATE` (siguiente `issue_id`, `status.issue`, `next_action`).
4. **No borrar** el `BATCH-NN.md` cuando el batch termine: el documento es archivo de trazabilidad. Solo evitar borradores huérfanos *fuera* de este esquema (p. ej. `*-draft.md` sueltos sin batch).

Cuando el **batch** completo esté cerrado, marcar el batch en la SPEC y en [`docs/batches/BATCH-NN.md`](../batches/BATCH-05.md) según el framework Eurega.

## Skills

| Skill | Ruta |
|-------|------|
| Crear batch + issues | [`.agents/skills/next-batch/SKILL.md`](../../.agents/skills/next-batch/SKILL.md) |
| Solo issues (batch ya existe) | [`.agents/skills/create-batch-issues/SKILL.md`](../../.agents/skills/create-batch-issues/SKILL.md) |
| Publicar en GitHub (o reintentar) | `.agents/skills/publish-github-issues/SKILL.md` |
| Implementar issue activa | [`.agents/skills/next-issue/SKILL.md`](../../.agents/skills/next-issue/SKILL.md) |

Marco y transiciones del pointer: [`.agents/skills/eurega-workflow/`](../../.agents/skills/eurega-workflow/).

## Navegación rápida

- Router agentes: [`AGENTS.md`](../../AGENTS.md) — tabla «Crear issues de un batch» y comandos `/next-*`.
- Catálogo `docs/`: [`docs/README.md`](../README.md).