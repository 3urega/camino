# BATCH-24-ISSUE-01 — Svadhisthana oleada A (días 8–14)

| Campo | Valor |
|-------|--------|
| Batch | BATCH-24 |
| Issue | BATCH-24-ISSUE-01 |
| Fecha | 2026-12-21 |
| Fuente | Fichas cliente (chat producto); transcript sesión agente |

## Resultado

Tras `pnpm db:seed`, `GET /content/programs/svadhisthana` lista **14** ordinales; días 8–14 con **4 modalidades** cada uno (layout shared-on-principiante, DOC-03.2).

## Módulos seed

| Ordinal | Título corto | Archivo |
|---------|--------------|---------|
| 8 | Patrones emocionales | `apps/api/prisma/seed/svadhisthana-day-8.ts` |
| 9 | Deseos | `svadhisthana-day-9.ts` |
| 10 | Disfrute consciente | `svadhisthana-day-10.ts` |
| 11 | Creatividad | `svadhisthana-day-11.ts` |
| 12 | Flexibilidad / cambios | `svadhisthana-day-12.ts` |
| 13 | Relaciones y límites | `svadhisthana-day-13.ts` |
| 14 | Cierre etapa Comprender y transformar | `svadhisthana-day-14.ts` |

## Verificación

```bash
pnpm db:seed
pnpm --filter @camino/api test:e2e -- content.e2e-spec
pnpm lint
pnpm typecheck
```

Smoke e2e: listado 1–14 (sort numérico); días 8 y 14. **17/17** tests `content.e2e-spec` (2026-12-21).

## Notas

- Meditaciones medio/avanzado/experto: texto + «pendiente de entrega editorial»; sin `mediaRefs`.
- Días **15–21**: seed en [issue-02-svadhisthana-wave-b-15-21.md](./issue-02-svadhisthana-wave-b-15-21.md).