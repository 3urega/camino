# Stack tecnológico --- Camino de Conciencia

-   **Tipo de documento:** decisión arquitectónica inicial
-   **Estado:** Propuesto para aprobación
-   **Versión:** 1.0
-   **Fecha:** 10 de diciembre de 2026
-   **Ámbito:** MVP Android y plataforma de contenidos
-   **Restricción económica:** presupuesto objetivo de 0 €/mes durante
    desarrollo y validación; aceptar costes puntuales inevitables y
    evitar compromisos recurrentes antes de publicar.

------------------------------------------------------------------------

## 1. Objetivo

Definir un stack tecnológico coherente para construir el MVP de **Camino
de Conciencia**, priorizando:

1.  Una aplicación Android con experiencia visual y audiovisual cuidada.
2.  Una arquitectura mantenible, modular y ampliable.
3.  Separación entre contenido pedagógico, reglas de progresión y
    presentación.
4.  Gestión y evolución del contenido sin tener que publicar una nueva
    versión de la app por cada cambio editorial.
5.  Desarrollo local reproducible y despliegues de validación con
    servicios gratuitos o de coste casi nulo.
6.  Evitar dependencias innecesarias de proveedores y servicios de pago.

Este documento fija una dirección tecnológica. No pretende cerrar
todavía todos los detalles de diseño de dominio, infraestructura de
producción, seguridad o implementación.

## 2. Contexto funcional que condiciona la tecnología

La solución debe poder soportar, según la definición funcional actual:

-   Una aplicación Android como primera plataforma.
-   Un recorrido estructurado en programas, jornadas, etapas y
    modalidades.
-   La definición actual contempla 7 programas de 21 días (147 jornadas)
    y 4 modalidades de profundidad (principiante, media, avanzada y
    experta), lo que puede dar lugar a 588 variantes de contenido si
    cada jornada dispone de las cuatro modalidades.
-   Progresión mediante niveles/chakras, pruebas, prácticas y
    desbloqueos.
-   Combinación de un camino guiado con cierto grado de elección de
    itinerario por parte del usuario.
-   Enseñanzas, ejercicios, meditaciones, reflexiones, escritura y
    registro de experiencias.
-   Recursos gráficos, animaciones, audio y vídeo.
-   Seguimiento del progreso y diario personal.
-   Evolución editorial frecuente y posible ampliación futura del
    producto.

Las cifras anteriores describen el contenido previsto, no implican que
todo deba estar disponible en el primer lanzamiento. El MVP debe
seleccionar un recorrido vertical pequeño pero completo.

**Punto de consistencia funcional pendiente:** en la exploración inicial también apareció una estructura de 7 niveles/chakras con 25 pruebas por nivel (175 pruebas). No debe asumirse que esa estructura equivale a los 7 programas de 21 días. Antes de cerrar el modelo de dominio hay que decidir si son dos niveles de organización distintos (por ejemplo, programas/días y niveles/pruebas), si una propuesta sustituye a la otra o si se ha producido una evolución del diseño. Este documento no fuerza esa equivalencia; utiliza 7 programas × 21 días como referencia de contenido más reciente y deja la estructura de pruebas/niveles pendiente de reconciliación.

## 3. Principios tecnológicos

### 3.1. Presupuesto cero o casi cero

Hasta la publicación del MVP:

-   Priorizar software libre/open source y herramientas gratuitas.
-   Desarrollar y probar localmente siempre que sea posible.
-   Utilizar servicios cloud gratuitos únicamente cuando aporten valor
    real.
-   No introducir una dependencia de pago como requisito para ejecutar
    el producto.
-   Revisar límites, condiciones de uso, cuotas y políticas de los
    planes gratuitos antes de adoptarlos.
-   Evitar arquitecturas que requieran servicios gestionados
    permanentes.
-   No confundir "plan gratuito" con disponibilidad o SLA de producción.

