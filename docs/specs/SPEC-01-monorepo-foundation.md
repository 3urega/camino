# SPEC-01 — Cimentación del monorepo

- **Identificador:** SPEC-01
- **Estado:** Completed
- **Etapa:** STAGE-01 (cimentación técnica)
- **Referencias:** [Stack tecnológico](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md), [Planning global](../planning/GLOBAL-PLAN.md)

## Propósito

Preparar la estructura técnica inicial del repositorio como monorepo PNPM con aplicación móvil (Expo), backend (NestJS) y backoffice (Next.js), sin funcionalidades de negocio.

## Resultado observable

Monorepo instalable y ejecutable en local (0 €/mes en desarrollo): dependencias PNPM, tres aplicaciones arrancables, PostgreSQL vía Docker Compose, Prisma conectado, health check API, lint/typecheck/test y documentación de arranque en README raíz.

## Contexto documental

- Stack: [STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md)
- Requisitos de cliente (contexto, no confirmados como alcance): [docs/requisitos-cliente/](../requisitos-cliente/)
- Framework: [PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md](../eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md)

## Alcance

Incluye: workspace PNPM, paquetes compartidos sin dominio, scaffolds de apps, Docker/PostgreSQL, Prisma mínimo en API, tooling, CI básico, README.

Excluye: usuarios, programas, jornadas, progresión, CRUD editorial, modelos de dominio pedagógicos, servicios cloud obligatorios.

## Checklist de batches

| Batch | Descripción | Estado |
|-------|-------------|--------|
| [BATCH-01](../batches/BATCH-01.md) | Fundación: PNPM, tooling, packages | completed |
| [BATCH-02](../batches/BATCH-02.md) | Aplicaciones: Expo, NestJS, Next.js | completed |
| [BATCH-03](../batches/BATCH-03.md) | Infraestructura: Docker, PostgreSQL, Prisma | completed |
| [BATCH-04](../batches/BATCH-04.md) | Validación: tests, CI, README | completed |

## Criterios de aceptación

1. PNPM instala correctamente las dependencias.
2. PostgreSQL arranca mediante Docker Compose.
3. Prisma se conecta a PostgreSQL.
4. Prisma Studio puede ejecutarse.
5. NestJS arranca correctamente.
6. El health check de la API funciona.
7. Expo arranca correctamente.
8. Next.js arranca correctamente.
9. Las aplicaciones pueden ejecutarse de manera independiente.
10. Los scripts de lint y typecheck funcionan.
11. Los tests básicos funcionan.
12. No existen secretos versionados.
13. La documentación refleja la estructura real.
14. No se han introducido funcionalidades de negocio no especificadas.

---

# Detalle de ejecución (referencia)

## Arquitectura objetivo

```text
camino/
├── apps/
│   ├── mobile/       # React Native + Expo
│   ├── api/          # NestJS
│   └── admin/        # Next.js
├── packages/
│   ├── contracts/
│   ├── schemas/
│   ├── config/
│   └── tooling/
├── infrastructure/docker/
├── docs/
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

## Organización del dominio

El dominio pertenece a `apps/api`. No hay paquete compartido de entidades de dominio. `contracts` y `schemas` solo para fronteras entre apps.

## Restricción económica

Desarrollo local sin dependencias cloud obligatorias de pago (ver stack §7).

## Forma de trabajo incremental

- **BATCH-01:** Revisión, PNPM, monorepo, TypeScript y tooling.
- **BATCH-02:** Expo, NestJS, Next.js.
- **BATCH-03:** Docker Compose, PostgreSQL, Prisma, env.
- **BATCH-04:** Instalación limpia, arranque, tests, lint, typecheck, documentación.