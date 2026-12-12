# Cómo construir cada issue (docs first)

Repositorio: monorepo **Camino de Conciencia** (no un roadmap suelto como única fuente).

**Paso 1** del flujo de issues (redactar + **publicar en GitHub** en la misma sesión vía [create-batch-issues](../../.agents/skills/create-batch-issues/SKILL.md)). **Reintento GitHub:** [publish-github-issues](../../.agents/skills/publish-github-issues/SKILL.md). **Paso 3:** implementar con [`/next-issue`](../../.agents/skills/next-issue/SKILL.md) (ver [`docs/issues/README.md`](README.md)).

```text
SPEC + BATCH  →  [create-batch-issues]  →  docs/issues/BATCH-NN.md
                                                    ↓
                                          [publish-github-issues]  →  GitHub
                                                    ↓
                                          [next-issue] implement → close → actualizar BATCH-NN.md + pointer
```

Equivalente Eurega al *plan-to-issues* de otros repos: aquí la skill es **[`create-batch-issues`](../../.agents/skills/create-batch-issues/SKILL.md)** (`/create-batch-issues <n>`) o **`/next-batch`** cuando también hay que crear el archivo de batch.

## Cuándo usar

- La **SPEC** está aprobada y el **batch** `docs/batches/BATCH-NN.md` ya existe en el checklist de esa SPEC.
- El puntero o el usuario piden desgranar un batch: *crea las issues del batch 5*, `/create-batch-issues 5`, o `/next-batch` tras SPEC approved.
- Tras escribir `docs/issues/BATCH-NN.md`, la skill **publica** en GitHub (`gh` + `scripts/publish-github-issues.ps1`). No dupliques publicación a mano salvo reintento.

**No sustituye** a la SPEC ni al batch: las issues **implementan** el alcance del batch, no redefinen producto.

## Entrada

Lee en este orden (la skill lo obliga):

1. [`docs/governance/continuity/PROJECT-STATE.md`](../governance/continuity/PROJECT-STATE.md) — SPEC vigente.
2. `docs/specs/SPEC-NN-*.md` — resultado del batch, contratos, estrategia de verificación.
3. `docs/batches/BATCH-NN.md` — objetivo y alcance del lote.
4. [`AGENTS.md`](../../AGENTS.md) y los DOC/rutas de código que SPEC y batch citen para ese batch.

El número de batch llega como argumento (`5`, `05`, `BATCH-5`). **No** elijas el batch solo desde el pointer si el comando es `/create-batch-issues <n>`.

## Salida (obligatoria)

1. **Un documento por batch:** `docs/issues/BATCH-NN.md`
   - Cabecera con enlaces a SPEC y batch, `Publication: pending`.
   - Sección **List** con checkboxes (`BATCH-NN-ISSUE-01 Title`, …).
   - **Una sección H2 por issue** (`## BATCH-NN-ISSUE-01 …`) con el contrato completo.
   - **Inglés** en todo el cuerpo de las issues (aunque esta guía esté en español).

2. **Enlaces desde el batch:** en `docs/batches/BATCH-NN.md`, la lista de issues apunta a los encabezados de `docs/issues/BATCH-NN.md`.

3. **`PROJECT-STATE`:** batch actual, primera issue, `issue_document`, `next_action: execute_issue` tras publicar en GitHub (o `publish_issues` si `gh` falló).

4. **`manifest.BATCH-NN.json`** *(opcional hasta existir publish-github-issues)*:

```json
{
  "repo": "OWNER/camino",
  "specDocument": "docs/specs/SPEC-02-stack-validation-spike.md",
  "batchDocument": "docs/batches/BATCH-05.md",
  "issueDocument": "docs/issues/BATCH-05.md",
  "issues": [
    {
      "id": "BATCH-05-ISSUE-01",
      "title": "Spike OpenAPI endpoints",
      "section": "BATCH-05-ISSUE-01 Spike OpenAPI endpoints"
    }
  ]
}
```

5. **No** actualices un “roadmap suelto” con tabla de drafts salvo que el batch/SPEC lo exija; la trazabilidad vive en batch + `docs/issues/BATCH-NN.md`.

## Plantilla de cada issue (contrato)

Cada sección `## BATCH-NN-ISSUE-XX …` debe llevar **exactamente** estas subsecciones, en este orden. Plantilla canónica: [issue-contract.md](../../.agents/skills/create-batch-issues/references/issue-contract.md).

### Correspondencia con guías tipo “plan-to-issues”

| Guía genérica (roadmap) | Contrato Camino (inglés en el `.md`) |
|-------------------------|--------------------------------------|
| Objetivo | **Result** — 1–3 frases observables al terminar |
| Contexto | Metadatos (`Status`, `Depends on`) + **References** |
| Alcance (tabla In / Fuera) | **Scope** + **Out of scope** (texto; tabla opcional dentro de Scope) |
| Criterios de aceptación | **Acceptance criteria** — checkboxes comprobables |
| Capas / archivos | **Scope** (rutas reales del monorepo) |
| Issues relacionadas | **Depends on** + orden en **List** |
| Contratos API/eventos/BD | **Contracts** — solo lo que la SPEC ya declara y esta issue cambia; `None` si no aplica |
| Cómo probar | **Verification** — `pnpm typecheck`, `lint`, `test` según `AGENTS.md` + estrategia SPEC |
| Trazabilidad / GitHub | **Record** — `Publication: pending` hasta publicar; luego URL de GitHub |

Ejemplo real en el repo: [`BATCH-05.md`](BATCH-05.md).

### Metadatos bajo el título H2

