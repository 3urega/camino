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
- PostgreSQL: **Docker** (`pnpm db:up`) **o** [Prisma Postgres](https://www.prisma.io/docs/postgres) (sin Docker)
- **App móvil en Android:** [Android Studio](https://developer.android.com/studio) (emulador AVD) **o** teléfono con [Expo Go](https://expo.dev/go). En Windows no hace falta Xcode.

## Instalación

```bash
pnpm install
```

## Base de datos

**Sin Docker (recomendado si no tienes Docker):** crea una base en [Prisma Console](https://console.prisma.io/), copia connection strings **pooled** y **direct**, y ponlas en **`apps/api/.env`** (plantilla: [`apps/api/.env.example`](apps/api/.env.example)):

- `DATABASE_URL` → `pooled.db.prisma.io` (API Nest en runtime)
- `DIRECT_URL` → `db.prisma.io` (migraciones y Studio)

```bash
pnpm --filter @camino/api db:generate
pnpm db:migrate:deploy
pnpm db:seed
```

(`db:seed` carga Muladhara completo: programa `muladhara`, jornadas 1–21, 4 modalidades desde DOC-03.1; y Svadhisthana jornadas 1–7 desde DOC-03.2.)

**Con Docker local:**

```bash
cp .env.example .env
pnpm db:up
pnpm db:migrate
```

No definas `DATABASE_URL` a la vez en la raíz y en `apps/api/prisma/.env`; usa **`apps/api/.env`** para Prisma Postgres.

Copia la plantilla si aún no tienes secretos locales:

```bash
# Windows (PowerShell), desde la raíz del monorepo
Copy-Item apps/api/.env.example apps/api/.env
```

## Desarrollo: API + app nativa

Flujo habitual con **dos terminales** en la raíz del monorepo (`camino/`).

### 1. API (NestJS)

```bash
pnpm dev:api
```

(`dev:api` compila antes `@camino/schemas` a `dist/`; la API importa Zod en runtime.)

- URL en el PC: `http://localhost:3000`
- Health: `http://localhost:3000/health` (espera `database: up` si PostgreSQL está bien configurado)
- Swagger / spike: `http://localhost:3000/docs` → rutas bajo `/spike/items`
- Media estática (dev): `http://localhost:3000/media/...` — ver [`apps/api/public/media/README.md`](apps/api/public/media/README.md)
- Expo **web** (`localhost:8081`): la API permite CORS desde `localhost` en desarrollo (spikes REST).

Si `health` muestra la base caída: revisa `apps/api/.env`, ejecuta `pnpm db:migrate:deploy` y que no tengas un `DATABASE_URL` antiguo exportado en la shell del sistema (puede pisar el `.env`).

### 2. Móvil (Expo / React Native)

```bash
pnpm dev:mobile
```

Se abre **Metro**. Luego:

| Entorno | Qué hacer |
|---------|-----------|
| **Emulador Android** | Abre un AVD en Android Studio → en la terminal de Metro pulsa **`a`** |
| **Teléfono físico** | Misma Wi‑Fi que el PC → escanea el QR con Expo Go |
| **Navegador (solo UI web)** | Pulsa **`w`** o `pnpm --filter @camino/mobile web` |

Pestañas de spike (validación SPEC-02): **Home**, **Spike API** (consume la API), **Spike motion** (Reanimated).

#### URL de la API desde el móvil

El móvil **no** usa `localhost` del PC. Configura la base HTTP en la pestaña Spike API o con variable de entorno:

| Desde | Base URL típica |
|-------|-----------------|
| Emulador Android | `http://10.0.2.2:3000` (por defecto en la app) |
| Teléfono en la misma red | `http://<IP-LAN-de-tu-PC>:3000` |
| Metro web en el PC | `http://localhost:3000` |

Opcional: `apps/mobile/.env` con `EXPO_PUBLIC_API_BASE_URL` (plantilla [`apps/mobile/env.example`](apps/mobile/env.example)). Tras cambiar `.env`, reinicia Metro.

La API usa HTTP en local; en `apps/mobile/app.json` está `android.usesCleartextTraffic` para el emulador/dispositivo.

### 3. Admin (opcional)

```bash
pnpm dev:admin
```

Panel en `http://localhost:3001`.

### Todo a la vez

```bash
pnpm dev
```

Arranca mobile, API y admin en paralelo (logs mezclados; para depurar suele ser más cómodo terminales separadas).

## Comprobaciones rápidas

```bash
# API viva
curl http://localhost:3000/health

pnpm db:studio   # Prisma Studio (usa DIRECT_URL del .env de api)
```

## Arranque (referencia)

| Comando | Qué levanta |
|---------|-------------|
| `pnpm dev:api` | API `:3000` |
| `pnpm dev:mobile` | Expo Metro |
| `pnpm dev:admin` | Admin `:3001` |
| `pnpm dev` | Los tres |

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