El objetivo de 0 €/mes es una meta de diseño, no una garantía de que
cualquier despliegue público pueda mantenerse gratis. Dominio,
publicación en tiendas, distribución de builds, almacenamiento, tráfico,
correo transaccional y copias de seguridad pueden generar costes
puntuales o recurrentes.

### 3.2. Local-first para desarrollo; cloud cuando sea necesario

El entorno local debe permitir desarrollar la aplicación completa sin
depender de Railway, Neon, Vercel ni otros proveedores.

La infraestructura cloud se utilizará para integración, pruebas con
usuarios y publicación, no como requisito del ciclo diario de
desarrollo.

### 3.3. Separación de responsabilidades

Separar claramente:

-   Aplicación móvil y experiencia de usuario.
-   Backend y reglas de negocio.
-   Persistencia.
-   Administración editorial.
-   Almacenamiento y distribución multimedia.

La lógica de progresión no debe residir exclusivamente en la interfaz
móvil.

### 3.4. Portabilidad y bajo acoplamiento

Los servicios externos deben poder sustituirse sin reescribir el
dominio. Las dependencias de infraestructura se encapsularán detrás de
adaptadores cuando exista una razón real para ello.

No se crearán abstracciones especulativas para cada librería. Se
aislarán especialmente almacenamiento multimedia, notificaciones,
correo, analítica y servicios externos.

### 3.5. Privacidad

El diario, las reflexiones y los registros personales pueden contener
información íntima. Se aplicará minimización de datos, control de
acceso, transporte cifrado y una política explícita sobre analítica y
telemetría. No se enviará contenido personal a servicios de terceros por
defecto.

------------------------------------------------------------------------

## 4. Stack seleccionado

  -----------------------------------------------------------------------
  Capa                    Tecnología propuesta    Decisión
  ----------------------- ----------------------- -----------------------
  Aplicación Android      React Native + Expo     Seleccionada

  Lenguaje                TypeScript              Seleccionado

  Navegación móvil        Expo Router             Seleccionada

  Animaciones de interfaz React Native Reanimated Seleccionada

  Gráficos y efectos 2D   React Native Skia       Disponible cuando el
                                                  diseño lo requiera

  Vídeo                   `expo-video`            Seleccionado

  Audio                   `expo-audio`            Seleccionado

  Estado remoto           TanStack Query          Seleccionado

  Estado local de         Zustand                 Seleccionado, con uso
  interfaz                                        limitado

  Formularios             React Hook Form + Zod   Propuesto

  Backend                 NestJS                  Seleccionado

  API                     REST, documentada con   Propuesta inicial
                          OpenAPI                 

  Base de datos           PostgreSQL              Seleccionada

  ORM                     Prisma ORM              Seleccionado
                                                  provisionalmente

  Administración web      Next.js                 Seleccionada

  Persistencia móvil      SQLite                  Seleccionada para datos
  local                                           que requieran modo
                                                  offline

  Monorepo                pnpm workspaces         Propuesto

  Contenedores de         Docker Compose          Seleccionado
  desarrollo                                      

  Multimedia              almacenamiento de       Decisión de
                          objetos + CDN,          arquitectura; proveedor
                          sustituible             pendiente

  CI                      GitHub Actions          Propuesta, usando
                                                  cuotas gratuitas

  Distribución de builds  Expo EAS o build local  Evaluar según cuotas y
                                                  necesidades
  -----------------------------------------------------------------------

### 4.1. Aplicación móvil: React Native + Expo

Se elige React Native con Expo y TypeScript para desarrollar la
aplicación Android.

Motivos:

-   Permite construir una aplicación móvil real, no una web empaquetada.
-   Aprovecha el ecosistema TypeScript compartido con backend y
    administración.
-   Reduce la complejidad inicial del desarrollo Android.
-   Expo facilita configuración, builds, actualizaciones y acceso a
    capacidades del dispositivo.
-   Mantiene abierta la posibilidad de una versión iOS posterior, sin
    prometer reutilización total ni eliminar las pruebas específicas de
    plataforma.

