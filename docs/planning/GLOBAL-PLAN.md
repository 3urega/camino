# Planning global — Camino de Conciencia

| Campo | Valor |
|-------|--------|
| **Estado** | Aprobado para planificación de etapas (borrador ejecutable) |
| **Versión** | 0.2 |
| **Fecha** | 2025-12-11 |
| **Marco** | [`docs/eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md`](../eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md) §3 |

Fija el alcance del **producto entregable** y el recorrido de **etapas STAGE-0N** hasta ese hito, más el horizonte posterior. El detalle ejecutable vive en Planning de etapa → SPEC → BATCH → ISSUE.

**No confundir:** STAGE-0N (planning técnico) ≠ etapa pedagógica del recorrido (producto).

---

## 1. Producto entregable (fin del recorrido planificado aquí)

Al completar **STAGE-01 … STAGE-05**:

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

### Criterio de cierre del entregable (STAGE-05)

- Recorrido usable de los 7 programas en Inicio + actividad con las reglas de DOC-04/DOC-07 (21 días, sin bloqueos coercitivos).
- Contenido servido desde API; persistencia local de progreso/diario verificada.
- Build Android interno generable y entregable con notas de instalación.
- Criterios de aceptación documentados en la SPEC de STAGE-05.

### Fuera de este entregable (comprometido después)

| Elemento | Etapa prevista |
|----------|----------------|
| Diario, Mi camino, Biblioteca **completos** (tab bar DOC-07) | STAGE-06 |
| **Cuenta** + sync progreso/diario | STAGE-07 |
| **Publicación en tienda** | STAGE-08 |

Orden posterior al APK interno: **STAGE-06 → STAGE-07 → STAGE-08**.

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

El alcance MVP concreto de este plan **supersede** la lista genérica de `descripcion-principal.md` §14 donde difiera (p. ej. tabs diferidas a STAGE-06).

---

## 3. Etapas y dependencias

```text
STAGE-01 ──► STAGE-02 ──► STAGE-03 ──► STAGE-04 ──► STAGE-05 ──► [entregable APK interno]
(completed)   spike        1 prog       7 prog       APK
                                                          │
                                                          ▼
                                              STAGE-06 ──► STAGE-07 ──► STAGE-08
                                              tabs         cuenta       tienda
```

| Etapa | Propósito | Resultado esperado | Estado |
|-------|-----------|-------------------|--------|
| **STAGE-01** | Cimentación monorepo | PNPM, apps, packages, Docker/Prisma base, CI | **completed** (SPEC-01) |
| **STAGE-02** | Spike / validación stack | Riesgos STACK §12 cerrados; SPEC-02 **COMPLETED** (GO global); [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md) | **completed** |
| **STAGE-03** | Vertical un programa | Muladhara end-to-end: API + seed, Home + actividad, Skia, 21×4 | planned (siguiente) |
| **STAGE-04** | Escala contenido y plataforma | 7 programas en API, admin mínimo, multimedia, caché texto | planned |
| **STAGE-05** | Cierre MVP interno | APK/AAB interno + criterios de aceptación | planned |
| **STAGE-06** | Navegación completa | Diario, Mi camino, Biblioteca según DOC-07 | planned |
| **STAGE-07** | Identidad y sync | Cuenta, backend de datos de uso, migración desde local | planned |
| **STAGE-08** | Publicación | Tienda, operación y cumplimiento necesarios | planned |

### Criterios de salida de alto nivel (por etapa)

- **STAGE-02:** Informe/spike con go/no-go por ítem de riesgo; decisiones ARCH críticas acotadas para MVP (backend sí, cuenta no en MVP).
- **STAGE-03:** Demo Android: Muladhara día actividad con contenido API y progreso local.
- **STAGE-04:** Los 7 programas cargables; flujo editorial mínimo operativo.
- **STAGE-05:** Build interno entregado; checklist DOC-07 §12 aplicable al alcance Inicio+actividad.
- **STAGE-06–08:** Criterios se definirán en el planning de cada etapa al activarla.

---

## 4. Riesgos y dependencias (resumen)

| Riesgo / dependencia | Mitigación |
|---------------------|------------|
| Volumen editorial 7×21×4 | Pipeline seed + admin mínimo; priorizar calidad Muladhara en STAGE-03 |
| Skia + rendimiento Android | STAGE-02 + visual-lab; fallback imagen estática (DOC-07) |
| Coste multimedia | Streaming + almacenamiento acotado (STACK §7) |
| Cuenta diferida | Modelo local-first explícito; contratos API sin acoplar a user id en MVP |
| Contenido programas 2–7 | Dependencia editorial/cliente; STAGE-04 puede exigir hitos por programa |

---

## 5. Próximo paso de planificación

**Operativo (STAGE-03):** STAGE-02 cerrada — SPEC-02 completada con informe [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md). Siguiente: planning/SPEC de STAGE-03 vía `/next-etapa` y `/next-spec` (ver [`AGENTS.md`](../../AGENTS.md)).

**Spike vs producto:** la validación técnica (STAGE-02) **no** sustituye la implementación de Home, actividad, contenido API ni persistencia de producto (STAGE-03…05).

Skills: `.agents/skills/next-*` y fuentes [eurega-workflow](../../.agents/skills/eurega-workflow/README.md).

---

## Historial

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 0.1 | — | Borrador inicial (tres etapas genéricas) |
| 0.2 | 2025-12-11 | Producto entregable, alcance MVP, STAGE-01…08, decisiones de distribución, datos, contenido y post-MVP |
| 0.2.1 | 2026-12-12 | STAGE-02 **completed**; enlace cierre SPEC-02; §5 operativo STAGE-03. |