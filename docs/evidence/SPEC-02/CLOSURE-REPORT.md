# Informe A — Cierre SPEC-02 (spike de validación del stack)

| Campo | Valor |
|---|---|
| **Identificador** | SPEC-02 |
| **Estado** | **COMPLETED** |
| **Veredicto global** | **GO** |
| **Fecha de cierre** | 12 de diciembre de 2026 |
| **Etapa** | STAGE-02 |

## 1. Identificación y resultado

**Objetivo original:** reducir la incertidumbre técnica del MVP antes de STAGE-03 — validar que el stack elegido (Expo/RN, NestJS, Prisma, PostgreSQL, Skia, Reanimated, multimedia, offline mínimo, etc.) puede soportar los riesgos de STACK §12 sin sorpresas relevantes, mediante spikes desechables (no producto).

**Resultado:** el **responsable del proyecto** confirma que el **proceso de validación está cerrado** y que los **ocho riesgos RISK-02-01 … RISK-02-08** tienen veredicto **GO**.

**Alcance respetado:** sin contenido pedagógico real, sin Home/actividad producto, sin cuenta, sin APK de entrega (véase SPEC-02 exclusiones).

**Leyenda de evidencia en este informe:**

| Etiqueta | Significado |
|---|---|
| **GO (confirmado)** | Veredicto cerrado por el responsable del proyecto. |
| **Evidencia en repo** | Artefacto localizable (código spike, test, carpeta `docs/evidence/SPEC-02/`). |
| **Deuda documental** | GO confirmado; falta acta, captura o carpeta de evidencia detallada. |

---

## 2. Tabla de riesgos

| ID | Nombre | Batch | Veredicto | Objetivo de validación | Resultado resumido | Evidencia localizada | Estado documentación | Consecuencia arquitectónica | ARCH |
|---|---|---|---|---|---|---|---|---|---|
| RISK-02-01 | RN consume API REST/OpenAPI | BATCH-05 | **GO** | Flujo API ↔ móvil con contrato OpenAPI | Spike Nest `/spike/items` + pestaña **Spike API** en Android | `apps/api/src/spike/*`, `apps/mobile/app/(tabs)/two.tsx`, `docs/evidence/SPEC-02/batch-05/` (`mobile-android-spike.md`, `e2e-run-transcript.md`, curl) | Parcial — sin capturas obligatorias en carpeta | REST + OpenAPI **viable** para contrato inicial; no implica API de dominio | ARCH-001 (informa backend MVP) |
| RISK-02-02 | Reanimated en Android | BATCH-06 | **GO** | Animación fluida sin crash en uso breve | Pantalla **Spike motion** validada en dispositivo vía Expo Go | `apps/mobile/app/(tabs)/reanimated.tsx`, `batch-06/reanimated-android-spike.md` | Completa para veredicto | Reanimated **viable** en línea Expo 58 del monorepo | Animación UI |
| RISK-02-03 | Skia Home + actividad | BATCH-07 | **GO** | Composiciones representativas legibles en Android | Spikes Home y actividad en `apps/mobile` | `@shopify/react-native-skia` en `package.json`, `skia-home.tsx`, `skia-activity.tsx`, `batch-07/skia-home-android-spike.md` | Deuda — tablas manuales Skia sin rellenar antes del cierre; veredicto en este informe | Skia **viable** en `apps/mobile` para fondos tipo mockup; **no** implementa DOC-07 completo | ARCH-010 |
| RISK-02-04 | Audio y vídeo Expo | BATCH-08 | **GO** | Reproducción audio/vídeo de prueba en Android | Audio y vídeo **Go** en dispositivo (Expo Go); URL vídeo MDN tras 403 en bucket Google | `expo-audio`, `expo-video`, `apps/mobile/app/(tabs)/spikes/spike-audio.tsx`, `spike-video.tsx`, `docs/evidence/SPEC-02/batch-08/` | Completa para veredicto BATCH-08 (sin capturas obligatorias) | Multimedia candidata **viable** (`expo-audio` + `expo-video`); reproductor lección producto pendiente STAGE-03+ | ARCH-006, ARCH-009 |
| RISK-02-05 | Offline / persistencia local mínima | BATCH-09 | **GO** | Modelo MVP texto caché + AV streaming (alcance SPEC) | Veredicto confirmado; sin sync ni diario producto | Descrito en SPEC-02 § BATCH-09; **sin** carpeta `batch-09/` en repo | Deuda documental | Enfoque offline **viable** a nivel spike; tecnología local concreta pendiente de SPEC STAGE-03 | ARCH-003, ARCH-007 (parcial) |
| RISK-02-06 | Nest + Prisma transaccional | BATCH-10 | **GO** | Operaciones transaccionales más allá de health | Veredicto confirmado | Prisma + PostgreSQL en `apps/api`; spike no transaccional de dominio; **sin** carpeta `batch-10/` | Deuda documental | NestJS + Prisma **viable** para backend modular; transacciones producto en STAGE-03+ | Persistencia backend |
| RISK-02-07 | Despliegue / hosting opcional | BATCH-11 | **GO** | Candidato gratuito evaluado (opcional SPEC) | Veredicto confirmado | Solo alcance en SPEC-02 § BATCH-11; **sin** carpeta `batch-11/` | Deuda documental | Hosting **viable** en principio; **proveedor concreto no elegido** | ARCH-011 |
| RISK-02-08 | Smoke monorepo | Transversal | **GO** | Toolchain sin regresión grave | Tests e2e API existentes; veredicto confirmado | `apps/api/test/spike.e2e-spec.ts`, `e2e-run-transcript.*` en batch-05 | Parcial — sin acta smoke monorepo completo (`pnpm lint/test` global) | Línea **Expo 58 / RN 0.88 / pnpm** mantenida como base | ARCH-008 (parcial) |

