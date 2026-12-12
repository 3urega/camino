---
name: publish-github-issues
description: >-
  Publish GitHub issues for a Camino batch from docs/issues/BATCH-NN.md via gh and
  scripts/publish-github-issues.ps1. Use when create-batch-issues finishes, the user
  asks to publish or upload issues, or /publish-github-issues runs with a batch number.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Codely <support@codely.com> (https://codely.com)
  version: "1.1"
  license: MIT
---

# Publicar issues en GitHub (paso 2)

Repositorio por defecto: **`3urega/camino`** (el script resuelve el remoto con `gh repo view` si trabajas en ese clone).

**Prerrequisito:** [`create-batch-issues`](../create-batch-issues/SKILL.md) (o `/next-batch`) ha creado `docs/issues/BATCH-NN.md` con secciones `## BATCH-NN-ISSUE-XX`. Si solo existe el batch sin ese archivo, ejecuta **`/create-batch-issues <n>`** primero.

**Después de publicar:** implementar con [`next-issue`](../next-issue/SKILL.md). En Camino **no** se borran los markdown al cerrar issues en GitHub (trazabilidad); se marcan `done` y se mantienen URLs.

```text
[create-batch-issues] → docs/issues/BATCH-NN.md  →  [publish-github-issues]  →  GitHub  →  /next-issue
```

Cuándo se encadena desde `create-batch-issues`, **este flujo es obligatorio** en la misma sesión (paso 8 de esa skill).

## Cuándo usar

- El usuario dice: *publica las issues*, *sube a GitHub*, `/publish-github-issues 5`.
- `docs/issues/BATCH-NN.md` existe (`Publication: pending` o faltan `- GitHub:` en alguna sección).
- Tras escribir issues nuevas en `create-batch-issues` (siempre ejecutar publicación a continuación).

**No usar** si no hay `docs/issues/BATCH-NN.md`: genera el desglose antes.

## Prerrequisitos

1. **GitHub CLI** (`gh`).
2. **Autenticación** — el agente ejecuta:

```bash
gh auth status
```

Si falla: intentar `gh auth login` o `GH_TOKEN` con scope `repo` **antes** de pedir al usuario.

3. Cada issue del documento sigue [issue-contract.md](../create-batch-issues/references/issue-contract.md) (inglés).

## Publicación de un batch

### 1. Fuente: documento de issues (no archivos sueltos por slug)

En Camino **una issue = una sección** dentro de:

`docs/issues/BATCH-NN.md`

Opcional: manifiesto JSON para CI o reintentos:

`docs/issues/manifest.BATCH-NN.json`

```json
{
  "repo": "3urega/camino",
  "specDocument": "docs/specs/SPEC-02-stack-validation-spike.md",
  "batchDocument": "docs/batches/BATCH-05.md",
  "issueDocument": "docs/issues/BATCH-05.md"
}
```

Ejemplo publicado: [`docs/issues/manifest.BATCH-05.json`](../../../docs/issues/manifest.BATCH-05.json).

El script lee las secciones `## BATCH-NN-ISSUE-XX …` y crea **un issue de GitHub** por sección.

### 2. Ejecutar el publicador (raíz del monorepo)

```powershell
# Por batch (recomendado)
powershell -NoProfile -File scripts/publish-github-issues.ps1 -IssueDocument docs/issues/BATCH-NN.md

# O vía manifiesto
powershell -NoProfile -File scripts/publish-github-issues.ps1 -Manifest docs/issues/manifest.BATCH-NN.json
```

Salida: JSON `[{ "id", "url", "action" }]` con `action` en `created` | `linked` | `skipped` | `dry-run`.

Detalle de reglas y títulos: [`references/github-publish.md`](references/github-publish.md).

### 3. Verificar y deduplicar

```bash
gh issue list --repo 3urega/camino --limit 20
```

Antes de crear:

- Si la sección ya tiene `- GitHub: https://…`, el script **omite** (`skipped`).
- Si existe un issue abierto con el mismo `BATCH-NN-ISSUE-XX` en el título, el script **enlaza** (`linked`) sin duplicar.

Si encuentras un issue **antiguo** que cubre el mismo alcance con otro título (monolito vs desglose nuevo), **ciérralo** con comentario que enlace a los números nuevos (`gh issue close N --comment "..."`). No lo hagas en silencio si cambia el alcance acordado en SPEC.

### 4. Actualizar documentación tras publicar

El script actualiza en `docs/issues/BATCH-NN.md`:

- Cabecera `Publication: published` (y `Record` del batch si aplica).
- Tras cada `Depends on:` → línea `- GitHub: <url>`.

El **agente** además:

1. En [`docs/batches/BATCH-NN.md`](../../../docs/batches/BATCH-05.md): en la lista de issues, añadir enlace al issue de GitHub junto al ancla al markdown (si aún no está).
2. En [`PROJECT-STATE.md`](../../../docs/governance/continuity/PROJECT-STATE.md): `next_action` → `execute_issue`; `issue_id` = primera issue pendiente del **List**.
3. No hagas commit salvo que el usuario lo pida.

Devuelve al usuario las **URLs en orden del List** + orden de implementación (`Depends on`).

### 5. Si falla `gh`

- No declares publicación exitosa si el script terminó con error.
- `PROJECT-STATE` → `next_action: publish_issues`.
- Los borradores en `docs/issues/` quedan para reintentar `/publish-github-issues <n>`.

## Una sola issue (manual)

Solo si hace falta republicar una sección sin script (no habitual):

```bash
gh issue create --repo 3urega/camino \
  --title "BATCH-05-ISSUE-01: Spike OpenAPI endpoints" \
  --body-file path/to/body-snippet.md
```

Usa `:` en el título, **no** em-dash `—`. El cuerpo debe incluir tracking id y enlaces a SPEC/batch (el script lo monta solo).

## Flujo del agente

1. Normalizar `<batch>` → `BATCH-NN`; comprobar que existe `docs/issues/BATCH-NN.md`.
2. `gh auth status` → si OK, ejecutar script (`-IssueDocument` o `-Manifest`).
3. Si `Publication` ya es `published` y todas las secciones tienen GitHub → informar y alinear pointer a `execute_issue`.
4. Listar URLs creadas/enlazadas; mencionar duplicados cerrados si aplicó.
5. Actualizar batch + `PROJECT-STATE` como en §4.
6. Siguiente paso sugerido: **`/next-issue`**.

## Formato del cuerpo en GitHub

Derivado de cada sección del contrato: metadatos (Status, Depends on), luego `### Result` … `### References`. Cabecera automática del script:

- `Tracking ID: BATCH-NN-ISSUE-XX`
- Enlace al archivo en el repo (`Source of truth`)

Plantilla de redacción en repo: [`how-to-build-each-issue.md`](../../../docs/issues/how-to-build-each-issue.md).

## Qué no hace

- No genera el desglose (`create-batch-issues`).
- No implementa código (`next-issue`).
- No borra `docs/issues/BATCH-NN.md` al cerrar en GitHub.

## Relacionado

- [`create-batch-issues`](../create-batch-issues/SKILL.md) — paso 1 + encadena este paso
- [`next-issue`](../next-issue/SKILL.md) — implementar
- [`docs/issues/README.md`](../../../docs/issues/README.md) — índice del flujo