Se utilizarán **Development Builds** cuando sea necesario incorporar
módulos nativos. Expo Go no será una restricción arquitectónica ni el
entorno de ejecución definitivo.

No se adopta Ionic/Capacitor porque el producto requiere una experiencia
móvil visual y animada, y se prefiere React Native como aplicación
nativa multiplataforma. Tampoco se adopta Kotlin/Jetpack Compose porque
el coste de mantener un ecosistema separado no compensa para el alcance
inicial. Flutter es una alternativa técnicamente válida, pero implicaría
introducir Dart y otro ecosistema sin una ventaja suficientemente clara
para este proyecto.

### 4.2. Experiencia visual y animaciones

Las librerías proporcionan capacidades; no generan por sí solas la
experiencia de producto. Las animaciones, escenas, controles,
transiciones y visualizaciones deberán diseñarse e implementarse.

-   **Reanimated:** animaciones de interfaz, gestos y transiciones.
-   **Skia:** gráficos 2D, geometría, partículas, gradientes, shaders y
    visualizaciones generativas cuando estén justificadas.
-   **Lottie:** opción complementaria para animaciones vectoriales
    previamente diseñadas; no es obligatoria.

Se construirá progresivamente un pequeño sistema visual propio y
reutilizable. Componentes potenciales:

-   Chakra / representación de nivel.
-   Indicador de progreso.
-   Animación de desbloqueo.
-   Campo de partículas o fondos ambientales.
-   Mandalas o geometría generativa.
-   Componentes de respiración y meditación.

Estos componentes vivirán en la aplicación móvil o en un paquete
compartido específico si realmente se reutilizan. No se creará de inicio
un motor gráfico genérico ni una abstracción compleja.

### 4.3. Audio y vídeo

-   **`expo-audio`:** reproducción y capacidades de audio compatibles
    con Expo.
-   **`expo-video`:** reproducción de vídeo.
-   Los controles, listas, temporizadores, progreso, estados de
    reproducción, descargas y experiencia de meditación son
    responsabilidad de la aplicación.
-   Para el MVP se priorizarán archivos comprimidos y recursos de
    duración/tamaño controlados.
-   El streaming gestionado avanzado no se considera necesario
    inicialmente.

La sincronización audiovisual compleja, visualizadores reactivos o
experiencias inmersivas se abordarán solo si forman parte de un caso de
uso validado. No se presupone que los reproductores incluyan estas
funciones.

### 4.4. Backend: NestJS

NestJS será el backend principal y la autoridad para las reglas de
negocio.

Responsabilidades previstas:

-   Identidad, sesiones y autorización.
-   Catálogo y publicación de contenidos.
-   Programas, jornadas, etapas y modalidades.
-   Itinerarios y elecciones del usuario.
-   Progreso, prácticas, pruebas y desbloqueos.
-   Diario y registros personales.
-   Gestión de recursos multimedia y sus metadatos.
-   Notificaciones y tareas programadas, cuando sean necesarias.

La arquitectura interna seguirá modularidad por capacidades de dominio.
Se aplicarán principios DDD y SOLID de forma pragmática: módulos y
límites claros, sin introducir microservicios ni complejidad táctica
prematura.

El backend será un **monolito modular** para el MVP. No se justifica
distribuirlo en microservicios.

### 4.5. API: REST + OpenAPI

Se propone una API REST documentada con OpenAPI.

Ventajas:

-   Sencillez de desarrollo y depuración.
-   Buena compatibilidad con React Native y Next.js.
-   Contratos explícitos.
-   Posibilidad de generar tipos de cliente.
-   Menor complejidad operativa que introducir GraphQL sin una necesidad
    demostrada.

Los contratos compartidos se mantendrán en un paquete del monorepo o se
generarán desde OpenAPI. No se duplicarán manualmente tipos equivalentes
en cada aplicación.

### 4.6. Persistencia: PostgreSQL + Prisma ORM

