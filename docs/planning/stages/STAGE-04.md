# STAGE-04 — Primer programa vertical (Muladhara)

| Campo | Valor |
|-------|--------|
| **Etapa** | STAGE-04 |
| **Planning global** | [GLOBAL-PLAN.md](../GLOBAL-PLAN.md) v0.3 |
| **Estado** | in_progress |
| **Versión** | 0.1 |
| **Fecha** | 2026-12-12 |

## Relación con GLOBAL-PLAN

- **Propósito (GLOBAL-PLAN §3):** **Primer programa vertical** — **Muladhara** end-to-end sobre los fundamentos de STAGE-03.
- **Resultado esperado:** recorrido demostrable del **programa 1** con contenido API, Home + actividad producto, Skia, objetivo editorial **21×4** según SPEC-04.
- **Criterio de salida:** **Demo Android:** Muladhara — **día de actividad** con contenido desde API y **progreso local**.
- **Depende de:** **STAGE-03** completada (fundamentos: diseño, media, contenido, infra app).

## Alcance incluido

- **Backend:** modelo y endpoints de **lectura** del programa 1; **seed/import** desde inventario ([DOC-03.1.md](../../00-product-definition/DOC-03.1.md)) en alcance SPEC-04.
- **Mobile:** **Home** e **actividad** de producto (DOC-07, mockups v1.2); usa tokens, componentes y cliente API de STAGE-03.
- **Visual:** fondos Skia Home + actividad.
- **Multimedia:** audio/vídeo en flujo actividad (`expo-audio`, `expo-video`).
- **Progreso local** en dispositivo (sin cuenta).
- **Cobertura Muladhara 21×4** según troceo aprobado en SPEC-04.

## Exclusiones explícitas

- Programas 2–7 y admin escala → **STAGE-05**.
- APK interno → **STAGE-06**.
- Tabs completas DOC-07 → **STAGE-07**.
- Cuenta / sync / tienda → **STAGE-08–09**.

## Criterios de cierre de etapa

1. Demo Android: Home Muladhara + actividad de **un día** con bloques/modalidades desde **API**.
2. Progreso local persiste tras reinicio de app.
3. Skia y media según criterios STAGE-03 en el día de demo.
4. SPEC-04 **completed**.

## Checklist de SPECs

| SPEC | Título | Documento | Estado |
|------|--------|-----------|--------|
| SPEC-04 | Vertical Muladhara (API, Home, actividad, local) | [SPEC-04-vertical-muladhara.md](../../specs/SPEC-04-vertical-muladhara.md) | approved |

## Próximo paso

SPEC-04 aprobada (2026-12-15). Ejecutar batches 17–22; activo: **BATCH-17** (`/next-issue`).