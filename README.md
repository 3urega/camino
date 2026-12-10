# Camino de Conciencia

Monorepo del producto **Camino de Conciencia**: aplicación móvil (Expo), API (NestJS) y panel administrativo (Next.js).

## Arquitectura

```text
apps/mobile   → React Native + Expo (Android primero)
apps/api      → NestJS + Prisma + PostgreSQL
apps/admin    → Next.js
packages/*    → contratos, esquemas Zod y tooling compartido
```

Documentación: [`docs/`](docs/). Estado del trabajo: [`docs/governance/continuity/PROJECT-STATE.md`](docs/governance/continuity/PROJECT-STATE.md).

## Requisitos previos

- Node.js 20+
- [pnpm](https://pnpm.io/) 9+
- [Docker](https://www.docker.com/) (PostgreSQL local vía Compose)

## Instalación

```bash
pnpm install
cp .env.example .env
```

## Base de datos (desarrollo local)

```bash
pnpm db:up
pnpm db:migrate
```

Variables en `.env` (ver `.env.example`). `DATABASE_URL` debe apuntar al PostgreSQL del contenedor.

## Arranque

```bash
pnpm dev:api      # API en http://localhost:3000
pnpm dev:admin    # Admin en http://localhost:3001
pnpm dev:mobile   # Expo (Metro)
```

Health check: `GET http://localhost:3000/health`  
Swagger: `http://localhost:3000/docs`

Prisma Studio:

```bash
pnpm db:studio
```

## Comandos raíz

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Arranca mobile, api y admin en paralelo |
| `pnpm build` | Build de todos los workspaces |
| `pnpm lint` | ESLint en workspaces |
| `pnpm typecheck` | TypeScript sin emitir |
| `pnpm test` | Tests unitarios |
| `pnpm db:up` / `pnpm db:down` | PostgreSQL en Docker |

## Licencia

Privado — uso interno del proyecto.