# STAGE-05 — Escala contenido y plataforma

| Campo | Valor |
|-------|--------|
| **Etapa** | STAGE-05 |
| **Planning global** | [GLOBAL-PLAN.md](../GLOBAL-PLAN.md) v0.3 |
| **Estado** | Draft |
| **Versión** | 0.1 |
| **Fecha** | 2026-12-15 |

## Relación con GLOBAL-PLAN

- **Propósito (GLOBAL-PLAN §3):** **Escala contenido y plataforma** — pasar del vertical demo Muladhara (STAGE-04) a **siete programas** cargables vía API, con **admin mínimo**, **multimedia operativa** y **caché de texto** acorde al MVP.
- **Resultado esperado (GLOBAL-PLAN §3):** los **7 programas** cargables; **flujo editorial mínimo operativo**.
- **Criterio de salida (GLOBAL-PLAN §3):** volumen editorial 7×21×4 abordado con **pipeline seed + admin** (no improvisar arquitectura por programa; herencia STAGE-03/04).
- **Depende de:** **STAGE-04** completada — demo Muladhara día 1 + progreso local + patrones Home/actividad/API — [`SPEC-04 CLOSURE`](../../evidence/SPEC-04/CLOSURE-REPORT.md).

**STAGE-0N** es planning **técnico**; no confundir con etapas pedagógicas del recorrido (producto).

## Alcance incluido

### 1. Contenido y API (BC-1 / BC-2)

- Ampliación seed/import hacia **siete programas** (chakras) y oleadas de jornadas según inventarios DOC-03.x / DOC-03.1.
- Continuidad del camino Muladhara **21×4** iniciado en BATCH-17 (Plan B documentado) sin duplicar decisiones DF-04-01 en silencio.
- Endpoints y contratos de **lectura** estables para mobile; versionado/publicación acotado (sin cuenta).

### 2. Admin mínimo (`apps/admin`)

- Flujo editorial **mínimo operativo** (GLOBAL-PLAN §1): edición/carga acotada de estructura y bloques, alineado APPLICATION-CATALOG §7.
- Importación o seeds orquestados desde admin o scripts documentados (no CMS enterprise).

### 3. Multimedia operativa (BC-6)

- Política [`MEDIA-ASSET-POLICY.md`](../../03-engineering/MEDIA-ASSET-POLICY.md) aplicada a escala: assets por programa/jornada/modalidad, URLs en payload, reproducción en dispositivo.
- Caché/offline de **texto y metadatos** en mobile; AV según streaming acordado (STACK / GLOBAL-PLAN §1).

### 4. Plataforma y coherencia producto

- Home y actividad reutilizan fundamentos STAGE-03 y patrones STAGE-04 para programas 2–7 (sin re-fundar navegación o cliente API).
- Trazabilidad en APPLICATION-CATALOG: distinguir **demo SPEC-04** vs **MVP escala** al cerrar esta etapa.

## Exclusiones explícitas

- **APK/AAB interno** y checklist de entrega → **STAGE-06**.
- Tabs **Diario**, **Mi camino**, **Biblioteca** completas (DOC-07) → **STAGE-07**.
- **Cuenta**, sync multi-dispositivo, backend BC-4/BC-5 centralizado → **STAGE-08**.
- **Publicación en tienda** → **STAGE-09**.
- Cuenta de usuario y `userId` en contratos API del MVP (GLOBAL-PLAN: local-first STAGE-05).

## Criterios de cierre de etapa

1. **API + seed/import:** los **siete programas** son **legibles** por la app (criterio mínimo acordado en SPEC-05: estructura + al menos jornadas representativas por programa, no necesariamente 21×4 completos en día uno de cierre si el troceo lo documenta la SPEC).
2. **Admin mínimo:** operación documentada para mantener/cargar contenido sin editar solo Prisma a mano en producción dev.
3. **Multimedia:** reproducción estable en flujo actividad para programas con media en seed; política de almacenamiento/distribución respetada.
4. **Mobile:** caché textual/metadatos demostrada para consumo multi-programa; sin regresión grave en lint/typecheck monorepo.
5. SPEC(s) de STAGE-05 **completed** con evidencia bajo `docs/evidence/SPEC-05/` (o prefijo acordado en SPEC).

## Checklist de SPECs

| SPEC | Título | Documento | Estado |
|------|--------|-----------|--------|
| SPEC-05 | *Por generar* — escala contenido, admin mínimo, multimedia y caché | *por generar* (`docs/specs/SPEC-05-*.md`) | planned |

> Tras `/next-spec`, enlazar aquí el identificador y título definitivos.

## Próximo paso

Generar **SPEC-05** con `/next-spec` (batches y alcance editorial troceado). Revisar [`DOC-03.1`](../../00-product-definition/DOC-03.1.md) (Muladhara) e inventarios futuros programas 2–7; [`APPLICATION-CATALOG`](../../02-architecture/APPLICATION-CATALOG.md) v0.4 (línea base demo).

## Fuentes consultadas al redactar esta etapa

- [`docs/governance/continuity/PROJECT-STATE.md`](../../governance/continuity/PROJECT-STATE.md) — STAGE-04 / SPEC-04 cerrados en evidencia; `next_action: complete_spec`
- [`docs/planning/GLOBAL-PLAN.md`](../GLOBAL-PLAN.md) §1, §3, §4 (STAGE-05, riesgos volumen editorial)
- [`docs/planning/stages/STAGE-04.md`](STAGE-04.md)
- [`docs/evidence/SPEC-04/CLOSURE-REPORT.md`](../../evidence/SPEC-04/CLOSURE-REPORT.md)
- [`docs/02-architecture/APPLICATION-CATALOG.md`](../../02-architecture/APPLICATION-CATALOG.md)
- [`docs/00-product-definition/DOC-04-modelo-funcional.md`](../../00-product-definition/DOC-04-modelo-funcional.md) — capacidades MVP (referencia)
- [`AGENTS.md`](../../../AGENTS.md) — router producto/dominio

## Riesgos y dependencias

| Riesgo | Mitigación |
|--------|------------|
| Volumen 7×21×4 | Troceo por SPEC/batches; seeds por oleadas (patrón BATCH-17 `seed-wave-plan`) |
| Contenido programas 2–7 no listo (cliente) | SPEC-05 puede definir placeholders vs bloques reales; dependencia editorial explícita |
| Admin “scope creep” | Admin **mínimo**; import/seed como Plan B |
| Coste multimedia | STACK §7 + política media STAGE-03; sin CDN enterprise en esta etapa |