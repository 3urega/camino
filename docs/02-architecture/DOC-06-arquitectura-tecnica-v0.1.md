# DOC-06 — Arquitectura técnica

| Campo | Valor |
|---|---|
| **Proyecto** | Camino de Conciencia |
| **Identificador** | DOC-06 |
| **Tipo** | Documento estructural — arquitectura técnica |
| **Versión** | 0.2 |
| **Estado** | Revisado — incorpora cierre SPEC-02 (decisiones ARCH parciales) |
| **Fecha** | 12 de diciembre de 2026 |
| **Dependencias** | DOC-01 a DOC-05 |
| **Documento relacionado** | DOC-07 — Experiencia e interacción |

---

## 1. Propósito

Este documento establece una primera propuesta de arquitectura técnica para Camino de Conciencia.

Su objetivo es describir:

- Los grandes bloques técnicos que componen la solución.
- Las responsabilidades y límites de cada bloque.
- Las relaciones y flujos de comunicación entre ellos.
- La separación entre contenido editorial, información personal y recursos multimedia.
- Los requisitos transversales de seguridad, privacidad, rendimiento, mantenimiento y coste.
- Las decisiones técnicas que deben resolverse antes de implementar el MVP.

El documento debe servir como referencia para diseñar e implementar el sistema de forma incremental, evitando acoplamientos innecesarios y decisiones prematuras.

**DOC-06 no es todavía una especificación de implementación.** No fija versiones de librerías, contratos API definitivos, esquemas físicos de base de datos, infraestructura de producción ni configuración de despliegue. Esos detalles se concretarán cuando la arquitectura y el alcance del MVP estén validados.

## 2. Relación con el resto de la documentación

| Documento | Responsabilidad |
|---|---|
| DOC-01 — Visión y alcance | Define el producto, sus objetivos, principios y límites. |
| DOC-02 — Modelo pedagógico y editorial | Define la estructura pedagógica, los niveles y los criterios editoriales. |
| DOC-03 — Catálogo y definición de programas | Describe los siete programas y su organización general. |
| DOC-03.1 a DOC-03.7 | Definen el contenido y las particularidades de cada programa. |
| DOC-04 — Modelo funcional | Describe las capacidades y el comportamiento de la aplicación. |
| DOC-05 — Modelo de información | Identifica los conceptos de información y sus relaciones. |
| **DOC-06 — Arquitectura técnica** | **Define la organización técnica, responsabilidades, límites e interacciones de los componentes.** |
| DOC-07 — Experiencia e interacción | Define la experiencia que la solución debe materializar. |
| `docs/design/` | Contiene los artefactos visuales: propuestas, wireframes, dirección visual, sistema de diseño y especificaciones de componentes. |
| `visual-lab/` | Espacio experimental independiente para investigar técnicas de renderizado y efectos visuales. |

La arquitectura debe permitir cumplir DOC-04 y DOC-07, respetar el modelo de información de DOC-05 y presentar el contenido definido en DOC-02 y DOC-03.x.

Cuando exista una discrepancia entre una decisión técnica y una regla de producto, prevalecerá la definición de producto. La arquitectura deberá adaptarse a ella o registrar explícitamente la necesidad de revisar la decisión.

## 3. Criterios de lectura

Se utilizan los siguientes estados:

- **Confirmado:** respaldado por una decisión de producto o una restricción expresa.
- **Propuesta arquitectónica:** solución recomendada en esta versión, todavía pendiente de validación.
- **Candidata tecnológica:** tecnología considerada como opción, sin aprobación definitiva.
- **Pendiente:** decisión que requiere información, contraste o validación.
- **Fuera de alcance:** aspecto que no se pretende resolver en esta versión.

La inclusión de una tecnología o componente en este documento no implica que deba incorporarse al MVP.

## 4. Principios arquitectónicos

### 4.1. Priorizar el producto y no la tecnología

La arquitectura debe responder a las necesidades reales de Camino de Conciencia. No se introducirán servicios, frameworks o patrones únicamente por sofisticación técnica o por anticipar necesidades hipotéticas.