PostgreSQL será la base de datos principal, tanto en desarrollo como en
los entornos remotos.

Prisma ORM se adopta provisionalmente por:

-   Integración con TypeScript y NestJS.
-   Esquema declarativo.
-   Migraciones versionadas.
-   Cliente tipado.
-   Prisma Studio para inspección y edición durante desarrollo.

**Distinción importante:**

-   PostgreSQL es el motor de base de datos.
-   Prisma ORM es la capa de acceso a datos y generación de cliente.
-   Prisma Studio es una interfaz de inspección de datos.
-   Prisma Postgres es un servicio gestionado distinto; no es necesario
    contratarlo para usar Prisma ORM.

Prisma no debe convertirse en el modelo de dominio. Las entidades,
reglas e invariantes pertenecen al dominio de la aplicación; Prisma se
utilizará en la capa de persistencia mediante repositorios/adaptadores
cuando el diseño lo requiera.

Antes de cerrar definitivamente Prisma, se validará un pequeño módulo
representativo con relaciones, transacciones, migraciones y consultas.
Si la fricción con el modelado de dominio o las consultas complejas
resulta excesiva, se reconsiderará antes de que el proyecto acumule
demasiada dependencia.

### 4.7. Administración editorial: Next.js

Se desarrollará un panel web de administración con Next.js para
gestionar:

-   Programas y estructura pedagógica.
-   Jornadas, etapas y modalidades.
-   Enseñanzas, ejercicios y prácticas.
-   Recursos multimedia.
-   Versiones, borradores y publicación.
-   Revisión y validación del contenido.

Se prefiere una administración propia porque el modelo editorial tiene
relaciones y reglas específicas. No se incorpora inicialmente un CMS
genérico como Strapi: añadiría otro servicio y otro modelo de datos que
habría que integrar y mantener.

Esta decisión podrá revisarse si el volumen y la autonomía del equipo
editorial justifican un CMS.

### 4.8. Estado y datos en móvil

-   **TanStack Query:** estado remoto, caché, reintentos e invalidación
    de consultas.
-   **Zustand:** estado efímero de interfaz y flujos locales cuando
    React no sea suficiente.
-   **SQLite:** persistencia local de datos seleccionados y soporte
    offline.
-   **Zod:** validación de datos en formularios y fronteras de entrada
    cuando aporte valor.

No se duplicará en Zustand el estado que ya gestiona TanStack Query.

El modo offline del MVP tendrá un alcance explícito: consultar
contenidos descargados y registrar determinadas acciones localmente para
sincronizarlas después. No se prometerá sincronización offline completa
hasta definir conflictos, identidad de operaciones y políticas de
resolución.

------------------------------------------------------------------------

## 5. Arquitectura lógica

``` text
                    ┌──────────────────────────┐
                    │       Android App        │
                    │ React Native + Expo      │
                    │ UI · Audio · Video       │
                    │ Reanimated · Skia        │
                    └────────────┬─────────────┘
                                 │ HTTPS / REST
                    ┌────────────▼─────────────┐
                    │       Backend API        │
                    │          NestJS           │
                    │                          │
                    │ Identity / Users         │
                    │ Content                  │
                    │ Programs / Itineraries   │
                    │ Progress / Unlocks       │
                    │ Journal                  │
                    │ Media metadata           │
                    └──────┬───────────┬───────┘
                           │           │
                 ┌─────────▼────┐  ┌───▼────────────────┐
                 │ PostgreSQL   │  │ Object Storage     │
                 │ Prisma ORM   │  │ Images / Audio     │
                 └──────────────┘  │ Video / Assets      │
                                   └────────────────────┘

                    ┌──────────────────────────┐
                    │     Admin Web            │
                    │       Next.js             │
                    │ Editorial management     │
                    └────────────┬─────────────┘
                                 │ HTTPS / REST
                                 └──────► Backend API
```

