# Camino de Conciencia — agentes

## Índice documental — dos archivos, dos roles

| Archivo | Para quién | Para qué |
|---------|------------|----------|
| [`docs/README.md`](docs/README.md) | Personas y agentes | **Catálogo exhaustivo** de todo `docs/`: qué es cada documento, estado, secciones donde buscar respuestas, relaciones producto↔dominio↔ingeniería, batches, stack, etc. **Punto de entrada si no sabes qué archivo abrir.** |
| **`AGENTS.md`** (este) | Agentes sobre todo | **Router operativo:** acción concreta → documento; árbol resumido; matriz rápida; reglas de mantenimiento; comandos `pnpm`; enlaces a visual-lab. |

**Orden recomendado para un agente:** `PROJECT-STATE` → [`WORKING-CONTEXT.md`](docs/governance/continuity/WORKING-CONTEXT.md) (si existe y está alineado) → si hace falta contexto amplio, **`docs/README.md`** → si ya sabes la tarea, tabla «Router rápido» más abajo en este archivo.

No duplicar en `AGENTS.md` el detalle de cada DOC; mantener el detalle en `docs/README.md` y aquí solo navegación y gobierno.

## Comunicación con la persona usuaria

Al **explicar**, **resumir** o **cerrar** una tarea, el texto debe entenderse en **una lectura rápida**. Evitar jerga de proceso sin traducción.

Cada resumen debe incluir, en lenguaje llano y con viñetas cortas:

1. **Qué está hecho** — hechos concretos (archivos creados, decisiones tomadas), no solo nombres de artefactos.
2. **Qué no está hecho** — qué sigue siendo borrador, plan o pendiente de ejecución.
3. **Qué puedes hacer tú ahora** — 1–3 pasos claros («leer X», «aprobar Y», «decir Z al agente»). Si no hay acción humana, decirlo explícitamente.

No cerrar solo con tablas técnicas, trazabilidad o referencias a IDs (SPEC, BATCH, RISK) sin una frase que diga **qué significa eso para el siguiente paso**.

## Mantenimiento documental (obligatorio en commits que toquen `docs/`)

Si el commit **añade, renombra, mueve o elimina** archivos bajo `docs/`:

1. Revisar si hay documentos nuevos o rutas obsoletas (p. ej. `git status` / listado de `docs/`).
2. Actualizar **[`docs/README.md`](docs/README.md)** — entrada por archivo, tablas y relaciones.
3. Actualizar **este `AGENTS.md`** — router, árbol y matriz si cambia la navegación.
4. Si el cambio afecta al pointer de trabajo, actualizar también [`docs/governance/continuity/PROJECT-STATE.md`](docs/governance/continuity/PROJECT-STATE.md) según el framework Eurega.

Incluir en el mensaje de commit o en la descripción del PR que los índices fueron sincronizados (cuando aplique).

## Primero: estado y cadencia

1. **Estado actual (siempre):** [`docs/governance/continuity/PROJECT-STATE.md`](docs/governance/continuity/PROJECT-STATE.md) — etapa, SPEC, batch, issue activos y `next_action`.
2. **Mapa de `docs/`:** [`docs/README.md`](docs/README.md) — catálogo exhaustivo; consultarlo antes de abrir documentos sueltos sin ruta clara.
3. **Metodología:** Planning Global → Planning de Etapa → **SPEC** → **BATCH** → **ISSUE** (reglas en [`docs/eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md`](docs/eurega/PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md)).
4. **Comandos de verificación (raíz del monorepo):**

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

