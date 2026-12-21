# Experiencia visual: recorrido por fases (v1.0)

| Campo | Valor |
|---|---|
| **Estado** | Especificación para desarrollo — implementación en `apps/mobile/features/activity/` |
| **Ámbito** | Pantalla de actividad (móvil) |
| **Referencia visual** | [`references/opcion-2-recorrido-por-fases.png`](references/opcion-2-recorrido-por-fases.png) («Opción 2 — Recorrido por fases») |
| **Modelo editorial** | [`../analysis/EDITORIAL-EXPERIENCE-MODEL.md`](../analysis/EDITORIAL-EXPERIENCE-MODEL.md) (gramática 1.0; D1–D21 aprobadas). La app aún usa la capa provisional D4 en `journeyPhases.ts` |
| **Norma UX** | [`../00-product-definition/DOC-07-experiencia-e-interaccion.md`](../00-product-definition/DOC-07-experiencia-e-interaccion.md) |

## Objetivo

Representar **Jornada → Fases → Pasos → Contenido** con tres composiciones:

1. **Actividad** — un paso, fase actual, progreso global, rail de fases, navegación libre.
2. **Recorrido del día** — tarjetas por fase (modal, pestaña).
3. **Índice de la jornada** — acordeón por fases (modal, pestaña).

Sin bloqueos, sin «completado» inventado por visita: solo **posición** en el recorrido (anterior / actual / pendiente).

## Implementación

| Pieza | Ruta |
|-------|------|
| Clasificación y orden provisional | `apps/mobile/features/activity/lib/journeyPhases.ts` |
| Metadatos UI de fase (iconos, copy) | `journeyPhasePresentation.ts` |
| Derivaciones de posición | `journeyUiDerivations.ts` |
| Shell pantalla A | `ActivityDayJourneyShell.tsx`, `ActivityJourneyHeroHeader.tsx` |
| Modal B/C | `ActivityJourneyModal.tsx`, `ActivityJourneyOverview.tsx`, `ActivityJourneyIndexAccordion.tsx` |

## Fuera de alcance (v1.0)

Iconografía exclusiva, nuevos fondos, partir prácticas, unificar meditaciones duplicadas, aplicar D1–D21 en la presentación, progreso de finalización por paso. Esas transformaciones esperan revisión del modelo editorial 1.0.

## Criterios de aceptación

Los doce puntos de la especificación de producto v1.0 (fase visible, progreso, vistas general e índice, navegación libre, diario intacto, coherencia visual, sin estados inventados, sin cambios de seed/API no autorizados).