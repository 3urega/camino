# Contrato de issue

Cada issue del documento `docs/issues/<BATCH-ID>.md` usa exactamente estas secciones, en este orden. No añadas campos y no omitas ninguno.

El documento completo tiene esta forma:

```markdown
# Issues de BATCH-NN

- SPEC: [SPEC-NN](../specs/SPEC-NN.md)
- Batch: [BATCH-NN](../batches/BATCH-NN.md)
- Estado: draft
- Publicación: pendiente

## Lista

- [ ] BATCH-NN-ISSUE-01 Título
- [ ] BATCH-NN-ISSUE-02 Título

## BATCH-NN-ISSUE-01 Título

- Estado: pending
- SPEC: SPEC-NN
- Batch: BATCH-NN
- Depende de: ninguna

### Resultado

Qué se puede observar cuando esta issue está hecha.

### Alcance

Qué cambio entra en esta issue.

### Exclusiones

Qué queda fuera, dentro del batch o en otra issue.

### Contratos

Contratos ya declarados en la SPEC que esta issue crea, modifica o elimina. `Ninguno` si no toca ninguno.

### Criterios de aceptación

- [ ] Condición comprobable

### Verificación

Cómo se comprueba, con la estrategia de la SPEC cuando exista.

### Referencias

Enlaces a la SPEC, al batch y a los documentos fuente usados.

## Registro

- Origen: SPEC-NN, BATCH-NN
- Operación: generación directa de issues
- Publicación: pendiente
- Limitaciones: ninguna, o la contradicción que no haya impedido generar
```

Reglas del identificador:

- Formato `BATCH-NN-ISSUE-01`, con el mismo `BATCH-NN` del documento y un índice de dos dígitos.
- El índice sigue el orden de ejecución.
- `Depende de` lista identificadores de issues de este mismo documento, o `ninguna`.

La lista del principio y las secciones describen las mismas issues, en el mismo orden. El enlace del documento de batch apunta al encabezado de cada issue en este archivo.
