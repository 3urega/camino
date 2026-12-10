---
name: create-batch-issues
description: Break one existing batch of the current SPEC into its issue list and write that list to a single repository document, without asking for approval or publishing it. Use when invoking /create-batch-issues with a batch number, or when a pointer command passes the active batch number.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Codely <support@codely.com> (https://codely.com)
  version: "1.1"
  license: MIT
---

# Crear las issues de un batch

> [!CRITICAL]
> Genera las issues directamente. No pidas aprobación del desglose, de los contratos ni del número de issues. No publiques las issues y no crees issues en GitHub: escríbelas en un único documento del repositorio. La publicación pertenece a otra skill.

Antes de escribir, lee [`references/issue-contract.md`](references/issue-contract.md) y [`references/issue-guidelines.md`](references/issue-guidelines.md). El contrato fija las secciones. Las guías fijan el corte. El documento de issues se escribe en inglés.

## Entrada

Se invoca como `/create-batch-issues <batch>`.

- `<batch>` es el batch a desgranar. Acepta `3`, `03`, `BATCH-3` o `BATCH-03`. Normalízalo al identificador que use la SPEC, en la forma `BATCH-NN`.
- Si no hay número, pídelo y detente. No leas el pointer para elegir el batch.
- El batch tiene que existir ya y pertenecer a la SPEC actual. Esta skill no crea la SPEC ni el batch.

Un comando posterior del pointer invocará esta misma skill pasándole `current.batch_id` de `PROJECT-STATE.md`. Ese comando no añade una confirmación. Esta skill no es ese comando: el número llega siempre como argumento.

## De dónde sale el contexto

`PROJECT-STATE.md` solo sirve para localizar la SPEC vigente y, al terminar, registrar la transición. No elijas el batch desde el pointer.

Lee, por este orden, y nada más:

1. `PROJECT-STATE.md`.
2. El documento de la SPEC vigente que indique el pointer.
3. El documento del batch pedido, enlazado desde el checklist de batches de esa SPEC.
4. `AGENTS.md`, si existe.
5. Los documentos y el código que la SPEC, el batch y `AGENTS.md` señalen para este batch. No recorras el repositorio entero.

Respeta la autoridad, la versión y el estado de esas fuentes. La SPEC fija el resultado y los contratos. El batch fija el alcance que las issues deben cubrir juntas. No modifiques el Planning Global, el Planning de Etapa ni el alcance de la SPEC para que el desglose encaje.

## Dónde se escriben

Un solo documento:

```text
docs/issues/<BATCH-ID>.md
```

Ejemplo: el batch `BATCH-03` produce `docs/issues/BATCH-03.md`.

Ese documento es la lista completa y ordenada de issues del batch. Cada issue es una sección, no un archivo. No crees `docs/issues/ISSUE-01.md` ni ningún otro archivo de issue.

## Cuándo detenerse

Detente y no escribas nada si ocurre cualquiera de estos casos:

- No existe `PROJECT-STATE.md`, o no identifica un documento de SPEC.
- El número no aparece en el checklist de batches de la SPEC vigente.
- El mismo número aparece en más de un batch.
- El documento del batch no existe.
- `docs/issues/<BATCH-ID>.md` ya existe. No lo sobrescribas.
- La SPEC o el batch no tienen resultado observable o alcance, o se contradicen entre sí o con un documento fuente.
- Falta una decisión imprescindible para definir issues verificables.

Informa de qué falta y deja el estado como está. No inventes una decisión, un contrato ni un batch alternativo.

## Pasos

1. Normaliza `<batch>` y resuelve la SPEC vigente y el documento del batch como se indica arriba.
2. Comprueba las condiciones de parada antes de redactar.
3. Deriva las issues del alcance del batch y del resultado de la SPEC. Decide tú el número. No lo preguntes.
4. Escribe `docs/issues/<BATCH-ID>.md` en inglés, con el contrato y el corte de las dos referencias.
5. En el documento del batch, sustituye únicamente la lista de issues por enlaces a las secciones del documento nuevo. Conserva el resto del batch.
6. En el checklist de batches de la SPEC, marca este batch como `in_progress` si aún no estaba empezado. No lo marques completado.
7. Actualiza `PROJECT-STATE.md` como transición de estado, en el formato que el archivo ya tenga. No lo conviertas a otro formato y no copies documentos dentro del pointer. Deja:
   - el batch generado como batch actual, con su ruta real;
   - la primera issue como issue actual;
   - `issue_document` apuntando a `docs/issues/<BATCH-ID>.md`;
   - `next_action` en `publish_issues`;
   - `status.batch` en `in_progress` y `status.issue` en `pending`.
8. No hagas commit. No publiques. Informa de la ruta del documento y de que la publicación corresponde a otra skill.

## Criterio de desglose

Sigue [`references/issue-guidelines.md`](references/issue-guidelines.md).

- Cada issue es un corte vertical del batch: un comportamiento de punta a punta, no una capa técnica.
- Tú decides cuántas issues hacen falta. No ofrezcas alternativas ni preguntes.
- La primera issue deja algo que se pueda ver, ejecutar o comprobar.
- Cada issue tiene una sola responsabilidad, deja el build y los tests en verde, y no se sale del batch ni de la SPEC.
- Los contratos que nombres son los que la SPEC ya declara y esta issue cambia. Si no cambia ninguno, escribe `None`.

## Qué no hace esta skill

- No pide confirmación antes de escribir el documento.
- No crea ni edita issues de GitHub, ni llama a `gh`.
- No ejecuta las issues.
- No marca el batch, la SPEC ni la etapa como completados.
- No publica. Cuando las issues ya están en el documento, la skill de publicación es quien las publica.
