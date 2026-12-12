# Reglas de publicación GitHub (Camino)

## Repo y títulos

- Default repo: `3urega/camino` (override con `-Repo` o campo `repo` en manifest).
- **Título GitHub:** `BATCH-NN-ISSUE-XX: <Title from H2>` (colon, no em-dash `—`; mejor para PowerShell y encoding).

## Cuerpo

1. Líneas fijas del script (tracking id + link al `BATCH-NN.md` en la rama actual).
2. Contenido de la sección desde los metadatos (`- Status:` …) o solo bloques `###` según lo que lleve el markdown; el script publica el **SectionBody** parseado (todo bajo el H2 hasta el siguiente `##`).

No inventes alcance en el cuerpo de GitHub: debe coincidir con `docs/issues/BATCH-NN.md`.

## Idempotencia

| Estado en sección | Acción |
|-------------------|--------|
| `- GitHub: https://…` presente | `skipped` |
| Sin línea GitHub pero issue existente con id en título | `linked` + escribe línea en md |
| Sin issue remoto | `created` + escribe línea en md |

Tras éxito global: `- Publication: published` en cabecera del documento.

## Manifest (opcional)

Archivo: `docs/issues/manifest.BATCH-NN.json`

| Campo | Uso |
|-------|-----|
| `repo` | Opcional; si falta, `gh repo view` |
| `specDocument` | Trazabilidad; el agente puede enlazar en comentarios |
| `batchDocument` | Actualizar lista con URLs tras publicar |
| `issueDocument` | Ruta pasada al parser (obligatorio en manifest) |

No hay `bodyFile` por issue: el cuerpo vive en secciones del `issueDocument`.

## Comandos de verificación

```bash
gh auth status
gh issue list --repo 3urega/camino --search "BATCH-05-ISSUE-01 in:title" --state all --json number,url,title
```

## Pointer (`PROJECT-STATE`)

| Resultado | `next_action` |
|-----------|----------------|
| Publicación OK | `execute_issue` |
| Fallo `gh` / script | `publish_issues` |

## Diferencia con fidelization

| Fidelization | Camino |
|--------------|--------|
| `plan-to-issues` + muchos `.md` + manifest con `bodyFile` | `create-batch-issues` + un `BATCH-NN.md` |
| Borrar drafts al cerrar (kanban-board) | Conservar `BATCH-NN.md`; marcar done en repo |