# STAGE-03 — Fundamentos de producto

| Campo | Valor |
|-------|--------|
| **Etapa** | STAGE-03 |
| **Planning global** | [GLOBAL-PLAN.md](../GLOBAL-PLAN.md) v0.3 |
| **Estado** | completed |
| **Versión** | 0.2 |
| **Fecha** | 2026-12-12 |

## Relación con GLOBAL-PLAN

- **Propósito (GLOBAL-PLAN §3):** **Fundamentos de producto** — sistemas transversales que permiten construir Muladhara y los otros seis programas **sin rehacer arquitectura** en cada uno.
- **Resultado esperado:** decisiones cerradas (o acotadas con Plan B) e **implementación mínima** compartida: diseño RN, pipeline multimedia, modelo/contrato de contenido, infra de app (nav, API, persistencia, caché).
- **Criterio de salida (GLOBAL-PLAN §3):** fundamentos **usables** por STAGE-04; demo de integración en shell o pantallas mínimas — **no** la demo Muladhara 21×4 (esa es STAGE-04).
- **Depende de:** **STAGE-02** completada ([SPEC-02](../../specs/SPEC-02-stack-validation-spike.md), [`CLOSURE-REPORT.md`](../../evidence/SPEC-02/CLOSURE-REPORT.md)).

**STAGE-0N** es planning **técnico**; no confundir con etapas pedagógicas del recorrido (producto).

## Alcance incluido

### 1. Sistema visual y de diseño (React Native)

- **Design tokens:** color, tipografía, espaciado, tamaños, radios, sombras (alineación `docs/design/`, DOC-07, mockups v1.2).
- **Componentes** reutilizables (texto, botones, superficies, layout).
- **Temas** y estrategia de fondos (incl. capas Skia donde corresponda).
- Transparencias, gradientes, iluminación — criterios y límites de rendimiento Android.
- Integración **Skia** y **Reanimated** según decisión de producto (spikes SPEC-02 = referencia, no UI final).
- **Criterios de animación** y transiciones (reduced motion, duraciones tipo DOC-07).

### 2. Gestión de recursos multimedia

- **Almacenamiento:** convención dev (local/repo) vs remoto producción (candidato acotado, coste 0€ si aplica STACK).
- Organización por **programa, jornada, modalidad**; identificadores y **versionado**.
- Formatos y resoluciones objetivo; pipeline **original → procesado → publicado**.
- **Distribución** a la app (URLs firmadas, API estática, objeto en bucket — según SPEC-03).
- **Caché** y disponibilidad sin conexión acordes a GLOBAL-PLAN §1 (texto/metadatos vs AV streaming).

### 3. Sistema de contenido

- Entidades y relaciones alineadas a **DOC-05** y **DOC-04** (programa, jornada/unidad, modalidad, enseñanza, práctica, afirmación, reto, bloques, media asociada).
- Contrato en **`packages/contracts`** (+ schemas) y **API** de lectura (sin cuenta usuario).
- Seed mínimo de **prueba** (no carga masiva DOC-03.1): suficiente para validar consumo en app shell.

### 4. Infraestructura transversal de la aplicación

- **Navegación** producto (estructura fuera de hub spikes SPEC-02).
- **Persistencia local** — elección tecnología (ARCH-007) y API interna mobile.
- Cliente **API** (base URL, errores, reintentos básicos).
- Estados **carga / error / vacío**.
- **Entornos** (dev, staging si aplica).
- **Caché** de contenido textual/metadatos.
- **Preferencias** en dispositivo.
- **Internacionalización** solo si se incluye explícitamente en SPEC-03.

## Exclusiones explícitas

- Recorrido **Muladhara** Home + actividad completos y **21×4** → **STAGE-04** ([`STAGE-04.md`](STAGE-04.md)).
- Los **7 programas**, admin operativo a escala → **STAGE-05**.
- **APK/AAB** interno → **STAGE-06**.
- Tabs Diario / Mi camino / Biblioteca → **STAGE-07**.
- **Cuenta** y sync → **STAGE-08**.
- **Tienda** → **STAGE-09**.
- CMS editorial avanzado, CDN enterprise, design system enciclopédico.
- Spikes SPEC-02 como entregable; pueden convivir hasta limpieza acordada en SPEC.

