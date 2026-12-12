# BATCH-06 — Android UX (Reanimated)

- **SPEC:** [SPEC-02](../specs/SPEC-02-stack-validation-spike.md)
- **Estado:** completed
- **Objetivo:** Validar Reanimated en hardware Android real (RISK-02-02): animación fluida sin crash en uso breve.

## Alcance

- Pantalla spike en `apps/mobile` con animación continua e interacción (p. ej. pulso en CTA u opacidad), no Home producto.
- Prueba en dispositivo Android físico (marca/modelo/OS en evidencia); emulador permitido en desarrollo local.
- Evidencia en `docs/evidence/SPEC-02/batch-06/` (video corto, notas FPS/jank, decisión Go/No-Go).

## Exclusiones

- Skia y fondos visuales producto (BATCH-07).
- Cambios de API o contratos OpenAPI (BATCH-05 cerrado).
- Implementar Home o actividad reales (DOC-07).

## Issues

- [BATCH-06-ISSUE-01](../issues/BATCH-06.md#batch-06-issue-01-reanimated-representative-spike-screen) — Reanimated representative spike screen — [GitHub #3](https://github.com/3urega/camino/issues/3)

## Fuentes

- SPEC-02 § BATCH-06
- STACK §12 ítem 7, RISK-02-02
- DOC-07 (reduced motion como plan B)
- `apps/mobile/package.json` (Reanimated del monorepo)