### 4.2. Coste inicial cero o casi cero

Antes de validar el MVP, el coste de infraestructura y servicios debe mantenerse en cero o ser muy reducido y previsible.

Consecuencias:

- Priorizar software open source.
- Aprovechar tiers gratuitos cuando sus límites sean compatibles con el MVP.
- Evitar servicios con costes variables difíciles de anticipar.
- Evitar dependencias tempranas de servicios de pago para funciones que puedan resolverse de forma más sencilla.
- Diseñar con portabilidad razonable para no quedar atrapados en un proveedor.
- Identificar desde el principio qué capacidades podrían generar costes: almacenamiento, transferencia multimedia, bases de datos gestionadas, autenticación, notificaciones y observabilidad.

Esta restricción no significa que la arquitectura deba ser local o completamente offline. Esas son decisiones distintas que permanecen pendientes.

### 4.3. Simplicidad operativa

La solución inicial debe poder desarrollarse, probarse y mantenerse con una infraestructura pequeña. Se evitará introducir microservicios, colas, brokers, orquestadores o sistemas distribuidos mientras no exista una necesidad demostrada.

**Propuesta:** comenzar con un backend modular —si se confirma que el MVP necesita backend— antes que con una arquitectura de microservicios.

### 4.4. Separación de responsabilidades

La interfaz móvil, las reglas de aplicación, el contenido editorial, la persistencia y la distribución de recursos deben mantener límites explícitos.

La separación lógica no obliga a desplegar cada responsabilidad como un servicio independiente.

### 4.5. Evolución incremental

La arquitectura debe permitir construir una primera versión útil y ampliar capacidades sin reescribir el núcleo:

1. Experiencia móvil y navegación.
2. Consulta de programas y contenidos.
3. Selección de nivel y representación del progreso.
4. Diario y prácticas.
5. Recursos audiovisuales y experiencias visuales.
6. Sincronización, administración editorial y capacidades adicionales, si se validan.

El orden es una propuesta de construcción, no una aprobación del alcance definitivo del MVP.

### 4.6. Privacidad y protección de información personal

Las reflexiones del diario y otros datos personales deben tratarse como información privada.

La arquitectura deberá:

- Evitar exponer reflexiones personales en registros técnicos, analítica o telemetría.
- Limitar el acceso a los datos personales a los componentes que realmente lo necesiten.
- Proteger las comunicaciones y el almacenamiento.
- Definir mecanismos de exportación y eliminación cuando se cierre el alcance funcional.
- No utilizar el contenido del diario para finalidades secundarias sin una decisión explícita y transparente.

No se presupone que los datos deban enviarse a proveedores de IA ni a servicios externos de análisis.

### 4.7. La tecnología visual no debe condicionar el producto

La experiencia visual es importante, pero debe mantenerse desacoplada de las reglas pedagógicas y del modelo funcional.

Los efectos, escenas y animaciones deben poder evolucionar sin modificar la lógica de programas, días, niveles o progreso.

## 5. Vista general de la solución

### 5.1. Bloques lógicos

La solución se organiza inicialmente en los siguientes bloques:

1. **Aplicación móvil Android:** interfaz, navegación, presentación de contenidos, reproducción multimedia e interacción.
2. **Capa de aplicación:** casos de uso y coordinación de operaciones del producto.
3. **Dominio:** reglas propias del recorrido, programas, niveles y progreso.
4. **Acceso a datos:** lectura y escritura de información editorial y personal.
5. **Backend/API (si se confirma):** acceso remoto controlado a datos y capacidades compartidas.
6. **Persistencia:** almacenamiento de contenido, progreso, preferencias y reflexiones.
7. **Almacenamiento y distribución multimedia:** imágenes, audio y vídeo.
8. **Gestión editorial:** proceso o herramienta para preparar, validar y publicar contenidos.
9. **Servicios de plataforma:** autenticación, copias de seguridad, monitorización y notificaciones, únicamente cuando se confirmen.

