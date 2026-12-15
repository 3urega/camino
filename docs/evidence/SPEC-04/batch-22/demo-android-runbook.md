# Runbook — demo Android SPEC-04 (Muladhara día 1)

| Campo | Valor |
|-------|--------|
| Issue | [BATCH-22-ISSUE-01](../../../issues/BATCH-22.md#batch-22-issue-01-android-demo-runbook-and-e2e-evidence) · [GitHub #36](https://github.com/3urega/camino/issues/36) |
| Fecha | 2026-12-15 |
| Programa / día | `muladhara` · jornada **1** (DF-04-01) |

Objetivo: reproducir el **vertical demo** en Android (emulador o físico): API con seed, Home producto, actividad día 1, media si el seed la expone, progreso local y comprobación tras **cold start**.

---

## 1. Prerrequisitos

| Requisito | Notas |
|-----------|--------|
| Node 20+, pnpm 9+ | Raíz monorepo `camino/` |
| PostgreSQL | Prisma Postgres en `apps/api/.env` **o** Docker (`pnpm db:up`) — ver [README](../../../../README.md) |
| Android Studio AVD **o** Expo Go | Misma Wi‑Fi si es físico |
| `apps/api/.env` | `DATABASE_URL` (pooled) + `DIRECT_URL` (direct) desde [`.env.example`](../../../../apps/api/.env.example) |

No uses `localhost` en el móvil para la API; ver sección 4.

---

## 2. Base de datos y seed

Desde la **raíz** del monorepo:

```bash
pnpm install
pnpm --filter @camino/api db:generate
pnpm db:migrate:deploy
pnpm db:seed
```

Comprobar API:

```bash
pnpm dev:api
```

En otra terminal (PC):

```bash
curl -s http://localhost:3000/health
```

Esperado: `database: up` (u equivalente en el JSON de health).

Contenido demo (trazabilidad API/seed):

| Batch | Evidencia |
|-------|-----------|
| BATCH-17 | [batch-17/README.md](../batch-17/README.md) · [issue-03-api-verification.md](../batch-17/issue-03-api-verification.md) |
| BATCH-18 | [batch-18/README.md](../batch-18/README.md) (Home STAGE-04) |
| BATCH-19 | [batch-19/README.md](../batch-19/README.md) (actividad producto) |
| BATCH-20 | [batch-20/README.md](../batch-20/README.md) (media en flujo) |
| BATCH-21 | [batch-21/README.md](../batch-21/README.md) · [issue-03-home-progress.md](../batch-21/issue-03-home-progress.md) |

---

## 3. Arranque móvil

Terminal 2 (raíz):

```bash
pnpm dev:mobile
```

| Entorno | Acción |
|---------|--------|
| Emulador | Abrir AVD → en Metro pulsar **`a`** |
| Físico | Expo Go + QR; configurar base URL = IP LAN del PC (ver abajo) |

Tab inicial: **Home** (producto, no Fundamentos tab). Ruta actividad directa (dev): `/activity/muladhara/1` — ver spikes index en app.

---

## 4. URL API en el dispositivo

| Origen | Base URL |
|--------|----------|
| Emulador Android | `http://10.0.2.2:3000` (default habitual en la app) |
| Teléfono misma red | `http://<IP-LAN-PC>:3000` |
| Expo web en PC | `http://localhost:3000` |

Opcional: `apps/mobile/.env` → `EXPO_PUBLIC_API_BASE_URL` ([`env.example`](../../../../apps/mobile/env.example)). Reiniciar Metro tras cambiar.

Código de referencia: `apps/mobile/lib/api-base-url.ts`.

---

## 5. Flujo UX (paso a paso)

### A — Home

1. Abrir app en tab **Home**.
2. Confirmar hero / programa **Muladhara** y bloque **Práctica de hoy** (día sugerido = 1).
3. **Antes de abrir actividad:** en Práctica de hoy, etiqueta de progreso **«Sin empezar»** si la jornada API está en estado listo (ver BATCH-21).

### B — Ir a actividad día 1

1. Pulsar CTA de práctica / día (navegación producto → `pushProductActivityDay` → `/activity/muladhara/1`).
2. Esperar carga sin crash: bloques/modalidades del día desde API.
3. **Progreso:** al cargar con éxito, el dispositivo persiste `dayStarted` (BATCH-21).

### C — Media (si seed/API lo exponen)

1. Localizar bloque audio o vídeo en la jornada 1.
2. Iniciar reproducción; comprobar que no hay error fatal de red (URLs bajo `/media/...` en dev API).

Evidencia técnica: [batch-20](../batch-20/README.md).

### D — Volver a Home y estado «En curso»

1. Volver con tab Home o back.
2. Práctica de hoy debe mostrar **«En curso»** (hook `useDayProgress` + foco en Home).

### E — Completar día (opcional en demo)

1. En actividad, usar control de **marcar día completado** si está visible en UI.
2. Home → **«Completado»**.

### F — Cold start

1. Cerrar app por completo (swipe away / force stop).
2. Reabrir → Home → misma etiqueta de progreso que antes del cierre.

Checklist detallada: [batch-21/issue-03-home-progress.md](../batch-21/issue-03-home-progress.md) pasos A–F.

---

## 6. Verificación automática (agente)

Ejecutado en sesión 2026-12-15 (raíz monorepo). Resultado anotado abajo tras finalizar comandos.

```bash
pnpm lint
pnpm typecheck
```

| Comando | Resultado sesión agente | Notas |
|---------|-------------------------|--------|
| `pnpm lint` | **PASS** | 2026-12-15; workspaces admin, packages, api, mobile |
| `pnpm typecheck` | **PASS** | 2026-12-15; salida exit 0 monorepo |
| `pnpm test` | no ejecutado | Opcional; E2E API content si existe |

---

## 7. Tabla PASS / FAIL (demo)

| # | Paso / criterio | Agente (código/tooling) | Humano Android | Evidencia |
|---|-----------------|-------------------------|----------------|-----------|
| 1 | Migrate + seed + health API | | | [batch-17](../batch-17/issue-01-seed.md) |
| 2 | Home Muladhara + Práctica hoy | PASS (rutas + componentes) | **PENDING** | [HOME-01](../../../evidence/STAGE-04/HOME-01-implementation.md), [batch-18](../batch-18/README.md) |
| 3 | CTA → actividad día 1 API | PASS (navegación + pantalla) | **PENDING** | [batch-19](../batch-19/README.md) |
| 4 | Reproducción media día 1 | PASS (integración documentada) | **PENDING** | [batch-20](../batch-20/README.md) |
| 5 | Progreso local started / completed | PASS (store + hooks) | **PENDING** | [batch-21](../batch-21/README.md) |
| 6 | Cold start conserva etiqueta Home | PASS (wire) | **PENDING** | [issue-03-home-progress](../batch-21/issue-03-home-progress.md) |
| 7 | `pnpm lint` raíz | **PASS** | N/A | §6 |
| 8 | `pnpm typecheck` raíz | **PASS** | N/A | §6 |

**Veredicto global E2E:** **PENDING validación humana** en filas 2–6; **tooling** PASS en implementación referenciada. Actualizar fila «Humano Android» a PASS/FAIL tras ejecutar §5 en dispositivo.

---

## 8. Bloqueos conocidos

| Síntoma | Acción |
|---------|--------|
| Health `database: down` | Revisar `apps/api/.env`, `pnpm db:migrate:deploy`, variable `DATABASE_URL` en shell del SO |
| Móvil sin datos | Confirmar `10.0.2.2:3000` o IP LAN; firewall Windows |
| Emulador no arranca | AVD abierto antes de **`a`** en Metro |

Ningún bug bloqueante registrado en código durante redacción de este runbook.

---

## 9. Referencias rápidas

- [README raíz](../../../../README.md) — arranque dev
- [AGENTS.md](../../../../AGENTS.md) — tabla arranque API + móvil
- [SPEC-04 resultado](../../../specs/SPEC-04-vertical-muladhara.md) — 6 criterios observables