# BATCH-12-ISSUE-01 — Design tokens & preview

| Campo | Valor |
|-------|--------|
| Fecha | 2026-12-12 |
| Entorno | Dev — ruta `/design-preview` vía **Spikes** → Design preview |

## Entregables

- `apps/mobile/theme/` (tokens, `CaminoThemeProvider`, `useCaminoTheme`)
- `apps/mobile/app/design-preview.tsx`
- `docs/design/motion/SPEC-03-animation-criteria.md` (incl. DF-03-03)

## Verificación automática

```bash
pnpm --filter @camino/mobile typecheck
pnpm --filter @camino/mobile lint
```

## Manual

- Abrir **Spikes** → **Design preview (SPEC-03)** o navegar a `/design-preview`.
- Comprobar secciones: colores, tipografía, espaciado, radios.

## DF-03-03

Ver § en `docs/design/motion/SPEC-03-animation-criteria.md`: design system en `apps/mobile` hasta STAGE-04.