### 5.2. Diagrama conceptual

```mermaid
flowchart TB
    U[Persona usuaria]
    subgraph APP[Aplicación Android]
        UI[Presentación y navegación]
        UC[Casos de uso]
        DOM[Modelo de dominio]
        REPO[Puertos de acceso a datos]
        MEDIA[Reproductor y presentación multimedia]
        VIS[Presentación visual y motion]
        UI --> UC
        UC --> DOM
        UC --> REPO
        UI --> MEDIA
        UI --> VIS
    end

    subgraph PLATFORM[Servicios de plataforma — si se confirman]
        API[Backend / API]
        DB[(Persistencia)]
        ASSET[Almacenamiento multimedia]
        CMS[Gestión editorial]
        API --> DB
        API --> ASSET
        CMS --> DB
        CMS --> ASSET
    end

    U --> UI
    REPO -. adaptador remoto o local .-> API
    MEDIA -. recursos publicados .-> ASSET
```

El diagrama representa límites lógicos. No determina todavía si el MVP tendrá backend, si habrá persistencia local, ni dónde se alojarán los recursos.

## 6. Aplicación móvil

### 6.1. Responsabilidad

La aplicación Android es el punto principal de interacción con la persona usuaria.

Debe responsabilizarse de:

- Navegación entre Inicio, Mi camino, Diario y Biblioteca.
- Presentación de los siete programas y sus 21 días.
- Selección y cambio voluntario del nivel de cada programa.
- Presentación del contenido correspondiente al nivel seleccionado.
- Registro y consulta del progreso.
- Escritura y consulta de reflexiones.
- Reproducción y control de audio y vídeo.
- Presentación de escenas, imágenes y animaciones.
- Gestión de estados de carga, error, conectividad y recuperación de sesión.

La aplicación no debe implementar reglas de negocio de forma dispersa dentro de componentes visuales.

### 6.2. Organización interna propuesta

Se propone separar la aplicación en capas o módulos con responsabilidades explícitas:

- **Presentation:** pantallas, componentes, navegación, temas y estados visuales.
- **Application:** casos de uso, coordinación de acciones y políticas de interacción.
- **Domain:** conceptos y reglas estables del producto que deban aplicarse en el cliente.
- **Data:** repositorios, adaptadores, serialización y acceso a fuentes locales o remotas.
- **Platform:** integración con capacidades del sistema operativo, archivos, reproducción, notificaciones y permisos.

Esta separación es lógica. No obliga a crear paquetes o proyectos independientes para cada capa.

### 6.3. Tecnología candidata

**React Native** es la candidata principal para la aplicación Android, por su adecuación al desarrollo de aplicaciones móviles con TypeScript y por la experiencia técnica disponible en el proyecto.

No se considera aprobada todavía la combinación exacta de React Native, Expo o configuración bare, ni las versiones y librerías complementarias.

La decisión deberá comprobar:

- Compatibilidad con los requisitos de Android.
- Integración con reproducción de audio y vídeo.
- Rendimiento de escenas y animaciones.
- Integración con almacenamiento local y funcionamiento sin conexión, si se requiere.
- Mantenimiento y compatibilidad del ecosistema.
- Coste y restricciones de herramientas de compilación o distribución.

No se plantea una aplicación web empaquetada como sustituto de la experiencia móvil nativa.

## 7. Dominio y lógica de aplicación

### 7.1. Responsabilidad

La lógica de aplicación coordina las operaciones que permiten cumplir los casos de uso descritos en DOC-04.

Ejemplos:

- Consultar el catálogo de programas.
- Consultar los días de un programa.
- Obtener el contenido correspondiente al nivel elegido.
- Seleccionar o cambiar el nivel de un programa.
- Registrar una acción de progreso.
- Consultar el progreso.
- Crear, editar o eliminar una reflexión, según las capacidades que se validen.
- Recuperar una actividad interrumpida.
- Obtener los recursos multimedia asociados a un contenido.

### 7.2. Reglas que deben preservarse

