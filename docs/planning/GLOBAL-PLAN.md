# Planning global — Camino de Conciencia

| Campo | Valor |
|-------|--------|
| **Estado** | Aprobado para planificación de etapas (revisión v0.3 ejecutable) |
| **Versión** | 0.3 |
| **Fecha** | 2026-12-12 |
| **Marco** | [`docs/eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md`](../eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md) §3 |

Fija el alcance del **producto entregable** y el recorrido de **etapas STAGE-0N** hasta ese hito, más el horizonte posterior. El detalle ejecutable vive en Planning de etapa → SPEC → BATCH → ISSUE.

**No confundir:** STAGE-0N (planning técnico) ≠ etapa pedagógica del recorrido (producto).

**Separación STAGE-02 vs STAGE-03:** la validación técnica (spikes) **ya está cerrada**; no debe mezclarse con la preparación de **fundamentos de producto**. Muladhara end-to-end es **STAGE-04**, no STAGE-03.

---

## 1. Producto entregable (fin del recorrido planificado aquí)

Al completar **STAGE-01 … STAGE-06**:

| Dimensión | Decisión |
|-----------|----------|
| **Plataforma** | App **Android** (React Native / Expo) |
| **Contenido** | **7 programas**, cada uno con **21 días × 4 modalidades**, contenido editorial **real** (revisable, no placeholder) |
| **Experiencia en app** | **Inicio (Home) + pantalla de actividad** alineadas con DOC-07 y mockups v1.2; fondos **Skia** en Home y actividad |
| **Multimedia** | Texto + **audio** + **vídeo** cuando el contenido lo traiga |
| **Datos usuario** | **Sin cuenta** en este hito; **progreso y diario solo en dispositivo**; arquitectura **preparada** para cuenta/sync posterior |
| **Contenido vs uso** | **Híbrido**: contenido y media vía **API**; progreso/diario **local** |
| **Offline** | **Mixto**: texto (y metadatos necesarios) en **caché**; audio/vídeo por **streaming** con red |
| **Editorial** | **Admin mínimo**: seeds/importación + UI básica para correcciones (no CMS completo) |
| **Distribución** | **APK/AAB uso interno** (equipo + cliente), instalación manual — **sin publicación en tienda** |

### Criterio de cierre del entregable (STAGE-06)

- Recorrido usable de los 7 programas en Inicio + actividad con las reglas de DOC-04/DOC-07 (21 días, sin bloqueos coercitivos).
- Contenido servido desde API; persistencia local de progreso/diario verificada.
- Build Android interno generable y entregable con notas de instalación.
- Criterios de aceptación documentados en la SPEC de STAGE-06.

### Fuera de este entregable (comprometido después)

| Elemento | Etapa prevista |
|----------|----------------|
| Diario, Mi camino, Biblioteca **completos** (tab bar DOC-07) | STAGE-07 |
| **Cuenta** + sync progreso/diario | STAGE-08 |
| **Publicación en tienda** | STAGE-09 |

Orden posterior al APK interno: **STAGE-07 → STAGE-08 → STAGE-09**.

### Horizonte exploratorio (no comprometido)

- iOS, otros dispositivos.
- CMS editorial avanzado, analytics, social.
- Efectos visuales de laboratorio no validados en `apps/mobile` (ver `visual-lab/`).

---

## 2. Fuentes de autoridad

| Tema | Documento |
|------|-----------|
| Visión y principios | `descripcion-principal.md` |
| Funcional | `DOC-04-modelo-funcional.md` |
| Información | `DOC-05-modelo-de-informacion.md` |
| UX | `DOC-07-experiencia-e-interaccion.md` |
| Arquitectura | `DOC-06-arquitectura-tecnica-v0.1.md`, `STACK-TECNOLOGICO-….md` |
| Diseño visual | `docs/design/` |
| Contenido programa 1 | `DOC-03.1.md` (referencia); programas 2–7 en DOC-03.x cuando existan |

El alcance MVP concreto de este plan **supersede** la lista genérica de `descripcion-principal.md` §14 donde difiera (p. ej. tabs diferidas a STAGE-07).

---

## 3. Etapas y dependencias

```text
STAGE-01 ──► STAGE-02 ──► STAGE-03 ──► STAGE-04 ──► STAGE-05 ──► STAGE-06 ──► [APK interno]
(completed)   spike        fund.        Muladhara    7 prog       cierre MVP
                          producto
                                                              │
                                                              ▼
                                                  STAGE-07 ──► STAGE-08 ──► STAGE-09
                                                  tabs         cuenta       tienda
```

