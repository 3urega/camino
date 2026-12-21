# DF-05-01 — Jornada mínima «programa cargable»

| Campo | Valor |
|-------|--------|
| ID | DF-05-01 |
| SPEC | SPEC-05 |
| Batch | BATCH-23-ISSUE-01 |
| Fecha | 2026-12-15 |

## Decisión

Un programa está **cargable** en app cuando:

1. Aparece en **`GET /content/programs`** (semilla en BD con slug del catálogo viaje).
2. Existe **jornada ordinal 1** con **≥ 1 modalidad** y bloques con estructura pedagógica válida (no payload vacío).
3. Para **Muladhara**, el día 1 demo SPEC-04 sigue siendo la referencia editorial real (DOC-03.1 §4.1).
4. Programas sin inventario cliente (3–7 hasta BATCH-24/25) pueden usar **Plan B** (DF-05-03): estructura + copy neutro marcado en evidencia — fuera de ISSUE-01.

## Plan B

Si falta texto editorial: modalidades con bloques `teaching` mínimos y cuerpo etiquetado `[editorial-pending]` en seed (ISSUE-02), nunca inventar 21×4 en código en un solo lote.

## API catálogo (ISSUE-01)

- **`GET /content/programs`** — lista programas **publicados en BD**, orden **`journeyOrder`** 1…7 según `EDITORIAL_PROGRAM_JOURNEY_SLUGS` en `@camino/contracts`.
- Programas aún sin fila en BD **no** se devuelven (hasta seed ISSUE-02).

## Verificación

```bash
curl -s http://localhost:3000/content/programs
```

Tras BATCH-23-ISSUE-02: se esperan **7** entradas (ver [issue-02-seven-program-seed.md](./issue-02-seven-program-seed.md)).

## Referencias

- [SPEC-05](../../../specs/SPEC-05-content-scale-platform.md) DF-05-01
- [DF-04-01 SPEC-04](../../SPEC-04/batch-17/df-04-01-day-demo.md)
- `packages/contracts/src/content.ts` — `EDITORIAL_PROGRAM_JOURNEY_SLUGS`