La aplicación móvil no será responsable de decidir por sí sola si una
práctica está completada o si un nivel debe desbloquearse. El backend
validará las reglas relevantes y persistirá el progreso. La interfaz
podrá anticipar visualmente resultados, pero el servidor será la
autoridad para el estado persistente.

------------------------------------------------------------------------

## 6. Estructura inicial del monorepo

``` text
camino-conciencia/
├── apps/
│   ├── mobile/                 # React Native + Expo
│   ├── api/                    # NestJS
│   └── admin/                  # Next.js
│
├── packages/
│   ├── contracts/              # Contratos API / tipos compartidos
│   ├── schemas/                # Esquemas Zod compartidos
│   ├── config/                 # Configuración común
│   └── tooling/                # Configuración TS, lint, etc.
│
├── infrastructure/
│   └── docker/
│       └── docker-compose.yml
│
├── docs/
│   ├── architecture/
│   ├── domain/
│   ├── decisions/
│   └── operations/
│
├── pnpm-workspace.yaml
└── package.json
```

No se compartirán indiscriminadamente entidades de dominio entre móvil,
backend y administración. Se compartirán contratos y esquemas de
frontera cuando sea útil. El backend conserva la propiedad de las reglas
de negocio.

------------------------------------------------------------------------

## 7. Estrategia de infraestructura y costes

### 7.1. Desarrollo local: coste cero

Entorno de referencia:

-   Docker Compose.
-   PostgreSQL en contenedor.
-   API NestJS ejecutada localmente o en contenedor.
-   Next.js local.
-   Prisma ORM y Prisma Studio.
-   Aplicación Expo en emulador Android o dispositivo físico.
-   Recursos multimedia locales durante desarrollo.

La aplicación debe poder ejecutarse en local sin cuenta ni servicio
cloud obligatorio, salvo herramientas externas puntuales que se decida
probar.

### 7.2. Entornos remotos de validación

Proveedores candidatos, no dependencias definitivas:

  -----------------------------------------------------------------------
  Necesidad               Candidato               Criterio
  ----------------------- ----------------------- -----------------------
  PostgreSQL gestionado   Neon                    Free tier y
                                                  compatibilidad
                                                  PostgreSQL/Prisma

  API                     Railway                 Evaluar créditos,
                                                  suspensión, límites y
                                                  coste real

  Web admin               Vercel                  Revisar condiciones de
                                                  uso del plan y límites

  Multimedia              R2 u otro object        Comparar
                          storage                 almacenamiento,
                                                  operaciones y salida de
                                                  datos

  Builds móviles          Expo EAS o build local  Usar cuotas gratuitas o
                                                  compilar localmente

  Repositorio y CI        GitHub + Actions        Respetar cuotas
                                                  gratuitas
  -----------------------------------------------------------------------

La selección final se hará tras una prueba de despliegue. Los planes
gratuitos cambian y pueden tener restricciones de uso comercial,
suspensión por inactividad, límites de almacenamiento, transferencia o
minutos de build.

**No se debe interpretar esta tabla como garantía de que el MVP
publicado pueda operar indefinidamente sin coste.** Antes de publicar se
hará una estimación de consumo y se fijará un presupuesto máximo
aceptable.

### 7.3. Railway y PostgreSQL

Railway puede ser útil para desplegar la API y experimentar con
servicios remotos. No se asumirá que su plan gratuito ofrece recursos
suficientes para mantener una API y una base de datos permanentemente
activas.

Se evitará desplegar simultáneamente múltiples copias innecesarias. Se
medirá el consumo y se comprobarán las condiciones actuales del plan
antes de elegirlo como entorno compartido.

### 7.4. Neon y Prisma

Neon es un candidato para PostgreSQL remoto en pruebas. Prisma ORM puede
conectarse a Neon igual que a cualquier PostgreSQL compatible.

No es necesario utilizar Prisma Postgres ni contratar productos de
Prisma para beneficiarse de Prisma ORM y Prisma Studio.

### 7.5. Multimedia: principal riesgo de coste