La arquitectura debe respetar estas reglas de producto:

- Existen siete programas, organizados pedagógicamente en un orden definido.
- Cada programa contiene 21 días.
- La persona usuaria puede acceder a los programas y días sin desbloqueos impuestos.
- La persona decide su ritmo y es responsable de su avance.
- El nivel se selecciona para cada programa y se mantiene durante ese programa, salvo cambio voluntario.
- Cambiar de nivel no debe borrar el progreso registrado.
- El progreso describe acciones dentro de la aplicación; no mide ni certifica una transformación personal.
- Las acciones de audio, diario, reto y finalización del día son estados independientes cuando así lo establece el modelo funcional.

Estas reglas no deben depender de la navegación visual ni de un proveedor tecnológico concreto.

### 7.3. Modularidad propuesta

Como punto de partida, se identifican estos módulos lógicos:

| Módulo | Responsabilidad |
|---|---|
| Programas y recorrido | Catálogo, orden y consulta de programas y días. |
| Contenido pedagógico | Estructura de lecciones, bloques y variantes por nivel. |
| Niveles | Selección y persistencia del nivel por programa. |
| Progreso | Registro y consulta de acciones y estados del recorrido. |
| Diario | Gestión de reflexiones personales. |
| Multimedia | Metadatos y acceso a recursos audiovisuales. |
| Preferencias | Configuración personal y accesibilidad, según alcance. |

Son agrupaciones conceptuales. No implican necesariamente módulos NestJS, bounded contexts DDD ni servicios desplegables independientes.

## 8. Backend y API

### 8.1. Necesidad y dirección MVP

El producto puede necesitar un backend para compartir datos entre dispositivos, publicar contenido, gestionar cuentas, sincronizar progreso o distribuir recursos.

Tras el cierre **SPEC-02** (RISK-02-01 **GO**; **ARCH-001**), el entregable MVP interno del [`GLOBAL-PLAN.md`](../planning/GLOBAL-PLAN.md) asume **contenido vía API** (NestJS + Prisma + PostgreSQL en el monorepo). El spike validó viabilidad REST/OpenAPI, **no** el modelo de dominio ni los endpoints de producto.

Siguen abiertas a nivel producto: cuenta y sincronización multi-dispositivo (fuera del hito STAGE-05), administración editorial remota (STAGE-04) y el detalle del modelo offline (ARCH-003, ARCH-007 en STAGE-03).

### 8.2. Propuesta si se confirma backend

Se propone comenzar con un **backend modular único**, organizado por capacidades del dominio y expuesto mediante una API versionable.

Responsabilidades posibles:

- Servir el catálogo y el contenido publicado.
- Gestionar identidad y acceso, si se requiere cuenta.
- Persistir y recuperar progreso y preferencias.
- Gestionar reflexiones personales con controles de privacidad.
- Proporcionar metadatos y direcciones de recursos multimedia.
- Ofrecer operaciones a una futura herramienta de administración editorial.

El backend no debe duplicar sin necesidad la lógica de presentación de la aplicación.

### 8.3. Tecnología candidata

**NestJS** es una candidata para implementar el backend, por su estructura modular y su integración con TypeScript.

No se aprueba todavía NestJS ni una arquitectura concreta de módulos. La decisión depende de confirmar que el MVP necesita backend y de comparar el coste operativo total con alternativas más sencillas.

### 8.4. Contratos

Si existe API:

- Los contratos deben ser explícitos y versionables.
- La aplicación no debe depender de detalles internos de persistencia.
- Las respuestas deben distinguir errores de validación, autorización, conectividad y disponibilidad.
- Debe evitarse devolver datos personales que el caso de uso no necesita.
- Los contratos se derivarán de los casos de uso y del modelo de información, no directamente de las tablas.

La definición de endpoints, DTO y esquemas pertenece a una especificación posterior.

## 9. Persistencia y almacenamiento

### 9.1. Separación conceptual

La arquitectura debe distinguir al menos:

