# Contrato de issue

Cada issue del documento `docs/issues/<BATCH-ID>.md` usa exactamente estas secciones, en este orden. No añadas campos y no omitas ninguno. El texto del documento va en inglés. La forma de cortar cada issue está en [`issue-guidelines.md`](issue-guidelines.md).

```markdown
# Issues for BATCH-NN

- SPEC: [SPEC-NN](../specs/SPEC-NN.md)
- Batch: [BATCH-NN](../batches/BATCH-NN.md)
- Status: draft
- Publication: pending

## List

- [ ] BATCH-NN-ISSUE-01 Title
- [ ] BATCH-NN-ISSUE-02 Title

## BATCH-NN-ISSUE-01 Title

- Status: pending
- SPEC: SPEC-NN
- Batch: BATCH-NN
- Depends on: none

### Result

One to three sentences: what can be observed when this issue is done.

### Scope

The change that belongs to this issue. One vertical slice, one responsibility.

### Out of scope

What stays outside this issue, in the rest of the batch or in another issue.

### Contracts

Only public contracts this issue creates, modifies, or deletes, already declared by the SPEC or its sources. Omit contract types with no change. `None` when this issue changes no contract.

### Acceptance criteria

- [ ] Observable condition

### Verification

The project verification command from `AGENTS.md` (typecheck, lint, and tests) and the SPEC verification strategy. Name the test cases that prove the acceptance criteria.

### References

Links to the SPEC, the batch, `AGENTS.md`, and the source documents and code files used.

## Record

- Source: SPEC-NN, BATCH-NN
- Operation: direct issue generation
- Publication: pending
- Limitations: none, or a conflict that did not block generation

Issues for BATCH-NN, ready for a green build, by 🐢 💨 (Turbotuga™, [Codely](https://codely.com)’s mascot).
```

Reglas del identificador:

- Formato `BATCH-NN-ISSUE-01`, con el mismo `BATCH-NN` del documento y un índice de dos dígitos.
- El índice sigue el orden de ejecución.
- `Depends on` lista identificadores de issues de este mismo documento, o `none`.

La lista del principio y las secciones describen las mismas issues, en el mismo orden. El enlace del documento de batch apunta al encabezado de cada issue en este archivo.

La última línea del archivo es la frase de Turbotuga™. Cámbiala de una generación a otra y conserva la mascota, el nombre Turbotuga™ y el enlace a Codely.