El coste de multimedia no está en las librerías de reproducción, sino en
almacenar, procesar y distribuir los archivos.

Para el MVP:

-   Priorizar imágenes WebP/AVIF optimizadas.
-   Usar SVG para ilustraciones vectoriales adecuadas.
-   Comprimir audio y limitar duración/tamaño cuando proceda.
-   Evitar vídeo de alta resolución por defecto.
-   No generar ni publicar grandes catálogos audiovisuales antes de
    validar su uso.
-   Mantener metadatos y referencias a los archivos en PostgreSQL, pero
    los binarios en almacenamiento de objetos.
-   Diseñar las URLs y la estrategia de entrega para poder cambiar de
    proveedor.

No se contratará inicialmente un servicio avanzado de streaming salvo
que un requisito real lo haga imprescindible.

------------------------------------------------------------------------

## 8. Estrategia de contenido y versionado

El contenido pedagógico no se incrustará en el código de la aplicación
móvil.

Se gestionará desde el backend y el panel editorial, con una estructura
que permita representar:

-   Programa.
-   Etapa o fase.
-   Jornada.
-   Modalidad.
-   Objetivos.
-   Enseñanzas.
-   Ejercicios y prácticas.
-   Recursos audiovisuales.
-   Criterios de finalización.
-   Reglas de desbloqueo o progresión.

Se distinguirá entre:

1.  **Contenido editorial:** textos, instrucciones, recursos y
    estructura pedagógica.
2.  **Reglas de dominio:** qué acciones cuentan como completadas,
    requisitos y progresión.
3.  **Presentación:** cómo se muestra cada experiencia en Android.

El contenido publicado tendrá versión o revisión identificable. Las
modificaciones editoriales no deberán invalidar accidentalmente el
progreso histórico del usuario. La estrategia exacta de versionado y
compatibilidad se definirá en el diseño de dominio.

No se codificarán 147 jornadas ni 588 variantes como componentes o
constantes de la app. Se cargarán mediante contratos API y se
renderizarán con componentes de presentación reutilizables.

------------------------------------------------------------------------

## 9. Seguridad, privacidad y operación

Requisitos mínimos que condicionan el stack:

-   HTTPS en entornos remotos.
-   Autenticación y autorización implementadas en backend.
-   Contraseñas almacenadas mediante algoritmos de hash adecuados, nunca
    en texto claro.
-   Secretos fuera del repositorio y de la aplicación móvil.
-   Validación de entradas en API.
-   Control de acceso por usuario a diario, progreso y datos personales.
-   Política de retención y eliminación de datos personales.
-   Copias de seguridad de PostgreSQL antes de la publicación.
-   Logs sin contenido íntimo ni tokens.
-   Analítica desactivada o minimizada por defecto para datos sensibles.
-   Separación de entornos y credenciales de desarrollo, pruebas y
    producción.

No se selecciona todavía un proveedor de autenticación externo. Para el
MVP, la identidad puede gestionarse en NestJS si se implementan
correctamente los flujos de registro, recuperación, sesiones, renovación
y seguridad. Esta decisión requerirá un diseño específico antes de
producción.

------------------------------------------------------------------------

## 10. Tecnologías y enfoques descartados o aplazados

  -----------------------------------------------------------------------
  Tecnología / enfoque    Decisión                Motivo
  ----------------------- ----------------------- -----------------------
  Ionic + Capacitor       No seleccionado         Preferencia por
                                                  experiencia móvil React
                                                  Native

  Kotlin nativo           Aplazado                Mayor especialización y
                                                  ecosistema separado

  Flutter                 Alternativa válida, no  No aporta ventaja
                          seleccionada            suficiente frente al
                                                  stack TypeScript
                                                  elegido

  Unity / Unreal          Descartados para MVP    No se necesita un motor
                                                  de videojuego

  Microservicios          Aplazados               Coste operativo y
                                                  complejidad
                                                  innecesarios

  Kubernetes              Descartado para MVP     Sin necesidad de
                                                  orquestación

  CMS genérico (Strapi)   Aplazado                Se prefiere un panel
                                                  editorial adaptado al
                                                  dominio

  Streaming profesional   Aplazado                No justificado antes de
                                                  validar consumo

  Servicios de IA de pago No imprescindibles      Evitar costes variables
                                                  antes de publicar

  Backend serverless      No seleccionado         Se prioriza un backend
  distribuido             inicialmente            NestJS sencillo y
                                                  portable
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 11. Riesgos y decisiones pendientes