| Etapa | Propósito | Resultado esperado | Estado |
|-------|-----------|-------------------|--------|
| **STAGE-01** | Cimentación monorepo | PNPM, apps, packages, Docker/Prisma base, CI | **completed** (SPEC-01) |
| **STAGE-02** | Spike / validación stack | Riesgos STACK §12 cerrados; SPEC-02 **COMPLETED** (GO global); [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md) | **completed** |
| **STAGE-03** | **Fundamentos de producto** | Sistemas transversales mínimos: diseño (RN), multimedia, modelo/consumo de contenido, infra app (nav, API, persistencia, caché) — **sin** recorrido Muladhara 21×4 | **in_progress** (siguiente) |
| **STAGE-04** | Primer programa vertical | **Muladhara** end-to-end sobre fundamentos: API + seed, Home + actividad, Skia, 21×4 (alcance SPEC) | planned |
| **STAGE-05** | Escala contenido y plataforma | 7 programas en API, admin mínimo, multimedia operativa, caché texto | planned |
| **STAGE-06** | Cierre MVP interno | APK/AAB interno + criterios de aceptación | planned |
| **STAGE-07** | Navegación completa | Diario, Mi camino, Biblioteca según DOC-07 | planned |
| **STAGE-08** | Identidad y sync | Cuenta, backend de datos de uso, migración desde local | planned |
| **STAGE-09** | Publicación | Tienda, operación y cumplimiento necesarios | planned |

### STAGE-03 — pilares (alcance conceptual)

> **Principio:** decisiones correctas + **infraestructura mínima** ejecutable; no CMS sofisticado, no CDN enterprise ni design system gigantesco en esta etapa.

| Pilar | Qué debe quedar listo (salida de etapa) |
|-------|------------------------------------------|
| **1. Sistema visual** | Tokens (color, tipo, espaciado, radios…), componentes RN reutilizables, temas/fondos, criterios Skia/Reanimated y transiciones (DOC-07 + design v1.2) |
| **2. Recursos multimedia** | Dónde viven assets (dev vs producción), organización por programa/jornada/modalidad, identidad/versionado, formatos/resoluciones, distribución a la app, caché y offline acotado, original vs publicado |
| **3. Sistema de contenido** | Representación alineada DOC-05/DOC-04 (programa, jornada, modalidad, bloques, práctica, afirmación, reto, media) y contrato API |
| **4. Infra transversal app** | Navegación producto, persistencia local (elección tecnología), cliente API, errores/carga, entornos, caché, preferencias; i18n solo si se decide en SPEC |

### Criterios de salida de alto nivel (por etapa)

- **STAGE-02:** Informe/spike con go/no-go por ítem de riesgo; decisiones ARCH críticas acotadas para MVP (backend sí, cuenta no en MVP).
- **STAGE-03:** Fundamentos **usables** por STAGE-04: documentación de decisiones + código/base compartida (paquetes mobile, contracts, convenciones media/contenido) verificable en app **shell** o pantallas mínimas de integración — **sin** sustituir la demo Muladhara.
- **STAGE-04:** Demo Android: Muladhara — **día de actividad** con contenido API y progreso local.
- **STAGE-05:** Los 7 programas cargables; flujo editorial mínimo operativo.
- **STAGE-06:** Build interno entregado; checklist DOC-07 §12 aplicable al alcance Inicio+actividad.
- **STAGE-07–09:** Criterios se definirán en el planning de cada etapa al activarla.

---

## 4. Riesgos y dependencias (resumen)

| Riesgo / dependencia | Mitigación |
|---------------------|------------|
| Improvisar arquitectura por programa | **STAGE-03** explícita antes de Muladhara |
| Volumen editorial 7×21×4 | Pipeline seed + admin mínimo; Muladhara en **STAGE-04**, escala en **STAGE-05** |
| Skia + rendimiento Android | STAGE-02 + visual-lab; tokens y criterios en STAGE-03; fallback imagen estática (DOC-07) |
| Coste multimedia | Streaming + almacenamiento acotado (STACK §7); política media en STAGE-03 |
| Cuenta diferida | Modelo local-first explícito; contratos API sin acoplar a user id en MVP |
| Contenido programas 2–7 | Dependencia editorial/cliente; STAGE-05 puede exigir hitos por programa |

---

## 5. Próximo paso de planificación

**Operativo (STAGE-03):** STAGE-02 cerrada. Etapa activa: [`stages/STAGE-03.md`](stages/STAGE-03.md). Siguiente: **SPEC-03** (fundamentos de producto) vía `/next-spec`.

**Spike vs producto vs fundamentos:** STAGE-02 validó tecnología; STAGE-03 prepara coherencia de producto; STAGE-04 implementa Muladhara; STAGE-05–06 cierran MVP interno (7 programas + APK).

Skills: `.agents/skills/next-*` y fuentes [eurega-workflow](../../.agents/skills/eurega-workflow/README.md).

---

## Historial

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 0.1 | — | Borrador inicial (tres etapas genéricas) |
| 0.2 | 2025-12-11 | Producto entregable, alcance MVP, STAGE-01…08, decisiones de distribución, datos, contenido y post-MVP |
| 0.2.1 | 2026-12-12 | STAGE-02 **completed**; enlace cierre SPEC-02; §5 operativo STAGE-03. |
| **0.3** | **2026-12-12** | **STAGE-03 = fundamentos de producto**; **Muladhara → STAGE-04**; renumeración STAGE-05…09 (APK en 06); pilares STAGE-03; entregable MVP = STAGE-01…06. |