5. **Arranque local:** ver sección [Arranque local (dev)](#arranque-local-dev) y [`README.md`](README.md) (detalle para personas).

## Arranque local (dev)

Orden típico para **API + móvil Android** (spikes y producto). Raíz del monorepo; fuente ampliada: [`README.md`](README.md).

| Paso | Comando / acción | Notas |
|------|------------------|--------|
| 1 | `pnpm install` | Una vez por clone |
| 2 | `apps/api/.env` desde [`apps/api/.env.example`](apps/api/.env.example) | Prisma Postgres: `DATABASE_URL` (pooled) + `DIRECT_URL` (direct). Sin Docker: no uses `pnpm db:up` |
| 3 | `pnpm db:migrate:deploy` | Tras cambiar schema o primer arranque |
| 4 | `pnpm dev:api` | `:3000`, `/health`, `/docs`, `/spike/items` |
| 5 | `pnpm dev:mobile` → **`a`** (emulador) o Expo Go | Spike: tab **Spike API** en `apps/mobile/app/(tabs)/` |
| 6 | Base URL en móvil | Emulador: `http://10.0.2.2:3000`; físico: IP LAN del PC. Ver `apps/mobile/lib/api-base-url.ts`, `env.example` |

**Admin:** `pnpm dev:admin` (`:3001`); operaciones editoriales dev → [`docs/evidence/SPEC-05/batch-26/editorial-ops-runbook.md`](docs/evidence/SPEC-05/batch-26/editorial-ops-runbook.md). **Todo:** `pnpm dev` (logs mezclados).

**Problemas frecuentes:** `DATABASE_URL` vieja en la shell del SO; emulador sin AVD abierto; móvil apuntando a `localhost` en lugar de `10.0.2.2` o IP LAN. Evidencia spikes móvil/API: `docs/evidence/SPEC-02/batch-05/`.

## Caché de contexto (agentes)

Archivo: [`docs/governance/continuity/WORKING-CONTEXT.md`](docs/governance/continuity/WORKING-CONTEXT.md).

- **Para qué:** recordar solo lo necesario para **tareas inminentes** (orden de lectura, rutas, hechos con origen) y reducir relecturas.
- **Autoridad:** por debajo de `PROJECT-STATE` y de los DOC/specs. Antes de **editar** documentación de producto/dominio/arquitectura, relee la fuente citada.
- **Al empezar:** lee `WORKING-CONTEXT` tras `PROJECT-STATE`. Si `alineado_con` o la tarea **no cuadran** con el pointer actual → **elimina** el snapshot obsoleto y **reescribe** el archivo entero para la tarea actual (no append histórico).
- **Al terminar** una sesión o sub-hito: actualiza el snapshot para la próxima sesión; borra secciones en desuso; promueve lo estable a SPEC/DOC y quítalo de la caché.
- **Tamaño:** mantener breve (~120 líneas útiles como máximo). Cada hecho cacheado lleva ruta al origen.

---

## Router rápido por acción

| Si vas a… | Lee primero | Hitos clave en ese doc |
|-----------|-------------|------------------------|
| Saber **dónde está el proyecto** | `PROJECT-STATE.md` | YAML `current.*`, `status.*`, `next_action` |
| **Reanudar** sin releer todo | `WORKING-CONTEXT.md` | Snapshot activo; invalidar y reemplazar si está viejo |
| **Planificar** etapas o prioridades | `GLOBAL-PLAN.md` | §1 entregable; STAGE-01…09 (v0.3: STAGE-03 fundamentos, STAGE-04 Muladhara); §5 siguiente paso |
| **Especificar** trabajo técnico | Framework §5 + `SPEC-0N-*.md` | Alcance, batches, criterios de aceptación |
| **Ejecutar** un lote de la SPEC | `BATCH-0N.md` + SPEC padre | Objetivo del batch, estado, issues |
| **Entender el producto** (visión, MVP) | `descripcion-principal.md` | §14 alcance MVP, §15 exclusiones, §19 pendientes |
| **Capacidades y flujos** de la app | `DOC-04-modelo-funcional.md` | §6 capacidades, §7 flujos, §10 MVP, §11 decisiones pendientes |
| **UX, pantallas y navegación** | `DOC-07-experiencia-e-interaccion.md` | §5 navegación, §6 Home, §7 actividad, §9 progreso, §13 pendientes |
| **Mockups / PDF propuestas** | `docs/design/README.md` | `proposals/v1.2/`; no editar PDFs; DOC-07 §14 |
| **Entidades y datos** (dominio) | `DOC-05-modelo-de-informacion.md` | Programa, etapa, bloques, progreso, reflexión; §12 pendientes |
| **Mapa del dominio y BC** | `01-domain/DOMAIN-MAP.md`, `CONTEXT-MAP.md` | Áreas conceptuales; contextos candidatos (no = apps ni módulos Nest) |
| **Apps ↔ dominio** | `02-architecture/APPLICATION-CATALOG.md` | Mobile, API, admin; capacidades; pendientes de persistencia/contratos |
| **Pedagogía y lección diaria** | `modelo-pedagogico.md` | 4 modalidades, estructura día (§5), audio (§11), privacidad (§10.3) |
| **Auditar contenido real en BD** | `docs/analysis/CONTENT-DATABASE-AUDIT.md` | §1 resumen, §5 taxonomía, §6 jornadas, §10 anomalías |
| **Modelo de experiencia secuencial** | `docs/analysis/EDITORIAL-EXPERIENCE-MODEL.md` | §2 catálogo, §3 fases, §6 recorridos, §10 resolución D1–D21, §11 trazabilidad |
| **Contenido del programa 1** (inventario) | `DOC-03.1.md` | §3 organización, §4 inventario masivo, §5 días pendientes, §7 decisiones |
| **Elegir stack / arquitectura** | `STACK-TECNOLOGICO-….md` | §4 stack, §5 arquitectura lógica, §6 monorepo, §12 spike validación |
| **Monorepo ya creado** (qué hay) | `INFORME-INICIALIZACION-MONOREPO.md` | Apps, versiones, comandos, decisiones, §6 pendiente |
| **Arrancar API + móvil en dev** | `README.md` § Desarrollo + § Arranque local (dev) aquí | `dev:api`, `dev:mobile`, URL `10.0.2.2`, `.env` en `apps/api` |
| **Ingeniería** (índice) | `03-engineering/README.md` | Enlace SPEC-01, stack, nota `requisitos-cliente` |
| **Efectos visuales / Skia** | Repo hermano `../visual-lab/` | `visual-lab/docs/PORTABILITY-POLICY.md`, `INTEGRATING-INTO-CAMINO.md` |
| **Crear issues de un batch** | `docs/issues/how-to-build-each-issue.md` + `.agents/skills/create-batch-issues/` | Guía paso 1; skill + `issue-contract.md` |
| **Convención skills** | `docs/skills/skills-frontmatter.md` | Frontmatter YAML obligatorio |

**Jerarquía de autoridad en conflicto:** `PROJECT-STATE` → SPEC/BATCH activos → Framework Eurega → stack → producto (DOC-03/04/05, descripción) → informes de ingeniería.

**Visual Lab:** preproducción Android-first; que funcione en el lab **no** garantiza Camino — alinear deps en `apps/mobile` (Skia aún no en mobile). Ver `visual-lab/docs/PORTABILITY-REGISTER.md`.

---

## Árbol de `docs/` (resumido)

Detalle por documento: **[`docs/README.md`](docs/README.md)**. Raíz: `docs/`

```
docs/
├── governance/
│   └── continuity/
│       ├── PROJECT-STATE.md          # Puntero vivo: etapa, spec, batch, issue, next_action, status
│       └── WORKING-CONTEXT.md        # Caché agente (tarea inminente); reemplazar si desalineado u obsoleto
│
├── eurega/
│   └── PROJECT_DOCUMENTATION_FRAMEWORK_v1.1.md
│       # Marco Eurega: planning, SPEC, BATCH, ISSUE, pointer, estados, trazabilidad,
│       # organización repo, AGENTS/MCP, calidad; §23 resumen operativo
│
├── planning/
│   ├── GLOBAL-PLAN.md                # v0.2: entregable APK interno; STAGE-01…05 MVP, 06–08 post-MVP
│   └── stages/                       # STAGE-NN.md — /next-etapa
│
├── specs/
│   ├── SPEC-01-monorepo-foundation.md   # STAGE-01 completed
│   ├── SPEC-02-stack-validation-spike.md  # STAGE-02 COMPLETED — informe docs/evidence/SPEC-02/CLOSURE-REPORT.md
│   ├── SPEC-03-product-foundations.md    # STAGE-03 completed — fundamentos; batches 12–16; CLOSURE evidence/SPEC-03/
│   ├── SPEC-04-vertical-muladhara.md     # STAGE-04 completed — Muladhara vertical; batches 17–22
│   └── SPEC-05-content-scale-platform.md # STAGE-05 approved — BATCH-26 completed; BATCH-27 in_progress (mobile); BATCH-25 planned; BATCH-28 planned
│
├── batches/
│   ├── BATCH-01.md                   # Fundación workspace/packages/tooling — completed
│   ├── BATCH-02.md                   # Aplicaciones mobile/api/admin — completed
│   ├── BATCH-03.md                   # Infra Docker/Prisma — completed
│   └── BATCH-04.md                   # Validación CI/tests — completed
│   # Issues: docs/issues/README.md — BATCH-NN.md por batch; create-batch-issues; publish-github prevista
│
├── 02-architecture/
│   ├── STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md
│   ├── DOC-06-arquitectura-tecnica-v0.1.md
│   └── APPLICATION-CATALOG.md       # Apps monorepo ↔ dominio (borrador; sin owner de datos)
│       # Decisión stack: contexto 7×21×4 modalidades, principios 0€, RN+Expo, Nest, CMS,
│       # arquitectura lógica, estructura monorepo, contenido/versionado, seguridad,
│       # descartados, riesgos, §12 validación técnica pre-producto, decisión propuesta
│
├── 03-engineering/
│   ├── README.md                     # Índice ingeniería; SPEC-01; aviso requisitos-cliente no migrados
│   └── INFORME-INICIALIZACION-MONOREPO.md
│       # Post SPEC-01: estructura, versiones instaladas, comandos, pruebas agente, decisiones
│       # dominio solo en API, puerto admin 3001; pendiente spike §12 stack
│
├── 00-product-definition/
│   ├── descripcion-principal.md      # DOC fundacional: visión, principios, recorrido, modalidades,
│   │                                 # jornada, progresión, AV, diario, MVP/exclusiones, evolución
│   ├── modelo-pedagogico.md          # DOC-02: 4 modalidades, estructura lección (YO SOY, práctica…),
│   │                                 # duraciones, fuentes/chakras, ejercicios/meditación, audio
│   ├── DOC-04-modelo-funcional.md    # Capacidades (programas, itinerario, profundidad, diario…),
│   │                                 # flujos 7.x, reglas, estados, MVP, trazabilidad
│   ├── DOC-07-experiencia-e-interaccion.md  # UX/UI: navegación, Home, actividad, visual, §13 pendientes
│   └── DOC-03.1.md                   # Programa 1 (Muladhara): identidad, organización, inventario
│                                     # editorial masivo (§4), días pendientes, criterios cierre
│
├── 01-domain/
│   └── DOC-05-modelo-de-informacion.md
│       # Modelo conceptual: programa, unidad, etapa, bloques, actividades, multimedia,
│       # usuario/progreso/reflexión/preferencias, separación editorial vs uso, versionado, §12 pendientes
│
├── design/
│   ├── README.md                     # Artefactos UX/UI; norma en DOC-07
│   └── proposals/v1.2/               # PDF Home + Actividad (originales); índice README
│
├── analysis/
│   ├── CONTENT-DATABASE-AUDIT.md     # Inventario real de jornadas/bloques en BD (Muladhara 1–21 + Svadhisthana 1–7)
│   └── EDITORIAL-EXPERIENCE-MODEL.md # Gramática editorial 1.0, fases, recorridos y resolución D1–D21
│
└── skills/
    └── skills-frontmatter.md         # Estándar frontmatter de skills (name, description, metadata)
```

### Carpetas mencionadas pero fuera de `docs/` (agentes)

```
camino/                               # Monorepo (este repo)
├── AGENTS.md                         # Este archivo
├── README.md                         # Arranque: BD, dev:api / dev:mobile / admin, URLs móvil↔API
├── apps/
│   ├── mobile/                       # Expo 58, RN — producto MVP Android
│   ├── api/                          # NestJS + Prisma + health
│   └── admin/                        # Next.js CMS/admin
├── packages/                         # contracts, schemas, config, tooling
├── infrastructure/docker/            # PostgreSQL compose
└── .agents/skills/
    └── create-batch-issues/          # Generar documento de issues para un BATCH

../visual-lab/                        # Laboratorio visual (repo hermano, no dentro de docs/)
    docs/PORTABILITY-POLICY.md
    docs/INTEGRATING-INTO-CAMINO.md
    docs/PORTABILITY-REGISTER.md
    src/experiments/*/INTEGRATION.md
```

### Entrada de cliente (no confirmada)

`docs/requisitos-cliente/` — citada en `03-engineering/README.md` como **no migrada** a `00-product-definition`; no usar como requisitos firmes hasta revisión formal.

---

## Matriz producto ↔ dominio ↔ ingeniería

| Pregunta | Documento | Sección útil |
|----------|-----------|--------------|
| ¿Qué debe hacer la app? | DOC-04 | §6 capacidades, §7 flujos |
| ¿Cómo se ve y se navega? | DOC-07 | §5–§7, §9 |
| ¿Dónde está el mockup/PDF? | design/ | proposals/v1.2 |
| ¿Qué entidades existen? | DOC-05 | §4 vista general, §5–9 conceptos |
| ¿Cómo es un día de contenido? | modelo-pedagogico | §5 estructura editorial |
| ¿Qué está en el programa 1? | DOC-03.1 | §4 inventario |
| ¿Qué hay realmente cargado en BD? | CONTENT-DATABASE-AUDIT | §4 inventario, §6 clasificación, §12 conclusiones |
| ¿Cómo serían las jornadas en pasos? | EDITORIAL-EXPERIENCE-MODEL | §2 tipos, §3 fases, §7 ejemplos, §10 resolución, §11 trazabilidad |
| ¿Visión y límites MVP? | descripcion-principal | §14–§15 |
| ¿Con qué se construye? | STACK | §4–§6 |
| ¿Qué está implementado ya? | INFORME-INICIALIZACION | §1–§5 |

---

## Comandos Eurega (`/next-*`)

Invocación en chat (skills en `.agents/skills/`). **Antes de actuar**, cada skill lee fuentes de verdad según [`.agents/skills/eurega-workflow/references/source-authority.md`](.agents/skills/eurega-workflow/references/source-authority.md). Si hay conflicto entre documentos, **detener** y reportar — no resolver en silencio.

| Comando | Qué hace | Cuándo |
|---------|----------|--------|
| `/next-etapa` | Crea `docs/planning/stages/STAGE-NN.md` desde GLOBAL-PLAN | Falta planning de etapa |
| `/next-spec` | Crea la siguiente SPEC del checklist de etapa | Tras etapa documentada; SPEC en Draft hasta aprobación humana |
| `/next-batch` | Crea `docs/batches/BATCH-NN.md` + issues (`create-batch-issues`) | SPEC **Approved** |
| `/next-issue` | Implementa la issue activa del pointer | Tras issues en `docs/issues/` |
| `/create-batch-issues <n>` | Issues en `docs/issues/` + GitHub (`gh`) | Batch ya debe existir |
| `/publish-github-issues <n>` | Reintentar subida a GitHub | Si `next_action: publish_issues` |

Pointer: [`docs/governance/continuity/PROJECT-STATE.md`](docs/governance/continuity/PROJECT-STATE.md). Transiciones: [pointer-transitions.md](.agents/skills/eurega-workflow/references/pointer-transitions.md). Marco: Framework §8–§9.

## Skills y documentación agente

- Workflow compartido: `.agents/skills/eurega-workflow/` (plantillas + autoridad de fuentes).
- Crear issues de batch: `.agents/skills/create-batch-issues/SKILL.md` (requiere `issue-contract.md`).
- Formato skills: `docs/skills/skills-frontmatter.md`.

---

## Notas para no perder tiempo

- **DOC-03.1** es muy largo (~6000 líneas): ir directo a §3–§7 salvo que necesites un día concreto en §4.
- Siempre `PROJECT-STATE` antes de trabajo nuevo; avanzar planificación con `/next-etapa` … `/next-issue` (tabla arriba).
- Desarrollo mobile: `apps/mobile/package.json`; rutas en `apps/mobile/app/` (Expo Router).
- No confundir **etapa pedagógica** (producto) con **STAGE-0N** (planning técnico en GLOBAL-PLAN).