1. **Contenido editorial:** programas, días, bloques, niveles, textos y metadatos.
2. **Información personal:** progreso, preferencias y reflexiones.
3. **Recursos multimedia:** imágenes, audios, vídeos y otros archivos.

Esta separación deriva de DOC-05 y debe conservarse tanto si los datos se alojan en un único proveedor como si se distribuyen entre varios sistemas.

### 9.2. Persistencia local

La persistencia local puede ser necesaria para:

- Mantener preferencias y estado de interfaz.
- Recuperar actividades interrumpidas.
- Guardar progreso o reflexiones sin conexión, si se decide.
- Evitar descargas repetidas de contenido y recursos.

No se ha decidido todavía qué información se almacenará localmente, cuánto tiempo se conservará ni cómo se protegerá.

### 9.3. Persistencia remota

Si se confirma backend, será necesario decidir qué información se sincroniza y cuál permanece exclusivamente en el dispositivo.

La sincronización debe contemplar conflictos, reintentos, borrados y cambios de contenido. No debe suponerse que una estrategia de sincronización automática es trivial ni introducirse sin definir sus reglas.

### 9.4. Tecnología candidata

**PostgreSQL** es la candidata principal para persistencia relacional remota, si el producto necesita backend.

**Prisma** es una candidata para el acceso a datos desde un backend TypeScript.

Ambas son preferencias tecnológicas previas del proyecto, no decisiones aprobadas. La selección final debe considerar coste, operación, copias de seguridad, portabilidad, necesidades reales de consulta y compatibilidad con el modelo de información.

No se prescribe una base de datos remota si el MVP puede validarse sin ella.

## 10. Contenido editorial y publicación

### 10.1. Separación entre autoría y consumo

El contenido pedagógico debe poder prepararse y revisarse sin depender de la implementación de la aplicación.

La aplicación consumirá contenido estructurado y publicado. No debe contener los textos completos de cada día incrustados directamente en componentes visuales.

### 10.2. Propuesta inicial

Se propone mantener una fuente editorial estructurada y versionada, desde la que se pueda generar o publicar el contenido que consume la aplicación.

La primera versión podría utilizar archivos estructurados y un proceso de publicación controlado, sin exigir un CMS completo desde el inicio.

### 10.3. Versionado

Debe poder identificarse qué versión de contenido se ha publicado y qué versión consume la aplicación.

Será necesario definir cómo afectan las actualizaciones editoriales a:

- Días ya iniciados.
- Reflexiones asociadas a contenidos anteriores.
- Progreso ya registrado.
- Recursos multimedia reemplazados o retirados.

No se fija todavía una estrategia de migración o compatibilidad.

### 10.4. Administración editorial

La necesidad de una interfaz de administración está pendiente. No se debe incorporar un CMS por defecto sin conocer quién editará, con qué frecuencia, qué validaciones necesita y qué coste operativo implica.

## 11. Multimedia y experiencia visual

### 11.1. Recursos multimedia

La aplicación contempla imágenes, audio y vídeo. La arquitectura debe permitir que el contenido editorial haga referencia a recursos sin acoplarse a una ubicación física concreta.

Responsabilidades a resolver:

- Catálogo y metadatos de recursos.
- Almacenamiento de originales y variantes optimizadas.
- Distribución y caché.
- Reproducción y control de audio/vídeo.
- Subtítulos o transcripciones cuando correspondan.
- Descarga y disponibilidad offline, si se decide.
- Gestión de formatos, tamaños y calidad según dispositivo y conexión.

El alojamiento y la distribución multimedia pueden convertirse en una fuente relevante de costes; deben formar parte de la evaluación económica del MVP.

### 11.2. Sistema visual

El sistema visual debe mantener una identidad común y permitir universos particulares para los siete programas.

La arquitectura de presentación debe separar:

- Tokens y reglas visuales compartidas.
- Temas o parámetros visuales específicos de cada programa.
- Componentes de interfaz.
- Escenas e imágenes.
- Efectos y animaciones.

