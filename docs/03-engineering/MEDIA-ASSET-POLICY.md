# Política de assets multimedia

| Campo | Valor |
|-------|--------|
| **Estado** | Vigente (SPEC-03 BATCH-13 ISSUE-01) |
| **Fecha** | 2026-12-13 |
| **Decisiones** | [DF-03-01](#df-03-01-almacenamiento-media) |
| **Referencias** | [SPEC-03](../specs/SPEC-03-product-foundations.md), [DOC-05 §7](../01-domain/DOC-05-modelo-de-informacion.md), [GLOBAL-PLAN §1](../planning/GLOBAL-PLAN.md), [STACK §7.5](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md) |

## Propósito

Definir cómo se **nombran**, **versionan**, **publican** y **consumen** los recursos audiovisuales del producto en MVP, sin fijar aún el modelo Prisma de contenido (BATCH-14). Alinea ingeniería con el vocabulario de dominio (recurso multimedia, ubicación, publicación).

## Relación con DOC-05

En dominio, un **recurso multimedia** tiene identificador estable, tipo (audio, vídeo, imagen), referencia a ubicación, metadatos de presentación y estado de publicación ([DOC-05 §7](../01-domain/DOC-05-modelo-de-informacion.md)). Esta política fija la **convención de rutas publicadas** y el **almacenamiento técnico**; no sustituye las entidades editoriales (bloques, jornadas, modalidades).

## Identificadores y rutas publicadas

### Plantilla de path (relativo al origen media)

```text
{programId}/{day}/{modality}/{type}/{version}/{filename}
```

| Segmento | Valores | Notas |
|----------|---------|--------|
| `programId` | `muladhara`, `svadhisthana`, … `sahasrara` | Mismo slug que programas en producto |
| `day` | `01` … `21` | Jornada del programa (siempre dos dígitos) |
| `modality` | `principiante`, `medio`, `avanzado`, `experto` | Profundidad DOC-04 |
| `type` | `image`, `audio`, `video` | Tipo de recurso |
| `version` | `v1`, `v2`, … | Bump al reemplazar archivo sin cambiar contenido editorial |
| `filename` | nombre con extensión | kebab-case recomendado |

### URL en desarrollo (prevista ISSUE-02)

Base API + prefijo estático, por ejemplo:

```text
http://localhost:3000/media/{programId}/{day}/{modality}/{type}/{version}/{filename}
```

### Fixture de prueba E2E (BATCH-13)

Rutas acordadas para los tres tipos en ISSUE-02/03:

| Tipo | Path relativo ejemplo (dev, en repo) |
|------|-------------------------------------|
| Imagen | `muladhara/01/principiante/image/v1/cover.jpg` |
| Audio | `muladhara/01/principiante/audio/v1/intro.mp3` |
| Vídeo | `muladhara/01/principiante/video/v1/sample.mp4` |

La API solo **sirve** archivos bajo `published`; el contenido editorial referenciará la URL completa o path relativo + base (BATCH-14).

## Formatos objetivo (MVP)

| Tipo | Formatos preferidos | Notas |
|------|---------------------|--------|
| Imagen | WebP, JPEG | Hero, ilustraciones, thumbnails |
| Audio | M4A (AAC), MP3 | Reproductor: expo-audio (SPEC-02 GO) |
| Vídeo | MP4 (H.264 + AAC) | Reproductor: expo-video (SPEC-02 GO) |

No hay pipeline de transcoding obligatorio en SPEC-03; archivos **published** deben entregarse ya en formato objetivo.

## Pipeline: original → processed → published

| Etapa | Qué es | Dónde vive |
|-------|--------|------------|
| **Original** | Fuente editorial (master, proyecto DAW, RAW) | Fuera del runtime de app/API en prod; puede estar en almacén editorial interno o disco del equipo |
| **Processed** | Export intermedio (normalización, compresión) | Opcional; carpeta de build o CI futuro |
| **Published** | Lo que la app consume por HTTPS | Dev: `apps/api/public/media/` (ver DF-03-01); prod: object storage o equivalente |

Solo **published** se versiona en el path `vN`. Cambios de copy editorial sin nuevo archivo no requieren nuevo `version`.

## DF-03-01: almacenamiento media

| Campo | Valor |
|-------|--------|
| **ID** | DF-03-01 |
| **Tema** | Almacenamiento y distribución de media |
| **Decisión dev** | Archivos **published** en repo bajo `apps/api/public/media/`, servidos por módulo estático NestJS en la misma API (`pnpm dev:api`). Implementación: BATCH-13 ISSUE-02. |
| **Candidato producción** | Object storage de coste ~0€ (p. ej. Cloudflare R2 u homólogo evaluado en [STACK §7.5](../02-architecture/STACK-TECNOLOGICO-CAMINO-DE-CONCIENCIA.md)); URLs públicas o firmadas según necesidad posterior. |
| **Plan B (SPEC-03)** | Si object storage bloquea: URLs HTTPS almacenadas en DB + archivos **published** servidos por **API estática** o bucket simple **sin** CDN avanzado. |
| **Registrado en** | Este documento; puntero en [SPEC-03](../specs/SPEC-03-product-foundations.md) tabla decisiones. |

## Caché, offline y streaming (MVP)

Según [GLOBAL-PLAN §1](../planning/GLOBAL-PLAN.md):

| Datos | Comportamiento MVP |
|-------|-------------------|
| Texto editorial y metadatos JSON | Caché local en dispositivo (detalle tecnología: BATCH-15) |
| Audio y vídeo | **Streaming** con red activa; **no** descarga masiva ni biblioteca offline de AV en MVP |
| Invalidación | Nuevo `version` en path o cambio de URL en respuesta API |

La app no debe asumir que todos los AV están disponibles sin conexión. Reintentos y estados de error en UI: BATCH-15.

## Seguridad y tamaño (dev)

- Assets de prueba: tamaño razonable para git (evitar masters de vídeo); documentar límites en evidencia BATCH-13.
- Producción: no exponer carpetas **original**; solo **published**.

## Trazabilidad batches

| Batch | Entrega relacionada |
|-------|---------------------|
| BATCH-13 ISSUE-02 | Hosting estático dev + assets de prueba |
| BATCH-13 ISSUE-03 | Consumo Android Wi‑Fi |
| BATCH-14 | Referencias media en modelo de contenido / OpenAPI |
| BATCH-15 | Cliente API, caché metadatos, estados UI |

## Historial

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 1.0 | 2026-12-13 | Política inicial; cierre DF-03-01 dev + candidato prod |