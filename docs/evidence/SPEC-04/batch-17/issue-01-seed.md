# BATCH-17-ISSUE-01 — Seed día demo Muladhara

## Trazabilidad

| Campo | Valor |
|-------|--------|
| Issue | BATCH-17-ISSUE-01 |
| Fuente editorial | [DOC-03.1](../../00-product-definition/DOC-03.1.md) §4.1 · `MUL-D01` |
| Código seed | `apps/api/prisma/seed.ts`, `apps/api/prisma/seed/muladhara-day-1.ts` |

Texto identificable: título de jornada **«Habitar el presente y reconocer nuestra seguridad interior»** y afirmación compartida *«YO SOY presencia, estabilidad y confianza…»*.

## Comando

```bash
pnpm db:migrate:deploy
pnpm db:seed
```

Equivalente: `pnpm --filter @camino/api db:seed`

## Datos cargados

| Campo | Valor |
|-------|--------|
| Program slug | `muladhara` |
| Program title | Muladhara |
| Day ordinal | `1` |
| Modalidades | `principiante`, `medio`, `avanzado`, `experto` (4) |
| Media dev | Solo principiante: `muladhara/01/principiante/{image,audio,video}/v1/...` |

Idempotencia: `upsert` programa + `deleteMany` días del programa + `create` día 1.

## Verificación HTTP (API en `:3000`)

```bash
curl -s http://localhost:3000/content/programs/muladhara | jq '.title,.days'
curl -s http://localhost:3000/content/programs/muladhara/days/1 | jq '.title,.modalities | length'
```

Esperado: título de jornada DOC-03.1; `modalities` con longitud **4**.

## Tests automatizados

```bash
pnpm --filter @camino/api test:e2e
pnpm typecheck
```

Detalle e2e día demo: [issue-03-api-verification.md](./issue-03-api-verification.md).