```markdown
## BATCH-05-ISSUE-01 Spike OpenAPI endpoints

- Status: pending
- SPEC: SPEC-02
- Batch: BATCH-05
- Depends on: none
```

- Identificador: `BATCH-NN-ISSUE-01` (dos dígitos, orden de ejecución).
- `Depends on`: otras issues **del mismo** `BATCH-NN.md`, o `none` en la primera.

### Cuerpo mínimo (copiar estructura, redactar contenido)

```markdown
### Result

(What someone can observe when done: URL, command output, screen, test green.)

### Scope

(One vertical slice: apps, packages, docs/evidence paths touched.)

### Out of scope

(Explicitly defer to ISSUE-02, other batches, or SPEC exclusions.)

### Contracts

(OpenAPI paths, Prisma tables, shared types: only if SPEC/batch already declare them and this issue changes them.)

### Acceptance criteria

- [ ] Observable condition 1
- [ ] Observable condition 2

### Verification

(Exact pnpm commands + which tests prove which criteria.)

### References

- [SPEC-02](...)
- [BATCH-05](...)
- [AGENTS.md](../../AGENTS.md)
- Code paths under apps/ or packages/
```

**Títulos en List y H2:** usa `:` si hace falta separar ideas; **no** uses el carácter em-dash `—` (encoding en scripts Windows).

## Corte vertical

Mismas reglas que en [issue-guidelines.md](../../.agents/skills/create-batch-issues/references/issue-guidelines.md):

| Pregunta | Respuesta buena |
|----------|-----------------|
| ¿Qué valor se puede ver o ejecutar? | Un flujo de punta a punta (API + prueba, o pantalla + llamada API), no “solo controller”. |
| ¿Cuántas capas toca? | Las que ese flujo necesite en **una** issue. |
| ¿Tamaño del batch? | Las **menos** issues que cubran el batch; típico **2–7** en spikes; no una mega-issue por todo el batch. |

**Incorrecto:** ISSUE-01 solo Nest controller; ISSUE-02 el service.

**Correcto:** ISSUE-01 expone GET/POST spike documentados en Swagger, con tests e evidencia en `docs/evidence/…`; ISSUE-02 pantalla móvil que consume ese API.

Orden del manifest / **List** = orden de dependencias. La primera no depende de otra del mismo archivo.

## Varias etapas y vertical slicing

**STAGE-0N** (planning de producto) no es lo mismo que etapas **dentro** de una issue.

| Nivel | Qué es | Dónde se ve |
|-------|--------|-------------|
| Varios slices del batch | Varias issues (`ISSUE-01`, `02`, …) | Secciones H2 en `BATCH-NN.md`, `Depends on` |
| Varios pasos en un slice | Etapas de implementación de **una** issue | **Acceptance criteria** ordenados y, si hace falta, **### Implementation stages** (opcional, inglés) |

**Por defecto:** si hay varios incrementos observables, **crea varias issues** (cada una vertical). Ejemplo en el repo: BATCH-05 separa API spike (ISSUE-01) y pantalla móvil (ISSUE-02).

**Dentro de una issue:** solo cuando un solo Result agrupa pasos que no merecen issue propia. Cada etapa debe aportar algo verificable de punta a punta (misma regla que el corte vertical); **no** secuencias del tipo «primero controller, después service». Detalle y tabla de ejemplos: [issue-guidelines.md § Varias etapas](../../.agents/skills/create-batch-issues/references/issue-guidelines.md).

Al ejecutar, `/next-issue` implementa la issue activa hasta cerrar **todos** los criterios; no avanza el pointer a la siguiente issue del batch hasta entonces.

## Flujo del agente (paso 1)

1. Normalizar `<n>` → `BATCH-NN`; comprobar SPEC, batch existente y que **no** exista ya `docs/issues/BATCH-NN.md`.
2. Leer resultado y alcance del batch en SPEC + documento batch; localizar contratos solo en fuentes citadas.
3. Partir en cortes verticales; asignar `BATCH-NN-ISSUE-01`, `02`, …
4. Escribir `docs/issues/BATCH-NN.md` en inglés, contrato completo por issue; cerrar el archivo con la línea Turbotuga™ del contrato.
5. Actualizar enlaces en `docs/batches/BATCH-NN.md` y checklist SPEC (`in_progress`); actualizar `PROJECT-STATE`.
6. Publicar con [publish-github-issues](../../.agents/skills/publish-github-issues/SKILL.md) y decir al usuario: URLs de GitHub, ruta del documento, siguiente `/next-issue`.

## No hacer

- Omitir la publicación al final de `create-batch-issues` (siempre encadenar `publish-github-issues`).
- Sobrescribir un `docs/issues/BATCH-NN.md` ya existente.
- Preguntar cuántas issues ni pedir aprobación del desglose (la skill decide).
- Inventar contratos que la SPEC no declare.
- Crear un `.md` por issue suelta (`tenant-api.md`) salvo migración excepcional acordada.
- Duplicar issues ya publicadas (revisar **Record** y `gh issue list` si dudas).

## Relacionado

- [`docs/issues/README.md`](README.md) — resumen del flujo repo ↔ GitHub
- [`.agents/skills/create-batch-issues/SKILL.md`](../../.agents/skills/create-batch-issues/SKILL.md) — comando y paradas
- [`.agents/skills/next-batch/SKILL.md`](../../.agents/skills/next-batch/SKILL.md) — batch + issues en un paso
- [`.agents/skills/publish-github-issues/SKILL.md`](../../.agents/skills/publish-github-issues/SKILL.md)
- [`.agents/skills/next-issue/SKILL.md`](../../.agents/skills/next-issue/SKILL.md) — implementación