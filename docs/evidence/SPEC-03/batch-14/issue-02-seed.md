# BATCH-14-ISSUE-02 — Minimal editorial seed

| Campo | Valor |
|-------|--------|
| **Fecha** | 2026-12-13 |
| **Veredicto** | GO |
| **Script** | `apps/api/prisma/seed.ts` |

## Comando

Tras migraciones (`pnpm db:migrate:deploy`):

```bash
pnpm db:seed
```

Equivalente: `pnpm --filter @camino/api db:seed`

El seed es **idempotente** para el programa fixture: upsert por `slug`, borra jornadas previas de ese programa y recrea día 1.

## Fixture cargado

| Entidad | Valor |
|---------|--------|
| Programa `slug` | `muladhara` |
| Título | Muladhara (fixture) |
| Jornada | `ordinal` **1** |
| Modalidades | `principiante`, `medio` |
| Bloques | Enseñanza + Yo soy (principiante); Práctica + Reto (medio) |

## Referencias media (principiante, bloque Yo soy)

| Tipo | `relativePath` |
|------|----------------|
| image | `muladhara/01/principiante/image/v1/cover.jpg` |
| audio | `muladhara/01/principiante/audio/v1/intro.mp3` |
| video | `muladhara/01/principiante/video/v1/sample.mp4` |

URLs en dev: prefijo `http://localhost:3000/media/` + path (ver [issue-02 batch-13](../batch-13/issue-02-dev-media-pipeline.md)).

## Comprobación rápida

```bash
pnpm db:seed
pnpm --filter @camino/api db:studio
```

Esperado tras seed: 1 programa, 1 día, 2 modalidades, 3 filas en `EditorialMediaReference`.

Constante exportada en seed: `EDITORIAL_FIXTURE_PROGRAM_SLUG` = `muladhara`.