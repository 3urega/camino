# DOC-03.2 — Programa 2 · Svadhisthana (chakra sacro)

| Campo | Valor |
|---|---|
| **Programa** | 2 — Svadhisthana |
| **Chakra** | Segundo chakra (elemento agua) |
| **Jornadas** | 21 |
| **Modalidades** | Principiante (5 min), Medio (10 min), Avanzado (20 min), Experto (25–30 min) |
| **Estado editorial en repo** | Días **1–7** (etapa Reconocer) en seed API; días **8–21** pendientes de fichas cliente |

## Plantilla de ficha técnica (día)

Cada día sigue la estructura entregada por contenido:

1. Programa, chakra y día  
2. Etapa (p. ej. Reconocer, días 1–7)  
3. Tema central  
4. Objetivo del día  
5. Idea central  
6. Enseñanza central  
7. Enseñanzas filosóficas  
8. **Prácticas por nivel** (solo la del nivel seleccionado en app)  
9. Afirmación YO SOY (común)  
10. Diario de conciencia (5 preguntas, comunes)  
11. Reto de integración (común)  
12. Cierre  
13. Referencias  
14. Instrucciones para integración  

**Audios:** meditaciones por nivel (2 / 5 / 15 min) — **pendientes de entrega**; en seed/API sin `mediaRefs` definitivos hasta recibir archivos.

## Mapeo a modelo API (BATCH-14 / DOC-05)

| Sección ficha | `EditorialBlockKind` | Modalidad |
|---------------|---------------------|-----------|
| §2–§7 comunes | `teaching` | Solo `principiante` (bloques compartidos) |
| §8 práctica | `practice` | Por nivel (`principiante`…`experto`) |
| §8 meditación guiada | `meditation` | Medio, avanzado, experto (sin audio definitivo) |
| §9 afirmación | `affirmation` | Compartida en `principiante` |
| §10 diario | `other` (título «Diario de conciencia») | Compartida |
| §11 reto | `challenge` | Compartida |
| §12–§13 cierre / referencias | `other` | Compartidas |

La app (`ActivityDayBody`) detecta este layout: si la modalidad `medio` no lleva enseñanza propia, muestra bloques comunes desde `principiante` + práctica/meditación del nivel elegido. Muladhara (DOC-03.1) conserva el layout anterior (contenido por modalidad).

Persistencia en dispositivo (sin cuenta): nivel (`depthLevel:{slug}`), respuestas diario, reto completado y día completado (`dayEngagement:{slug}:{ordinal}`).

## Inventario §4 — Día 1 (Reconocer)

- **Título:** Reconocer nuestro mundo emocional: aprender a escuchar lo que sentimos  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-1.ts`  
- **API:** `GET /content/programs/svadhisthana/days/1`  
- **Actividad móvil:** `/activity/svadhisthana/1`  

### Día 2 (Reconocer)

- **Título:** Aceptar lo que sentimos: dejar de luchar contra nuestras emociones  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-2.ts`  
- **Actividad móvil:** `/activity/svadhisthana/2`  

### Día 3 (Reconocer)

- **Título:** Comprender nuestras emociones: observar qué despierta lo que sentimos  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-3.ts`  
- **Actividad móvil:** `/activity/svadhisthana/3`  

### Día 4 (Reconocer)

- **Título:** Expresar nuestras emociones: aprender a comunicar lo que sentimos  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-4.ts`  
- **Actividad móvil:** `/activity/svadhisthana/4`  

### Día 5 (Reconocer)

- **Título:** Regular nuestras emociones: aprender a responder con equilibrio  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-5.ts`  
- **Actividad móvil:** `/activity/svadhisthana/5`  

### Día 6 (Reconocer)

- **Título:** Reconocer nuestra vulnerabilidad: aprender a cuidarnos sin cerrarnos  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-6.ts`  
- **Actividad móvil:** `/activity/svadhisthana/6`  

### Día 7 (Reconocer) — cierre de etapa

- **Título:** Integrar nuestro mundo emocional: reconocer y comprender nuestra experiencia interior  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-7.ts`  
- **Actividad móvil:** `/activity/svadhisthana/7`  

Pendientes de recibir fichas del cliente (días 8–21 y siguientes etapas). Al recibirlas: añadir `svadhisthana-day-N.ts` y extender el array en `seed.ts`.

---

**Fin de DOC-03.2 (borrador integración día 1)**