Las siguientes cuestiones no deben confundirse con decisiones ya
cerradas:

1.  **Autenticación:** implementar en NestJS o adoptar un proveedor
    gestionado si reduce de forma demostrable el riesgo y el coste.
2.  **Prisma:** validar transacciones, consultas y encaje con
    repositorios de dominio mediante un módulo piloto.
3.  **Offline:** definir exactamente qué contenidos y acciones estarán
    disponibles sin conexión y cómo se resolverán conflictos.
4.  **Multimedia:** elegir proveedor de almacenamiento/CDN tras medir
    volumen y transferencia previstos.
5.  **Publicación y builds:** decidir EAS frente a builds locales según
    necesidades y cuotas vigentes.
6.  **Notificaciones:** elegir Expo Notifications y/o integración
    directa con FCM cuando el alcance funcional esté definido.
7.  **Analítica y errores:** seleccionar una solución gratuita y
    compatible con la política de privacidad.
8.  **Versionado editorial:** definir cómo conviven las versiones de
    contenido con el progreso ya iniciado por los usuarios.
9.  **Coste de producción:** elaborar una estimación con usuarios
    activos, almacenamiento, tráfico, copias de seguridad y distribución
    audiovisual.

------------------------------------------------------------------------

## 12. Validación técnica antes de desarrollar el producto completo

Se recomienda un pequeño *spike* técnico que valide los puntos de mayor
riesgo:

1.  Crear el monorepo con pnpm.
2.  Levantar PostgreSQL mediante Docker Compose.
3.  Conectar Prisma, ejecutar una migración y abrir Prisma Studio.
4.  Crear un módulo NestJS con una operación transaccional
    representativa.
5.  Exponer un contrato REST documentado con OpenAPI.
6.  Consumirlo desde React Native.
7.  Implementar una pantalla con una animación Reanimated.
8.  Crear una visualización pequeña con Skia para confirmar rendimiento
    y complejidad.
9.  Reproducir un audio y un vídeo de prueba.
10. Comprobar persistencia local SQLite y un caso básico de recuperación
    offline.
11. Desplegar API y base de datos en un entorno remoto gratuito
    candidato y medir límites y comportamiento.

El objetivo no es construir funcionalidades completas, sino detectar
incompatibilidades y costes ocultos antes de comprometer el proyecto.

------------------------------------------------------------------------

## 13. Decisión propuesta

Se propone adoptar como stack de referencia para el MVP:

**React Native + Expo + TypeScript / NestJS / PostgreSQL + Prisma /
Next.js / pnpm workspaces / Docker Compose.**

Para la experiencia audiovisual se utilizarán Reanimated, Skia,
`expo-audio` y `expo-video`, desarrollando un sistema visual propio y
evitando servicios multimedia de pago hasta que exista una necesidad
validada.

La estrategia de infraestructura será:

-   Desarrollo local como entorno principal.
-   PostgreSQL local en Docker.
-   Servicios gratuitos o de coste casi nulo para pruebas remotas.
-   Proveedores sustituibles.
-   Revisión explícita de costes y condiciones antes de producción.

Esta decisión proporciona una base suficientemente sólida para el MVP
sin anticipar una infraestructura empresarial ni introducir costes
recurrentes innecesarios.

**Estado:** propuesta de stack tecnológico pendiente de aprobación. Las
decisiones marcadas como provisionales deberán validarse mediante el
spike técnico y los documentos específicos de arquitectura, dominio,
seguridad y operación.
