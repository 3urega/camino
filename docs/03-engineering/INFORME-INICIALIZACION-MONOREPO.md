# Informe de inicialización — SPEC-01

- **Fecha:** 2025-12-10
- **SPEC:** [SPEC-01](../specs/SPEC-01-monorepo-foundation.md)

## 1. Estructura del monorepo

Monorepo PNPM con `apps/mobile`, `apps/api`, `apps/admin`, paquetes `contracts`, `schemas`, `config`, `tooling`, e `infrastructure/docker`.

## 2. Tecnologías instaladas (principales)

| Área | Versiones representativas |
|------|-------------------------|
| Expo / RN | expo ~58, react-native 0.88, react 19.3 |
| NestJS | ^10.4 |
| Next.js | 16.5 |
| Prisma | ^6.19 |
| pnpm | 9.15 (raíz) |

## 3. Comandos de arranque

Ver [README.md](../../README.md): `pnpm db:up`, `pnpm db:migrate`, `pnpm dev:api`, `pnpm dev:admin`, `pnpm dev:mobile`.

## 4. Pruebas (entorno agente)

- `@camino/api`: unit tests OK; build OK.
- `@camino/schemas`: vitest OK.
- `@camino/admin`: typecheck OK.
- Docker no disponible en el entorno de generación: no se validó arranque real de PostgreSQL ni `prisma migrate` contra contenedor (configuración y migración versionada incluidas).

## 5. Decisiones

- Dominio solo en `apps/api`; paquetes compartidos limitados a contratos/esquemas.
- Admin en puerto **3001** para no colisionar con la API (3000).
- Tabla técnica `InfrastructureProbe` para validar Prisma sin modelo de negocio.

## 6. Pendiente

- Ejecutar spike del stack (§12 del documento de stack) cuando haya SPEC dedicada.
- Planning Global y primera etapa funcional.
- Migrar `docs/requisitos-cliente/` a `00-product-definition`.

## 7. Próximo paso recomendado

Completar en máquina de desarrollo: `pnpm db:up` + `pnpm db:migrate` + verificar `GET /health` con `database: up`. Después, definir Planning de Etapa para el spike técnico o primer vertical del MVP.