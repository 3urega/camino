# BATCH-15 — Shell app: navegación, cliente API, persistencia y estados

- **SPEC:** [SPEC-03](../specs/SPEC-03-product-foundations.md)
- **Estado:** in_progress
- **Objetivo:** Preparar la infraestructura móvil reutilizable antes de la pantalla de integración (BATCH-16): navegación producto separada de spikes, cliente HTTP tipado sobre contratos de contenido, persistencia local, caché de JSON, preferencias y patrones loading/error/empty.

## Alcance

- Cierre **DF-03-02** (tecnología de persistencia local y Plan B).
- **Cliente API** tipado (`@camino/contracts`), base URL existente, errores de red/timeout básicos.
- **Navegación producto** (Expo Router): shell con Inicio placeholder y ruta reservada para integración; hub `spikes/` SPEC-02 intacto para desarrollo.
- **Caché** de respuestas de contenido (JSON) y **preferencias** simples en dispositivo.
- Componentes o patrones **loading / error / empty** reutilizables con el design system BATCH-12.

## Exclusiones

- Pantalla compuesta «Fundamentos» E2E (BATCH-16).
- Home/actividad Muladhara finales, tabs Diario / Mi camino / Biblioteca completas (DOC-07 completo).
- Cuenta usuario, sync, offline AV masivo.
- Cambios en modelo editorial API (BATCH-14 cerrado).

## Issues

- [BATCH-15-ISSUE-01](../issues/BATCH-15.md#batch-15-issue-01-local-persistence-layer-and-df-03-02) — Local persistence layer and DF-03-02 — [GitHub #15](https://github.com/3urega/camino/issues/15)
- [BATCH-15-ISSUE-02](../issues/BATCH-15.md#batch-15-issue-02-typed-content-api-client-and-json-cache) — Typed content API client and JSON cache — [GitHub #16](https://github.com/3urega/camino/issues/16)
- [BATCH-15-ISSUE-03](../issues/BATCH-15.md#batch-15-issue-03-product-navigation-shell-and-async-ui-states) — Product navigation shell and async UI states — [GitHub #17](https://github.com/3urega/camino/issues/17)

## Fuentes

- SPEC-03 § Infra app (BATCH-15), criterios 4–6, DF-03-02
- [DOC-07](../00-product-definition/DOC-07-experiencia-e-interaccion.md) §5 (navegación acotada)
- BATCH-14 content API y [`packages/contracts`](../packages/contracts/src/content.ts)
- `apps/mobile/app/`, `apps/mobile/lib/api-base-url.ts`
- [AGENTS.md](../../AGENTS.md)