Los detalles visuales aprobados por el cliente se conservarán en `docs/design/`. DOC-07 define el contrato de experiencia; los artefactos de diseño detallan su materialización.

### 11.3. Renderizado y animación

Se han explorado tecnologías como Skia, Reanimated, Rive y Lottie, además de técnicas de shaders y renderizado experimental.

En esta versión:

- **SPEC-02 (STAGE-02, COMPLETED):** **Reanimated** y **Skia** validados en **spikes** en `apps/mobile` (RISK-02-02, RISK-02-03 **GO** — [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md)). Eso **no** implica que todas las pantallas DOC-07 estén implementadas.
- Los experimentos de shaders y renderizado siguen en `visual-lab/` como laboratorio; **no sustituyen** la validación en la app.
- Candidatas adicionales (Rive, Lottie) siguen disponibles si un caso de uso lo exige.
- Debe existir una alternativa visual razonable para dispositivos con menor capacidad o con movimiento reducido (plan B documentado en SPEC-02 si Skia fallara en producto concreto).

La arquitectura debe permitir que la aplicación funcione aunque un efecto avanzado no esté disponible.

## 12. Seguridad, privacidad y protección de datos

La solución deberá contemplar:

- Comunicación cifrada cuando exista comunicación remota.
- Gestión segura de credenciales y sesiones, si se incorpora identidad.
- Separación de datos por usuario cuando exista almacenamiento compartido.
- Autorización en el servidor; no confiar exclusivamente en controles de interfaz.
- Protección de reflexiones y datos personales.
- Exclusión de contenido sensible de logs y herramientas de analítica.
- Política de conservación, exportación y eliminación.
- Gestión de secretos fuera del código fuente.
- Copias de seguridad y procedimientos de recuperación para los datos remotos.

La solución concreta depende de si se confirma cuenta, backend y sincronización. No se define todavía proveedor de identidad ni mecanismo de cifrado local.

## 13. Rendimiento, accesibilidad y resiliencia

La arquitectura debe facilitar:

- Inicio rápido y navegación fluida.
- Carga progresiva de escenas y recursos.
- Imágenes optimizadas y tamaños adaptados a pantalla.
- Evitar bloquear la interfaz durante operaciones de red o multimedia.
- Recuperación ante interrupciones de reproducción o pérdida de conectividad.
- Persistencia segura de cambios locales, si se habilita.
- Compatibilidad con preferencias de reducción de movimiento.
- Contraste y legibilidad sobre fondos visuales complejos.
- Uso adecuado de memoria, batería y almacenamiento.

La riqueza visual no debe impedir el acceso al contenido ni convertir los efectos en requisitos para completar una actividad.

## 14. Entornos, despliegue y operación

### 14.1. Entornos

Se prevén, como mínimo, entornos diferenciados de desarrollo y producción. Un entorno de pruebas adicional podrá incorporarse cuando la complejidad del backend o de la publicación de contenidos lo justifique.

### 14.2. Despliegue

El despliegue de la aplicación Android y el despliegue de los servicios remotos son procesos distintos.

La distribución de builds, firma, publicación en Google Play y gestión de versiones deberá definirse según el plan de validación del MVP.

Si existe backend, se deberá seleccionar un alojamiento compatible con la restricción de coste y con mecanismos razonables de backup, logs y actualización.

No se elige todavía proveedor cloud, hosting ni plataforma de CI/CD.

### 14.3. Observabilidad

La aplicación y los servicios deberán permitir diagnosticar errores técnicos sin recopilar innecesariamente contenido personal.

Se priorizarán:

- Errores de ejecución.
- Fallos de red y sincronización.
- Fallos de carga o reproducción multimedia.
- Rendimiento y consumo de recursos.
- Estado de los procesos de publicación.

La analítica de comportamiento de usuario y sus finalidades requieren una decisión explícita y transparente.

## 15. Estrategia de pruebas

La arquitectura debe facilitar pruebas en distintos niveles:

