# SPEC-05 — Escala contenido y plataforma (7 programas, admin mínimo, caché)

| Campo | Valor |
|-------|--------|
| **Identificador** | SPEC-05 |
| **Estado** | Approved |
| **Etapa** | STAGE-05 |
| **Referencias** | [GLOBAL-PLAN](../planning/GLOBAL-PLAN.md) v0.3 §1 y §3, [STAGE-05](../planning/stages/STAGE-05.md), [PROJECT-STATE](../governance/continuity/PROJECT-STATE.md), cierre [SPEC-04](../specs/SPEC-04-vertical-muladhara.md) · [`CLOSURE-REPORT`](../evidence/SPEC-04/CLOSURE-REPORT.md), [DOC-03.1](../00-product-definition/DOC-03.1.md), [DOC-04](../00-product-definition/DOC-04-modelo-funcional.md), [DOC-05](../01-domain/DOC-05-modelo-de-informacion.md), [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md), [APPLICATION-CATALOG](../02-architecture/APPLICATION-CATALOG.md), [MEDIA-ASSET-POLICY](../03-engineering/MEDIA-ASSET-POLICY.md) |

## Propósito

Escalar la plataforma de contenido y consumo móvil **más allá del demo Muladhara (SPEC-04)** hacia el hito GLOBAL-PLAN §1: **siete programas** legibles vía API, **flujo editorial mínimo operativo** (admin + seeds), **multimedia** conforme a la política acordada, y **caché de texto/metadatos** en dispositivo — **sin cuenta** ni sync centralizada.

Esta SPEC materializa el criterio de salida de STAGE-05: los 7 programas **cargables** y mantenimiento de contenido sin depender únicamente de edición manual de Prisma en el día a día de desarrollo.

## Resultado observable

Al cerrar SPEC-05 (y STAGE-05):

1. **API:** los **siete** programas (slugs alineados producto) expuestos en lectura con **metadatos de catálogo** y, por programa, al menos **una jornada utilizable** en app (criterio mínimo de “cargable”; ampliación 21×4 por oleadas documentada).
2. **Seed/import:** pipeline reproducible (`pnpm db:seed` o scripts/admin) para **Muladhara** (continuación oleadas desde BATCH-17) y **programas 2–7** con alcance editorial acordado (real o Plan B no textual explícito).
3. **Admin mínimo:** pantalla(s) o flujo documentado en `apps/admin` para **ver** y **corregir/cargar** contenido acotado (no CMS enterprise).
4. **Mobile:** Home y actividad consumen **cualquier programa con seed editorial** (patrón SPEC-04); **caché** de respuestas de contenido textual/metadatos demostrada al cambiar de programa.
5. **Multimedia:** reproducción en actividad para jornadas con media en seed, política de assets respetada a escala multi-programa.
6. **Evidencia:** informe de cierre SPEC-05 en `docs/evidence/SPEC-05/` + APPLICATION-CATALOG actualizado (demo vs MVP escala).

## Contexto documental

| Fuente | Uso en esta SPEC |
|--------|------------------|
| GLOBAL-PLAN §1 | 7×21×4 objetivo MVP; híbrido API + local; admin mínimo |
| GLOBAL-PLAN §3 STAGE-05 | Escala contenido y plataforma |
| STAGE-05.md | Alcance / exclusiones de etapa |
| SPEC-04 CLOSURE | Demo Muladhara, endpoints, Home/actividad, progreso local, seed día 1 |
| DOC-03.1 | Inventario Muladhara; oleadas 21×4 |
| DOC-04 §6–§7 | Catálogo programas, itinerario, práctica |
| DOC-05 | Programa, jornada, modalidad, bloques, media |
| DOC-07 | Home recorrido 7 chakras; actividad por programa |
| APPLICATION-CATALOG v0.4 | Línea base **Demo SPEC-04** → actualizar al cierre |
| BATCH-17 `seed-wave-plan` | Patrón oleadas; reutilizar en Muladhara y 2–7 |

### Herencia SPEC-04 (no re-fundar)

| Capacidad | Origen | Uso en SPEC-05 |
|-----------|--------|----------------|
| Módulo `content` API | BATCH-17 | Extender catálogo multi-programa |
| Cliente `content-api` + hooks Home/actividad | BATCH-18–19 | Reutilizar para slugs 2–7 |
| Política media + `/media` | BATCH-13/20 | Assets por programa |
| Progreso local | BATCH-21 | Mismo modelo; sin sync API |
| Fundamentos / contracts | SPEC-03 | DTOs; extender solo si hace falta listado programas |

## Alcance

### Incluye

**Catálogo API y marco seed (BATCH-23)**

- Endpoint(s) de **listado / metadatos** de programas si el mobile Home lo requiere (o contrato documentado equivalente).
- Seeds de **estructura** para los 7 programas (títulos, slugs, orden recorrido) y criterio mínimo de jornada por programa.
- Documento de oleadas editorial (continuación `seed-wave-plan`) para SPEC-05.

