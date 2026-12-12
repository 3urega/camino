# Criterios de animación — SPEC-03 / BATCH-12

| Campo | Valor |
|-------|--------|
| **Estado** | Aprobado para implementación incremental |
| **Fecha** | 2026-12-12 |
| **Referencias** | [DOC-07](../../00-product-definition/DOC-07-experiencia-e-interaccion.md), [proposals v1.2](../proposals/v1.2/README.md), [CLOSURE-REPORT](../../evidence/SPEC-02/CLOSURE-REPORT.md) RISK-02-02/03 |

## Principios

- Movimiento **contemplativo**, no arcade: refuerza foco y transición entre fases (Preparación / Experiencia / Integración en actividad).
- Respetar **preferencia de movimiento reducido** del sistema cuando React Native / Expo exponga `AccessibilityInfo.isReduceMotionEnabled()` (DOC-07): sustituir animaciones largas por fade corto o corte estático.
- Priorizar **60 fps** en Android gama media; si jank, simplificar capas Skia o bajar duración/blur.

## Duraciones (bandas)

| Token | ms | Uso |
|-------|-----|-----|
| `instant` | 0–80 | Feedback press (opacity) |
| `fast` | 120–180 | Micro-interacciones UI |
| `normal` | 240–320 | Transiciones de pantalla / tabs |
| `slow` | 400–600 | Aparición de hero / portal Home |
| `ambient` | 1200–4000 | Bucles Skia (respiración, partículas suaves) |

Curvas: preferir `Easing.inOut(Easing.sin)` o spring suave (Reanimated); evitar bounce exagerado en producto.

## Cuándo usar qué motor

| Motor | Usar para | Evitar |
|-------|-----------|--------|
| **Reanimated** | Opacity/scale/translate de UI RN, gestos, transiciones tab/stack, pulsos CTA | Escenas con cientos de partículas |
| **Skia** | Fondos, gradientes, glow, mapa estelar, capas detrás de contenido | Texto y botones nativos |
| **RN `Animated`** | Solo legacy o deps de terceros; no nuevo código producto salvo excepción documentada | Paridad con Reanimated en mismo componente |

Spikes SPEC-02 (`spikes/reanimated`, `spikes/skia-*`) son referencia técnica, no copy-paste de UI.

## DF-03-03 — Ubicación del design system

**Decisión:** módulo **`apps/mobile/theme/`** + componentes futuros en **`apps/mobile/components/ui/`** (BATCH-12 ISSUE-02).

**Plan B:** extraer a `packages/ui` solo si STAGE-04 requiere consumo desde admin/web; hasta entonces YAGNI.

## Próximos pasos

- BATCH-12 ISSUE-03: primitiva Skia + Reanimated en design preview.
- STAGE-04: aplicar tokens a Home/actividad Muladhara según mockups v1.2.