### Plantilla Go / No-Go (consolidada)

| Riesgo | Veredicto | Evidencia (ruta principal) | Restricción / Plan B |
|--------|-----------|----------------------------|------------------------|
| RISK-02-01 | GO | `docs/evidence/SPEC-02/batch-05/` | Contrato definitivo en STAGE-03 (`packages/contracts`) |
| RISK-02-02 | GO | `docs/evidence/SPEC-02/batch-06/` | Reduced motion DOC-07 si animación pesada en producto |
| RISK-02-03 | GO | `docs/evidence/SPEC-02/batch-07/`, spikes `skia-*.tsx` | Plan B bitmap + overlays RN si escena concreta falla |
| RISK-02-04 | GO | `docs/evidence/SPEC-02/batch-08/` (`audio-android-spike.md`, `video-android-spike.md`) | Plan B solo si escena concreta de producto falla |
| RISK-02-05 | GO | CLOSURE-REPORT | Sin sincronización MVP; SQLite u otro en diseño STAGE-03 |
| RISK-02-06 | GO | `apps/api` + Prisma | Modelo dominio no spike |
| RISK-02-07 | GO | CLOSURE-REPORT | Proveedor hosting por decidir |
| RISK-02-08 | GO | e2e API + toolchain monorepo | CI formal en STAGE-03 |

---

## 3. Decisiones arquitectónicas (tabla consolidada)

Referencias: SPEC-02 entregable C; [`DOC-06-arquitectura-tecnica-v0.1.md`](../../02-architecture/DOC-06-arquitectura-tecnica-v0.1.md) §17–§18.