**Oleadas editoriales (BATCH-24)**

- Ampliación **Muladhara** hacia 21×4 según troceo aprobado (días/modalidades por issue, sin inventar texto masivo en código).
- Primera oleada programas **2–3** (jornadas mínimas cargables + media opcional).

**Oleadas editoriales programas 4–7 (BATCH-25)**

- Segunda oleada: programas **4–7** con el mismo criterio mínimo “cargable”.
- Registro de dependencia editorial cliente donde el inventario no exista (Plan B).

**Admin mínimo (BATCH-26)**

- UI admin: listado programas/jornadas, detalle lectura, acción acotada (editar campo, disparar re-seed, upload media dev) según decisión DF-05-02.
- Runbook operativo editorial en evidencia.

**Mobile multi-programa y caché (BATCH-27)**

- Home: recorrido **7 programas** coherente con catálogo API (assets locales donde ya existan, p. ej. Svadhisthana).
- Caché `content-api` (texto/metadatos): política TTL o invalidación documentada; demo cambio programa sin red cada vez.
- Actividad y progreso local por `programSlug` ya soportado — verificar programas 2–7.

**Multimedia y cierre (BATCH-28)**

- Verificación reproducción multi-programa; checklist assets faltantes.
- `CLOSURE-REPORT` SPEC-05; lint/typecheck; APPLICATION-CATALOG / DOC-06 puntual.

### Excluye

- APK/AAB interno → **STAGE-06**.
- Tabs Diario, Mi camino, Biblioteca completas → **STAGE-07**.
- Cuenta, `userId`, sync BC-4/5 en API → **STAGE-08**.
- Tienda → **STAGE-09**.
- CDN enterprise, transcodificación masiva, CMS workflow completo.
- Completar **21×4 real** en los 7 programas si el troceo y el material editorial no lo permiten en la ventana de esta SPEC (debe quedar explícito en cierre qué % se alcanzó y plan remanente).

## Decisiones a cerrar en ejecución (con Plan B)

| ID | Tema | Notas |
|----|------|--------|
| DF-05-01 | Jornada mínima “programa cargable” | Default: **día 1** con 4 modalidades estructura válida; contenido real donde exista inventario |
| DF-05-02 | Alcance admin mínimo | Default: **lectura + import/seed trigger**; edición inline solo campos acotados |
| DF-05-03 | Placeholders programas sin inventario | Plan B: estructura + copy neutro no pedagógico marcado en evidencia (no fingir DOC-03 masivo) |
| DF-05-04 | Caché contenido mobile | Default: ampliar capa existente SPEC-03/15; sin SQLite obligatorio |

## Criterios de aceptación

1. La app lista/navega los **7 programas** desde API (o híbrido API + assets) sin crash.
2. Cada programa tiene al menos **una jornada** abrible en actividad con payload API no vacío en estructura pedagógica.
3. Admin mínimo documentado y demostrado para una operación editorial típica (corrección o import).
4. Caché de contenido textual demostrada (segunda visita o modo offline acotado documentado).
5. Media reproduce en al menos **dos programas** distintos cuando el seed incluye URLs.
6. `pnpm lint` y `pnpm typecheck` en raíz sin regresiones graves citadas en cierre.
7. Todos los batches de esta SPEC `completed` con evidencia enlazada.

## Checklist de batches

| Batch | Objetivo | Documento | Estado |
|-------|----------|-----------|--------|
| BATCH-23 | Catálogo API 7 programas + marco seed/oleadas | [BATCH-23.md](../batches/BATCH-23.md) · [evidence](../evidence/SPEC-05/batch-23/README.md) | completed |
| BATCH-24 | Oleada editorial Muladhara + programas 2–3 | [BATCH-24.md](../batches/BATCH-24.md) · [issues](../issues/BATCH-24.md) · [evidence](../evidence/SPEC-05/batch-24/README.md) | completed |
| BATCH-25 | Oleada editorial programas 4–7 | *por generar* | planned |
| BATCH-26 | Admin mínimo operativo | [BATCH-26.md](../batches/BATCH-26.md) · [issues](../issues/BATCH-26.md) · [evidence](../evidence/SPEC-05/batch-26/README.md) | completed |
| BATCH-27 | Mobile multi-programa + caché contenido | [BATCH-27.md](../batches/BATCH-27.md) · [issues](../issues/BATCH-27.md) | in_progress |
| BATCH-28 | Multimedia escala + cierre SPEC-05 | *por generar* | planned |

---

## Historial

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 0.1 | 2026-12-15 | Borrador inicial (`/next-spec`) |
| 0.2 | 2026-12-15 | Aprobación humana SPEC-05; inicio BATCH-23 |