## Criterios de cierre de etapa

1. **Documentación de decisiones** registrada (SPEC-03 + actualización DOC-06 / APPLICATION-CATALOG donde proceda) para los cuatro pilares.
2. **Tokens y componentes** usados en al menos una pantalla de integración o shell producto en `apps/mobile` (no spike aislado).
3. **Contrato de contenido** consumible desde mobile contra API (datos de prueba, no inventario Muladhara completo).
4. **Política multimedia** definida y **una** ruta de asset de prueba extremo a extremo (subida/publicación simulada o script documentado en dev).
5. **Persistencia local** y cliente API integrados en la shell (lectura/escritura trivial verificable).
6. SPEC-03 **completed**; `PROJECT-STATE` actualizado al cerrar etapa.

## Checklist de SPECs

| SPEC | Título | Documento | Estado |
|------|--------|-----------|--------|
| SPEC-03 | Fundamentos de producto (diseño, media, contenido, infra app) | [SPEC-03-product-foundations.md](../../specs/SPEC-03-product-foundations.md) | completed |

Referencia etapas cerradas:

| SPEC | Etapa | Estado |
|------|-------|--------|
| [SPEC-01](../../specs/SPEC-01-monorepo-foundation.md) | STAGE-01 | completed |
| [SPEC-02](../../specs/SPEC-02-stack-validation-spike.md) | STAGE-02 | completed |

## Decisiones heredadas de SPEC-02

| Tema | Estado spike | Uso en STAGE-03 |
|------|--------------|-----------------|
| Skia / Reanimated / expo-audio / expo-video | GO | Integrar en sistema visual y política media |
| REST + OpenAPI | GO | Contrato contenido en `packages/contracts` |
| Offline modelo texto + AV stream | Propuesta ARCH-003 | Concretar en caché y media |
| Sin cuenta MVP | GLOBAL-PLAN | API sin user id producto |

## Fuentes consultadas al redactar esta etapa

- [`docs/planning/GLOBAL-PLAN.md`](../GLOBAL-PLAN.md) v0.3 §3
- [`docs/governance/continuity/PROJECT-STATE.md`](../../governance/continuity/PROJECT-STATE.md)
- [`docs/evidence/SPEC-02/CLOSURE-REPORT.md`](../../evidence/SPEC-02/CLOSURE-REPORT.md)
- [`docs/01-domain/DOC-05-modelo-de-informacion.md`](../../01-domain/DOC-05-modelo-de-informacion.md), [`DOC-04-modelo-funcional.md`](../../00-product-definition/DOC-04-modelo-funcional.md)
- [`docs/00-product-definition/DOC-07-experiencia-e-interaccion.md`](../../00-product-definition/DOC-07-experiencia-e-interaccion.md)
- [`docs/02-architecture/DOC-06-arquitectura-tecnica-v0.1.md`](../../02-architecture/DOC-06-arquitectura-tecnica-v0.1.md)
- [`docs/02-architecture/APPLICATION-CATALOG.md`](../../02-architecture/APPLICATION-CATALOG.md)

## Riesgos y dependencias

- **Sobre-ingeniería** en design system o CMS → acotar a “mínimo viable para 7 programas”.
- **Elección almacenamiento media** bloquea seeds → decidir en primer batch SPEC-03.
- **DOC-03.1** volumen → no cargar en STAGE-03; solo modelo y prueba.

## Próximo paso

Generar **SPEC-03** con `/next-spec` (batches por pilar o por capa técnica).

## Historial del documento

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 0.1 | 2026-12-12 | Borrador erróneo (Muladhara como STAGE-03) — superseded por GLOBAL-PLAN v0.3 |
| 0.2 | 2026-12-12 | **Fundamentos de producto**; Muladhara movido a STAGE-04 |