| ID | Tema | Decisión resultante | Justificación / evidencia | Documentos | Estado |
|---|---|---|---|---|---|
| ARCH-001 | Backend remoto en MVP | **Confirmada (dirección):** contenido vía **API** en entregable GLOBAL-PLAN; spike valida viabilidad técnica REST/OpenAPI | RISK-02-01 GO; GLOBAL-PLAN §1 | DOC-06 §8–§16, APPLICATION-CATALOG | Confirmada — implementación dominio pendiente |
| ARCH-002 | Cuenta en MVP | **Confirmada:** sin cuenta en hito STAGE-05 | GLOBAL-PLAN; fuera SPEC-02 | DOC-06, GLOBAL-PLAN | Confirmada |
| ARCH-003 | Datos offline | **Propuesta:** texto en **caché** + AV por **streaming** (sin sync completa MVP) | RISK-02-05 GO; GLOBAL-PLAN §1 | DOC-06 §9, APPLICATION-CATALOG P-2 | Propuesta — detalle en STAGE-03 |
| ARCH-004 | Sync dispositivos | Fuera MVP interno | STAGE-07 | GLOBAL-PLAN | Pendiente producto |
| ARCH-005 | Publicación contenido | Fuera spike | STAGE-04 admin mínimo | CONTEXT-MAP BC-3 | Pendiente desarrollo |
| ARCH-006 | Multimedia MVP | **Propuesta:** stack **Expo** para AV; distribución assets sin cerrar | RISK-02-04 GO | DOC-06 §11, APPLICATION-CATALOG | Propuesta |
| ARCH-007 | Persistencia local progreso/diario | **Propuesta:** persistencia **en dispositivo** en STAGE-05; tecnología por elegir | RISK-02-05 GO; GLOBAL-PLAN | DOC-06 §9, APPLICATION-CATALOG | Propuesta |
| ARCH-008 | Config RN / Expo | **Confirmada:** monorepo **Expo ~58 + RN 0.88** + pnpm | RISK-02-08 GO; SPEC-01 | STACK, INFORME | Confirmada |
| ARCH-009 | Audio / vídeo | **Propuesta:** `expo-audio` + `expo-video` viables en spike Android | RISK-02-04 GO; batch-08 | DOC-06 §11 | Propuesta |
| ARCH-010 | Renderizado avanzado (Skia) | **Confirmada (alcance spike):** Skia en `apps/mobile` para composiciones tipo Home/actividad | RISK-02-03 GO; no sustituye visual-lab como única prueba | DOC-06 §11.3, APPLICATION-CATALOG §4.1 | Confirmada spike — producto DOC-07 pendiente |
| ARCH-011 | Hosting | **Propuesta:** hosting gratuito **viable**; proveedor no seleccionado | RISK-02-07 GO | DOC-06 §14 | Propuesta |
| ARCH-012 | Observabilidad | Fuera spike | — | DOC-06 §14.3 | Pendiente STAGE-03+ |

---

## 4. Estado de batches (ejecución documental)

| Batch | Estado de ejecución (cierre SPEC-02) | Notas |
|---|---|---|
| BATCH-05 | Completado | Evidencia batch-05 |
| BATCH-06 | Completado | Evidencia batch-06 |
| BATCH-07 | Completado | Código spikes Skia; deuda actas batch-07 |
| BATCH-08 | Completado | Evidencia `batch-08/`; audio + vídeo **Go** (2026-12-12) |
| BATCH-09 | Cerrado con veredicto GO | Sin `docs/batches/BATCH-09.md` separado (solo SPEC-02) |
| BATCH-10 | Cerrado con veredicto GO | Sin `docs/batches/BATCH-10.md` separado |
| BATCH-11 | Cerrado con veredicto GO (opcional SPEC) | Sin batch file dedicado |

---

## 5. Deuda documental (post-cierre)

- Carpetas de evidencia **batch-09, 10, 11** no materializadas en `docs/evidence/SPEC-02/` (veredictos vigentes vía este informe). **batch-08** con actas audio/vídeo.
- Tablas manuales Skia (`skia-home-android-spike.md`) sin detalle de dispositivo pre-cierre.
- Smoke monorepo global (`pnpm lint`, `pnpm test` raíz) sin acta en evidencia.
- Capturas `_screenshot-*` opcionales batch-05.

No invalida los GO confirmados; conviene completar en hitos STAGE-03 si se requiere auditoría fina.

---

## 6. Conclusión

**Qué queda validado:** viabilidad técnica del stack candidato para API↔móvil, animación (Reanimated), renderizado representativo (Skia), multimedia (spike), offline mínimo (modelo), backend Nest+Prisma, hosting (dirección) y toolchain — en el **alcance spike** de SPEC-02.

**Qué habilita:** arrancar **STAGE-03** (vertical Muladhara, contratos y persistencia de producto) con decisiones ARCH **confirmadas o propuestas** arriba.

**Qué queda fuera:** implementación de dominio, pantallas DOC-07 definitivas, admin editorial, cuenta/sync, APK interno, proveedor cloud concreto, contratos API de producto.

---

## 7. Referencias

- [`SPEC-02-stack-validation-spike.md`](../../specs/SPEC-02-stack-validation-spike.md)
- [`GLOBAL-PLAN.md`](../../planning/GLOBAL-PLAN.md) §3
- [`PROJECT-STATE.md`](../../governance/continuity/PROJECT-STATE.md)
- [`APPLICATION-CATALOG.md`](../../02-architecture/APPLICATION-CATALOG.md)
- [`DOC-06-arquitectura-tecnica-v0.1.md`](../../02-architecture/DOC-06-arquitectura-tecnica-v0.1.md)

| Versión informe | Fecha | Cambios |
|---|---|---|
| 1.0 | 2026-12-12 | Cierre SPEC-02; ocho riesgos GO; tabla ARCH; deuda documental explícita. |