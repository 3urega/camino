# DOC-03.2 — Programa 2 · Svadhisthana (chakra sacro)

| Campo | Valor |
|---|---|
| **Programa** | 2 — Svadhisthana |
| **Chakra** | Segundo chakra (elemento agua) |
| **Jornadas** | 21 |
| **Modalidades** | Principiante (5 min), Medio (10 min), Avanzado (20 min), Experto (25–30 min) |
| **Estado editorial en repo** | Días **1–14** en seed API (Reconocer 1–7; Comprender y transformar 8–14); días **15–21** (Integrar) pendientes de seed |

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

## Inventario §4 — Etapa Comprender y transformar (días 8–14)

Fuentes: fichas cliente (chat producto 2026-12-21); evidencia [issue-01-svadhisthana-wave-a-8-14.md](../evidence/SPEC-05/batch-24/issue-01-svadhisthana-wave-a-8-14.md).

### Día 8

- **Título:** Descubrir nuestros patrones emocionales: reconocer lo que se repite en nosotros  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-8.ts`  
- **Actividad móvil:** `/activity/svadhisthana/8`  

### Día 9

- **Título:** Comprender nuestros deseos: descubrir qué nos mueve  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-9.ts`  
- **Actividad móvil:** `/activity/svadhisthana/9`  

### Día 10

- **Título:** Aprender a disfrutar: vivir el placer con conciencia  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-10.ts`  
- **Actividad móvil:** `/activity/svadhisthana/10`  

### Día 11

- **Título:** Despertar nuestra creatividad: explorar y crear sin miedo  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-11.ts`  
- **Actividad móvil:** `/activity/svadhisthana/11`  

### Día 12

- **Título:** Aprender a fluir con los cambios: desarrollar flexibilidad interior  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-12.ts`  
- **Actividad móvil:** `/activity/svadhisthana/12`  

### Día 13

- **Título:** Relacionarnos sin perdernos: cultivar vínculos con cuidado y límites  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-13.ts`  
- **Actividad móvil:** `/activity/svadhisthana/13`  

### Día 14 (cierre de etapa)

- **Título:** Integrar nuestro mundo emocional: vivir con mayor equilibrio y conciencia  
- **Seed:** `apps/api/prisma/seed/svadhisthana-day-14.ts`  
- **Actividad móvil:** `/activity/svadhisthana/14`  

## Inventario §4 — Etapa Integrar (días 15–21)

Fichas recibidas (2026-12-21); **seed pendiente** BATCH-24-ISSUE-02.

---

**DOC-03.2** — inventario actualizado con oleada A (días 8–14) en seed.