- **Unitarias:** reglas de dominio y casos de uso.
- **Integración:** repositorios, persistencia, API y publicación de contenido.
- **Contrato:** compatibilidad entre aplicación y backend, si existe.
- **UI:** navegación, estados y accesibilidad.
- **Dispositivo real:** rendimiento visual, audio, vídeo, memoria y batería.
- **Regresión editorial:** comprobar que el contenido se presenta correctamente para los cuatro niveles y los 21 días.

Los experimentos del `visual-lab` no sustituyen las pruebas de integración dentro de la aplicación real.

## 16. Propuesta de arquitectura para el MVP

La arquitectura mínima debe elegirse después de cerrar qué capacidades entran en la primera versión.

Como hipótesis de trabajo, se proponen dos escenarios:

### Escenario A — MVP local, sin backend obligatorio

- Aplicación Android.
- Contenido editorial empaquetado o distribuido como recurso estático.
- Persistencia local para los datos personales y el progreso que se decida conservar.
- Recursos multimedia optimizados y servidos desde una ubicación de coste controlado, o incluidos localmente cuando sea razonable.
- Sin cuenta ni sincronización entre dispositivos, salvo que se confirme su necesidad.

**Ventajas:** menor coste operativo, menos infraestructura y menor complejidad inicial.

**Limitaciones:** sincronización, recuperación entre dispositivos, publicación dinámica y administración remota más limitadas.

Este escenario no implica que el producto deba permanecer offline-first a largo plazo.

### Escenario B — MVP con backend modular

- Aplicación Android.
- Backend modular y API.
- Persistencia relacional remota.
- Almacenamiento y distribución de recursos multimedia.
- Identidad y sincronización solo si forman parte del alcance validado.
- Proceso de publicación editorial.

**Ventajas:** contenido y datos compartidos, posibilidad de sincronización y evolución hacia herramientas editoriales.

**Limitaciones:** mayor coste operativo, más componentes que mantener y necesidad de definir seguridad, backups y observabilidad desde el inicio.

**Estado:** tras SPEC-02 y GLOBAL-PLAN §1, el **Escenario B** (API para contenido + datos de uso locales en dispositivo) es la **hipótesis de trabajo confirmada en dirección** (ARCH-001, RISK-02-01 GO). El Escenario A sigue siendo referencia de coste mínimo. Detalle de implementación en STAGE-03+.

## 17. Decisiones tecnológicas: estado actual

| Área | Candidata o enfoque | Estado (post SPEC-02) |
|---|---|---|
| Aplicación Android | React Native + TypeScript | **Confirmada** — monorepo SPEC-01 + RISK-02-08 GO |
| Framework móvil | **Expo ~58** | **Confirmada** — línea base spikes móvil |
| Backend | NestJS | **Viable (spike)** — RISK-02-06 GO; dominio STAGE-03+ |
| Base de datos remota | PostgreSQL | **En uso** dev/API; modelo dominio pendiente |
| Acceso a datos | Prisma | **Viable (spike)** — health + spike |
| Persistencia local | Por seleccionar (SQLite u otras) | **Propuesta** — RISK-02-05 GO; diseño STAGE-03 |
| Audio/vídeo | **expo-audio** / Expo video | **Propuesta** — RISK-02-04 GO |
| Animación | **Reanimated** | **Confirmada (spike)** — RISK-02-02 GO |
| Renderizado avanzado | **Skia** en `apps/mobile` | **Confirmada (spike)** — RISK-02-03 GO |
| Multimedia | Almacenamiento y CDN de coste controlado | **Pendiente** — distribución sin proveedor |
| Autenticación | Fuera MVP interno | **Confirmada** — sin cuenta STAGE-05 (ARCH-002) |
| CMS / administración | Admin mínimo planificado | **Pendiente** — STAGE-04 |
| Hosting backend | Proveedor de coste cero o muy bajo | **Propuesta** — RISK-02-07 GO sin proveedor cerrado |
| CI/CD | Por definir | **Pendiente** |

## 18. Decisiones arquitectónicas (ARCH) — estado tras SPEC-02 y SPEC-03

