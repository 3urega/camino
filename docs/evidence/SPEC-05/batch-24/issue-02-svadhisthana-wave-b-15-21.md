# BATCH-24-ISSUE-02 — Svadhisthana oleada B (días 15–21)

| Campo | Valor |
|-------|--------|
| Batch | BATCH-24 |
| Issue | BATCH-24-ISSUE-02 |
| Fecha | 2026-12-21 |
| Fuente | Fichas cliente (chat producto); transcript sesión agente |

## Resultado

Tras `pnpm db:seed`, `GET /content/programs/svadhisthana` lista **21** ordinales; días 15–21 con **4 modalidades** cada uno (layout shared-on-principiante, DOC-03.2). Día **21** incluye cierre del programa Svadhisthana (referencia a Manipura como siguiente programa) y reto experto adicional «Dar forma a lo que llevas dentro».

## Módulos seed

| Ordinal | Título corto | Archivo |
|---------|--------------|---------|
| 15 | Coherencia emocional | `apps/api/prisma/seed/svadhisthana-day-15.ts` |
| 16 | Alegría compartida | `svadhisthana-day-16.ts` |
| 17 | Empatía y compasión | `svadhisthana-day-17.ts` |
| 18 | Gratitud | `svadhisthana-day-18.ts` |
| 19 | Autocompasión | `svadhisthana-day-19.ts` |
| 20 | Hábitos de cuidado (diario 5 preguntas) | `svadhisthana-day-20.ts` |
| 21 | Cierre programa + reto experto | `svadhisthana-day-21.ts` |

## Verificación

```bash
pnpm db:seed
pnpm --filter @camino/api test:e2e -- content.e2e-spec
pnpm lint
pnpm typecheck
```

Smoke e2e: listado 1–21 (sort numérico); días 15 (Katha / coherencia) y 21 (Manipura + reto experto). **19/19** tests `content.e2e-spec` (2026-12-21).

## Notas

- Meditaciones medio/avanzado/experto: texto + «pendiente de entrega editorial»; sin `mediaRefs`.
- Programa Svadhisthana **completo en API** (1–21); siguiente contenido editorial en BATCH-24-ISSUE-03 (Manipura).