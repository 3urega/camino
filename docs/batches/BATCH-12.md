# BATCH-12 — Sistema visual RN (tokens, componentes, tema, motion)

- **SPEC:** [SPEC-03](../specs/SPEC-03-product-foundations.md)
- **Estado:** completed
- **Objetivo:** Establecer el lenguaje visual compartido en `apps/mobile`: tokens, tema, componentes base, criterios de motion y primitiva Skia/Reanimated reutilizable, alineado a mockups v1.2 y DOC-07 (no Home Muladhara).

## Alcance

- Módulo de **design tokens** (color, tipografía, espaciado, radios, elevación) y **tema** consumible en RN.
- Documento de **criterios de animación** en `docs/design/motion/` (duraciones, reduced motion, Skia vs RN vs Reanimated).
- **Componentes base** reutilizables: texto tipado, botón, superficie, layout común.
- Pantalla **design preview** (ruta dev/producto temporal) que demuestra tokens, componentes y una capa Skia + micro-interacción Reanimated.
- Decisión **DF-03-03** documentada: ubicación del design system (`apps/mobile` vs `packages/ui`).

## Exclusiones

- Home y actividad Muladhara (STAGE-04).
- Política multimedia completa (BATCH-13), API contenido (BATCH-14), navegación shell producto (BATCH-15).
- Paridad pixel-perfect con PDFs; spikes SPEC-02 no cuentan como entregable.

## Issues

- [BATCH-12-ISSUE-01](../issues/BATCH-12.md#batch-12-issue-01-design-tokens-theme-and-motion-criteria) — Design tokens, theme, and motion criteria — [GitHub #8](https://github.com/3urega/camino/issues/8) (done)
- [BATCH-12-ISSUE-02](../issues/BATCH-12.md#batch-12-issue-02-base-ui-components-on-tokens) — Base UI components on tokens (done)
- [BATCH-12-ISSUE-03](../issues/BATCH-12.md#batch-12-issue-03-skia-background-and-reanimated-showcase) — Skia background and Reanimated showcase (done)
- [BATCH-12-ISSUE-04](../issues/BATCH-12.md#batch-12-issue-04-design-system-completion-and-home-reference-block) — Design system completion and Home reference block (done)

## Fuentes

- SPEC-03 § Sistema visual (BATCH-12)
- `docs/design/proposals/v1.2/`, [`docs/design/README.md`](../design/README.md)
- DOC-07, CLOSURE-REPORT RISK-02-02/03