Fuentes: [`CLOSURE-REPORT.md`](../evidence/SPEC-02/CLOSURE-REPORT.md) (spikes); [`SPEC-03/CLOSURE-REPORT.md`](../evidence/SPEC-03/CLOSURE-REPORT.md) (fundamentos producto).

| ID | Decisión | Estado DOC-06 | Notas |
|---|---|---|---|
| ARCH-001 | Backend remoto en MVP | **Confirmada (dirección)** | Contenido vía API (GLOBAL-PLAN); RISK-02-01 GO |
| ARCH-002 | Cuenta en primera versión | **Confirmada** | Sin cuenta en MVP interno |
| ARCH-003 | Datos offline | **Propuesta** | Caché texto + streaming AV; RISK-02-05 GO |
| ARCH-004 | Sync entre dispositivos | Fuera MVP | STAGE-07 |
| ARCH-005 | Publicación contenido | Pendiente producto | STAGE-04 |
| ARCH-006 | Multimedia MVP | **Propuesta** | RISK-02-04 GO |
| ARCH-007 | Persistencia local progreso/diario | **Implementada (fundamentos)** | DF-03-02: Async Storage + fachada JSON; demo Fundamentos STAGE-03 — [`issue-01-df-03-02`](../evidence/SPEC-03/batch-15/issue-01-df-03-02-persistence.md) |
| ARCH-008 | Config RN / Expo | **Confirmada** | Expo 58, pnpm monorepo |
| ARCH-009 | Audio / vídeo | **Propuesta** | Stack Expo candidato viable |
| ARCH-010 | Renderizado avanzado (Skia) | **Confirmada (spike)** | Spikes Home/actividad; no DOC-07 completo |
| ARCH-011 | Hosting económico | **Propuesta** | Viable; proveedor sin cerrar |
| ARCH-012 | Observabilidad | Pendiente | STAGE-03+ |

Decisiones **pendientes** aquí son de **implementación y proveedor**, no de viabilidad spike ya cerrada en SPEC-02.

## 19. Criterios de validación de DOC-06

La arquitectura podrá considerarse suficientemente definida para iniciar la implementación del MVP cuando:

- Los bloques y responsabilidades estén delimitados.
- La decisión sobre backend/local esté tomada.
- Se conozcan los requisitos mínimos de cuenta, persistencia y sincronización.
- La estrategia de contenido y publicación sea viable.
- La distribución multimedia tenga una estimación de coste y rendimiento.
- La tecnología móvil haya superado una prueba técnica en Android real.
- Las decisiones de privacidad y protección del diario estén reflejadas.
- Las dependencias visuales avanzadas estén justificadas por pruebas.
- La arquitectura permita implementar las capacidades de DOC-04 y la experiencia de DOC-07.
- No existan decisiones pendientes que bloqueen el primer incremento.

## 20. Fuera del alcance de esta versión

No se definen todavía:

- Esquemas SQL, tablas, índices o migraciones.
- Modelos ORM o implementación detallada de repositorios.
- Endpoints y contratos API definitivos.
- Diagrama físico de infraestructura.
- Proveedor cloud o configuración de producción.
- Proveedor de identidad.
- Sistema de administración editorial definitivo.
- Pipeline completo de CI/CD.
- Elección final de librerías de renderizado y multimedia.
- Estrategia completa de sincronización offline.

Estos elementos se desarrollarán cuando las decisiones de producto y el alcance del MVP permitan justificarlos.

## 21. Historial de versiones

| Versión | Fecha | Cambios |
|---|---|---|
| 0.1 | 2026-12-11 | Primera propuesta de arquitectura. Define principios, bloques lógicos, responsabilidades, escenarios de MVP, candidatas tecnológicas y decisiones pendientes. |
| 0.2 | 2026-12-12 | Cierre SPEC-02: §8.1 dirección API MVP, §11.3 renderizado, §16 escenario B, §17 stack, §18 ARCH; referencia CLOSURE-REPORT. |

---

**Fin de DOC-06 — Arquitectura técnica v0.2**
