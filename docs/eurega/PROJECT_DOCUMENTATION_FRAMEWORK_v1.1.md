# Project Documentation Framework

Sistema transversal de planificación, documentación, generación y ejecución de proyectos.

| | |
| --- | --- |
| **Documento** | Documento maestro · PDF-001 |
| **Versión** | 1.1 · 10 de diciembre de 2026 |
| **Estado** | Propuesta consolidada para revisión |
| **Propósito** | Establecer un sistema reutilizable para organizar y desarrollar proyectos mediante una jerarquía incremental de planificación y ejecución, apoyada por documentación estructural, un estado centralizado y agentes/skills que generan directamente los siguientes artefactos. |

Documento normativo de referencia. Los proyectos concretos mantienen sus propios planes, especificaciones, batches, issues, decisiones y evidencias.

## Control del documento

| Campo | Valor |
| --- | --- |
| Identificador | PDF-001 |
| Título | Project Documentation Framework |
| Versión | 1.1 |
| Estado | Propuesta consolidada para revisión |
| Ámbito | Framework transversal aplicable a proyectos de software y productos digitales |
| Objetivo | Definir la organización documental, planificación jerárquica, generación asistida y ejecución de trabajo |
| Principio rector | Construcción incremental, trazable, proporcional y con estado explícito |

### Historial de versiones

| Versión | Descripción |
| --- | --- |
| 1.0 | Primera definición del framework: bloques documentales, ADR/EADR, continuidad, gobierno, trazabilidad e integración de agentes. |
| 1.1 | Consolidación de la jerarquía real de trabajo: Planning Global → Planning de Etapa → SPEC → BATCH → ISSUE; incorporación del pointer de estado y comandos `/next-*` con generación directa. |

### Cómo interpretar este documento

Este documento define el marco común, no la planificación concreta de ningún proyecto. Los nombres, estados, plantillas y convenciones pueden adaptarse a cada repositorio, siempre que se mantengan los principios de trazabilidad, autoridad documental, estado explícito y generación no duplicada.

Cuando se utilice en un proyecto existente, el framework no autoriza a reescribir ni a degradar decisiones ya aprobadas. La adopción debe hacerse mediante una migración controlada y respetando la autoridad y el estado de cada documento.

## 1. Propósito y principios

El framework pretende que una persona pueda retomar un proyecto en cualquier momento, comprender dónde se encuentra, decidir o generar el siguiente nivel de trabajo y ejecutar unidades concretas sin reconstruir manualmente todo el contexto.

### 1.1 Principios fundamentales

- **Visión global:** el desarrollo se dirige desde un plan completo del producto, no desde una sucesión de tareas aisladas.
- **Descomposición progresiva:** cada nivel define el siguiente sin anticipar innecesariamente todo el detalle inferior.
- **Generación directa:** los comandos `/next-*` crean el artefacto siguiente directamente, sin una fase obligatoria de propuesta y aprobación previa.
- **Estado explícito:** un pointer central indica la posición vigente del trabajo y evita ambigüedades sobre qué significa «siguiente».
- **Contexto documental:** cada generación consulta los documentos relevantes y respeta su autoridad, vigencia y dependencias.
- **Separación de responsabilidades:** planificar/generar el trabajo no es lo mismo que ejecutar issues.
- **Trazabilidad:** debe poder recorrerse el camino desde la visión del producto hasta el issue y su evidencia.
- **Incrementalidad:** se construye por etapas y capacidades útiles, sin exigir que todo el producto esté especificado desde el primer día.
- **Proporcionalidad:** el nivel de formalidad se adapta al tamaño, riesgo y complejidad del proyecto.
- **Continuidad:** el estado y los registros permiten retomar el trabajo después de una pausa o cambio de sesión/agente.

## 2. Arquitectura general del sistema documental

El sistema combina dos planos relacionados, pero distintos:

### 2.1 Documentación estructural del proyecto

Describe qué producto se quiere construir, por qué, para quién, cuáles son sus requisitos, cómo se organiza el dominio, qué arquitectura y restricciones existen, cómo se desarrolla y cómo se opera. Estos documentos constituyen el contexto y las fuentes de autoridad para la planificación.

### 2.2 Cadena de planificación y ejecución

Transforma ese contexto en trabajo progresivamente más concreto. La jerarquía normativa es:

| Nivel | Artefacto | Responsabilidad principal |
| --- | --- | --- |
| 1 | PLANNING GLOBAL | Describe el recorrido completo del producto y todas sus etapas hasta alcanzar el producto entregable. |
| 2 | PLANNING DE ETAPA | Define el resultado de una etapa y el conjunto ordenado de SPECs necesarias. |
| 3 | SPEC | Define una capacidad o resultado acotado y lo descompone en BATCHES. |
| 4 | BATCH | Agrupa un conjunto coherente de ISSUES ejecutables. |
| 5 | ISSUE | Unidad concreta de implementación, suficientemente acotada y verificable. |

La jerarquía no debe confundirse con una jerarquía de documentos técnicos. Los documentos de visión, requisitos, dominio y arquitectura no son niveles de ejecución: son fuentes que alimentan y condicionan la planificación.

Las evidencias, tests, revisiones y resultados acompañan la ejecución y permiten verificarla. No constituyen necesariamente un sexto nivel de planificación.

## 3. Planning Global

El Planning Global es la representación del recorrido completo que se pretende realizar para entregar el producto. Debe mostrar todas las etapas relevantes, su propósito y la progresión entre ellas.

### 3.1 Contenido mínimo

- Visión del producto terminado y criterio general de producto entregable.
- Etapas previstas y orden o dependencias entre ellas.
- Objetivos y resultados esperados de cada etapa.
- Hitos de entrega y criterios de salida de alto nivel.
- Dependencias, riesgos y decisiones que puedan condicionar el recorrido.
- Distinción entre alcance comprometido, horizonte futuro y elementos todavía exploratorios.

### 3.2 Etapas y entregas

Una etapa puede corresponder, por ejemplo, al MVP, a una fase Beta, a una primera fase funcional o a una fase de ampliación. Estas denominaciones son ejemplos, no una taxonomía obligatoria. Una etapa puede producir una entrega utilizable, pero no tiene por qué ser un producto independiente.

El Planning Global mantiene la perspectiva completa aunque el detalle de las etapas futuras todavía sea provisional. La planificación se refina cuando se aproxima el momento de ejecutarlas.

### 3.3 Regla de completitud

El objetivo del Planning Global es que, al completar todas las etapas previstas y cumplir sus criterios de salida, se alcance el producto que se definió como entregable. Si cambia la visión o el alcance global, se registra el cambio y se actualiza el plan de forma trazable.

## 4. Planning de Etapa

El Planning de Etapa convierte una etapa del Planning Global en un plan de resultados y SPECs. Ofrece una visión completa de dónde se quiere llegar durante esa etapa, sin descomponer todavía cada SPEC en batches e issues.

### 4.1 Contenido mínimo

- Identidad de la etapa, propósito y relación con el Planning Global.
- Estado inicial asumido y resultado final esperado.
- Alcance incluido y exclusiones explícitas.
- Criterios de aceptación y de cierre de la etapa.
- Dependencias, riesgos, restricciones y decisiones relevantes.
- Listado ordenado de SPECs necesarias, con una breve descripción de cada una.
- Checklist de SPECs para visualizar avance y cierre.

### 4.2 Checklist de etapa

El checklist registra el estado de las SPECs que componen la etapa. No sustituye a las SPECs ni duplica su contenido: permite conocer de un vistazo qué está pendiente, en curso, bloqueado o completado.

La etapa se considera terminada cuando se han completado sus SPECs requeridas y se cumplen sus criterios de aceptación, incluidas las validaciones transversales que se hayan declarado.

## 5. SPEC

Una SPEC define una capacidad, comportamiento, subsistema o resultado concreto necesario para cumplir el Planning de Etapa. Es el contrato de trabajo entre la intención de planificación y la ejecución técnica.

### 5.1 Contenido mínimo

- Identificador, título, estado y referencia a la etapa padre.
- Propósito y resultado observable que se pretende conseguir.
- Contexto y documentos fuente relevantes.
- Alcance funcional y técnico, límites y exclusiones.
- Comportamiento esperado, reglas, contratos e invariantes aplicables.
- Dependencias y supuestos.
- Criterios de aceptación y estrategia de verificación.
- Checklist de BATCHES necesarios para completar la SPEC.

### 5.2 Granularidad

Una SPEC no debe convertirse en una lista de microtareas ni en un documento arquitectónico ilimitado. Debe definir un resultado coherente que pueda completarse mediante varios batches verificables. Si su alcance crece hasta representar varias capacidades independientes, puede ser necesario dividirla.

### 5.3 Checklist de batches

La SPEC mantiene la visión de sus batches y su progreso. El detalle de cada batch reside en su propio artefacto. El checklist permite conocer qué batches están pendientes, activos, bloqueados o terminados.

## 6. BATCH

Un BATCH es una unidad de agrupación coherente de trabajo implementable, subordinada a una SPEC. Contiene un conjunto de ISSUES cuya ejecución conjunta produce una parte verificable del resultado de la SPEC.

### 6.1 Contenido mínimo

- Identificador y referencia a la SPEC padre.
- Objetivo y resultado esperado del batch.
- Alcance y límites.
- Dependencias y orden recomendado de ejecución.
- Lista completa de issues que lo componen.
- Criterio de finalización del batch.

### 6.2 Estructura de ISSUE

La estructura detallada de los ISSUES no queda fijada por este framework. El propietario del proyecto definirá esa estructura mediante una skill específica. Esta decisión es deliberada: distintos proyectos pueden necesitar issues con campos, controles y evidencias diferentes.

La skill generadora de batches debe respetar exactamente el contrato de issue definido para el proyecto, sin inventar campos ni omitir los obligatorios.

### 6.3 Cierre

Un batch se completa cuando todos sus issues requeridos están terminados y se cumplen las condiciones de cierre declaradas. La finalización de un batch actualiza el checklist de la SPEC y el estado global.

## 7. ISSUE y ejecución

El ISSUE es la unidad concreta que ejecuta la skill de implementación. Debe tener un alcance suficientemente claro para que el agente pueda trabajar sin reinterpretar la intención global ni decidir unilateralmente cambios de producto.

### 7.1 Responsabilidad de la skill de ejecución

- Leer el issue y los documentos/contextos que este referencia.
- Comprobar precondiciones y dependencias.
- Analizar el código y el estado real del repositorio antes de modificarlo.
- Implementar el cambio dentro del alcance autorizado.
- Ejecutar pruebas y verificaciones pertinentes.
- Registrar resultados, limitaciones, decisiones y evidencias según el contrato del proyecto.
- Actualizar el estado del issue y, cuando corresponda, el estado del batch y del pointer.

### 7.2 Límites

La skill de ejecución no debe ampliar silenciosamente el alcance del issue, alterar decisiones arquitectónicas aprobadas ni modificar el Planning Global para justificar una implementación. Si detecta una contradicción, bloqueo o necesidad de cambio, debe registrarla y seguir el mecanismo de decisión correspondiente.

La implementación debe ser verificable. Un issue no se considera terminado solo porque el agente haya editado archivos: deben cumplirse sus criterios y registrarse la evidencia exigida por el proyecto.

## 8. Pointer y estado actual del proyecto

El pointer es la pieza central que permite que los comandos `/next-*` sepan a qué etapa, SPEC o batch se refieren. Debe existir una única referencia autoritativa al estado de navegación y ejecución actual.

### 8.1 Archivo recomendado

`PROJECT-STATE.md`

El nombre es una convención recomendada; puede adaptarse. Lo importante es que haya un único punto de entrada, fácil de localizar, versionado y actualizado por las operaciones del workflow.

### 8.2 Responsabilidades

- Identificar el Planning Global vigente.
- Identificar la etapa actual y su documento.
- Identificar la SPEC actual y su documento.
- Identificar el BATCH actual y su documento.
- Identificar el ISSUE actual cuando corresponda.
- Registrar la siguiente acción esperada o el nivel que toca generar.
- Reflejar estados, bloqueos y referencias a artefactos existentes.
- Evitar que una skill tenga que inferir el contexto a partir de búsquedas ambiguas.

### 8.3 Ejemplo conceptual

```yaml
project: Eureka
global_planning: docs/planning/GLOBAL-PLAN.md
current:
  stage_id: STAGE-02
  stage_document: docs/stages/STAGE-02.md
  spec_id: SPEC-04
  spec_document: docs/specs/SPEC-04.md
  batch_id: BATCH-03
  batch_document: docs/batches/BATCH-03.md
  issue_id: ISSUE-02
  issue_document: docs/issues/ISSUE-02.md
  next_action: execute_issue
status:
  stage: in_progress
  spec: in_progress
  batch: in_progress
  issue: pending
```

El ejemplo es ilustrativo. La sintaxis definitiva (Markdown estructurado, YAML u otro formato) se fijará en la implementación del harness. El pointer debe ser legible por personas y agentes, y no debe almacenar copias de documentos completos.

### 8.4 Reglas de integridad

- El pointer referencia artefactos existentes; no debe apuntar a rutas inexistentes.
- La actualización del pointer debe realizarse como parte de una transición de estado, no como una nota informal.
- Antes de generar un artefacto, la skill comprueba si ya existe y si su estado permite generar otro.
- No se debe saltar un nivel obligatorio ni duplicar un artefacto por una interpretación distinta de «next».
- Si hay varios candidatos posibles o una dependencia no resuelta, la skill debe detenerse y reportar la inconsistencia en lugar de elegir arbitrariamente.
- Los cambios de pointer y de los artefactos relacionados deben quedar versionados en Git.

## 9. Comandos de generación `/next-*`

Los comandos `/next-*` son puntos de entrada operativos del Planning / Generation Engine. Su comportamiento es determinista en cuanto a selección del siguiente elemento: consultan el pointer, validan el estado y leen el contexto documental necesario.

### `/next-etapa`

Identifica la siguiente etapa del Planning Global que todavía no dispone de un Planning de Etapa generado. Lee el Planning Global y los documentos estructurales pertinentes. Genera directamente el documento de etapa, con objetivo, alcance, resultado, criterios de cierre y checklist de SPECs. Registra el artefacto y actualiza el pointer.

### `/next-spec`

Consulta el pointer y el Planning de Etapa actual. Identifica la siguiente SPEC requerida que todavía no ha sido generada. Lee los documentos técnicos y de dominio relevantes. Genera directamente la SPEC con alcance, contratos, dependencias, criterios de aceptación y checklist de BATCHES. Actualiza el estado y el pointer.

### `/next-batch`

Consulta el pointer y la SPEC actual. Identifica el siguiente BATCH pendiente de generación. Genera directamente el documento de batch y todos sus ISSUES, respetando la estructura exacta definida por la skill del proyecto. Registra los artefactos y actualiza el pointer.

### 9.1 Comportamiento común

- No pedir aprobación previa para crear el artefacto siguiente: la generación directa es el comportamiento esperado.
- Consultar primero el pointer y validar que el estado permite la operación.
- Leer las fuentes documentales pertinentes, no todo el repositorio indiscriminadamente.
- Respetar autoridad, versión, estado y precedencia de los documentos fuente.
- Generar el artefacto completo según su plantilla o contrato.
- Comprobar consistencia, dependencias, identificadores y referencias.
- No sobrescribir artefactos existentes sin una operación explícita de revisión o regeneración.
- Actualizar el checklist padre y el pointer de forma coherente.
- Dejar un registro de la operación y de cualquier limitación o conflicto detectado.

### 9.2 Detección de estado inconsistente

Si el pointer y los documentos discrepan, si el artefacto ya existe, si el nivel anterior no está preparado o si faltan decisiones esenciales, el comando no debe inventar una salida. Debe informar del problema y preservar el estado. La generación directa no equivale a ignorar las precondiciones.

## 10. Separación de motores y skills

### 10.1 Planning / Generation Engine

Responsable de recorrer la jerarquía de planificación y producir los artefactos del siguiente nivel. Sus entradas son el pointer, el plan padre, los documentos estructurales relevantes, las plantillas y las reglas del proyecto.

### 10.2 Execution Engine

Responsable de ejecutar los issues ya definidos. Su entrada principal es un issue concreto y su contexto referenciado. No decide qué SPEC o batch debería construirse después.

### 10.3 Skills del proyecto

Las skills concretas pueden definir convenciones específicas: estructura de issue, pruebas obligatorias, comandos de validación, reglas del repositorio, convenciones de nombres y políticas de actualización. El framework común define los contratos generales, pero no impone una única estructura de issue para todos los proyectos.

### 10.4 Harness transversal

La intención es disponer de un harness reutilizable entre proyectos, con convenciones comunes para agentes, archivos `AGENTS.md`, MCPs, documentación, decisiones, continuidad y workflows. Cada proyecto puede añadir sus propias skills, herramientas y reglas de dominio. El harness debe ser común sin borrar las diferencias legítimas entre proyectos.

## 11. Documentación estructural del proyecto

La documentación estructural aporta el contexto necesario para planificar y ejecutar. Los cinco bloques originales se mantienen como organización conceptual.

| Bloque | Contenido habitual |
| --- | --- |
| 00 · Definición del producto | Visión, objetivos, alcance, usuarios, casos de uso, capacidades y requisitos. |
| 01 · Dominio | Lenguaje ubicuo, modelo conceptual, reglas, entidades, bounded contexts y relaciones. |
| 02 · Arquitectura y diseño | Arquitectura de sistema, lifecycle, contratos, seguridad, amenazas, APIs, eventos, persistencia, modelos, interfaces y UX especializada. |
| 03 · Ingeniería | Estándares de desarrollo, testing, infraestructura de desarrollo, proceso SDD, planificación y artefactos ejecutables. |
| 04 · Operación | Despliegue, operación, observabilidad, backups, mantenimiento, recuperación y soporte. |

### 11.1 Ejemplos de documentos

- Visión, objetivos y alcance.
- Casos de uso y catálogo de capacidades.
- Requisitos funcionales y no funcionales.
- Arquitectura general del sistema.
- Modelo de dominio y mapa de bounded contexts.
- Ciclo de vida y modelo de ejecución.
- Tools, Skills y contratos.
- Seguridad, permisos, autonomía y modelo de amenazas.
- APIs, eventos y protocolos.
- Persistencia, contexto y memoria.
- Arquitectura de modelos e inferencia.
- Voz y multimodalidad.
- UX del ecosistema y especificaciones por interfaz/dispositivo.
- Estándares de ingeniería y estrategia de testing.
- Infraestructura de desarrollo, build y despliegue.
- Operación, observabilidad y mantenimiento.

### 11.2 UX especializada

La UX puede estar organizada como una visión del ecosistema y, además, como especificaciones especializadas de cada interfaz o dispositivo. Por ejemplo, un documento de UX general define roles y principios comunes, mientras que Desktop UX o Android UX concretan flujos, estados y comportamientos propios. No son duplicados si sus responsabilidades están delimitadas.

### 11.3 Límites entre documentos

Los documentos que mezclan principios de producto, arquitectura, instalación y operación deben separar explícitamente esos ámbitos. Un roadmap de producto a medio/largo plazo no es lo mismo que un plan detallado de construcción de una etapa concreta. La planificación ejecutable se articula mediante Planning Global y Planning de Etapa; los planes de fase existentes pueden migrarse o mapearse a esa jerarquía.

## 12. Proceso SDD y relación con la jerarquía

El proceso de ingeniería puede apoyarse en Specification-Driven Development (SDD), pero la jerarquía operativa de este framework se expresa como Planning Global → Planning de Etapa → SPEC → BATCH → ISSUE.

DOC, ADR, EADR y otros documentos estructurales aportan autoridad y contexto. La SPEC define el resultado que debe construirse; el BATCH agrupa issues; el ISSUE conduce la implementación. Las evidencias verifican el resultado.

| Artefacto | Función |
| --- | --- |
| Documento estructural | Define intención, requisitos, dominio, arquitectura o reglas estables. |
| ADR | Registra una decisión arquitectónica/técnica concreta y su razonamiento. |
| EADR | Registra y gobierna una evolución amplia o prolongada que afecta a varios elementos. |
| Planning Global / Etapa | Ordena el recorrido y los resultados de producto. |
| SPEC | Define el alcance y contrato de una capacidad construible. |
| BATCH | Agrupa issues que producen una parte coherente del resultado. |
| ISSUE | Unidad ejecutable de trabajo. |
| EVIDENCE | Registro verificable de pruebas, revisiones, resultados y cumplimiento. |

## 13. Decisiones, evolución y cambios

### 13.1 ADR

Un ADR es un registro individual de una decisión significativa. Debe incluir contexto, problema, opciones consideradas, decisión, consecuencias, estado y referencias afectadas. Estados recomendados: Proposed, Accepted, Rejected y Superseded.

La gobernanza ADR es un documento de política: explica cuándo crear ADR, cómo numerarlos, cómo revisarlos y cómo sustituir decisiones. No debe confundirse con los ADR individuales.

### 13.2 EADR

EADR representa un mecanismo para gobernar una evolución amplia o prolongada del producto o de su arquitectura. Debe hacer visibles el estado vigente, el estado objetivo, los estados transitorios, las etapas de evolución, los impactos documentales y las condiciones de consolidación.

EADR no es sinónimo de Planning de Etapa ni de un plan de construcción de fase. El Planning organiza entregas y trabajo; EADR gobierna una transformación que puede atravesar varias etapas, documentos y decisiones.

### 13.3 Gestión de cambios

- Identificar qué artefactos y decisiones se ven afectados.
- Evaluar impacto en objetivos, requisitos, dominio, arquitectura, SPECs, batches e issues.
- No resolver contradicciones silenciosamente.
- Registrar la decisión por el mecanismo apropiado.
- Actualizar referencias y checklists sin borrar la trazabilidad histórica.

## 14. Estados y ciclos de vida

No todos los artefactos deben compartir un único conjunto de estados. Se establecen ciclos de vida diferenciados y coherentes con su función.

| Familia | Estados orientativos | Observación |
| --- | --- | --- |
| Documentos estructurales | Proposed, In Progress, Completed, Discarded | Indican madurez/revisión documental; Completed no significa inmutable. |
| ADR | Proposed, Accepted, Rejected, Superseded | La decisión Accepted tiene autoridad según su ámbito. |
| Planning / SPEC | Draft, Ready, In Progress, Completed, Blocked, Superseded | Los estados deben reflejar preparación y ejecución. |
| BATCH | Pending, Ready, In Progress, Blocked, Completed | Agrega el progreso de sus issues. |
| ISSUE | Definidos por la skill del proyecto | Ejemplo posible: Ready, In Progress, Verification, Done, Blocked. |
| Evidence | Registrada, validada, rechazada o sustituida según el tipo | Es un registro verificable, no un documento en fase de propuesta. |

Los estados anteriores son un vocabulario recomendado, no una imposición rígida. Cada proyecto debe definir transiciones válidas, condiciones de entrada/salida y quién o qué agente puede actualizarlas.

## 15. Trazabilidad y agregación del progreso

La trazabilidad debe permitir recorrer el trabajo en ambas direcciones:

```text
Visión / objetivos
→ capacidades y requisitos
→ dominio y arquitectura
→ Planning Global
→ Planning de Etapa
→ SPEC
→ BATCH
→ ISSUE
→ implementación + tests + evidence
```

El progreso operativo se agrega de abajo arriba. Los issues alimentan el estado del batch; los batches alimentan el estado de la SPEC; las SPECs alimentan el estado de la etapa; las etapas alimentan el estado global del producto.

La agregación no debe basarse únicamente en porcentajes. Debe considerar bloqueos, dependencias, criterios de aceptación y evidencias. Un nivel padre no se completa si sus criterios de salida no se cumplen, aunque todos sus elementos hijos aparezcan marcados como terminados.

## 16. Organización del repositorio

La estructura exacta depende del proyecto. Como punto de partida, se recomienda separar documentación estructural, planificación, decisiones, estado y artefactos ejecutables.

```text
docs/
├── 00-product-definition/
├── 01-domain/
├── 02-architecture/
├── 03-engineering/
├── 04-operations/
├── planning/
│   ├── GLOBAL-PLAN.md
│   └── stages/
├── specs/
├── batches/
├── issues/
├── evidence/
├── evolutions/
├── decisions/
└── governance/
    ├── DOCUMENTATION-INDEX.md
    ├── DOCUMENTATION-RULES.md
    ├── CHANGE-MANAGEMENT.md
    └── continuity/
        ├── PROJECT-STATE.md
        ├── SESSION-LOG.md
        ├── RESUME-PROTOCOL.md
        └── SESSION-PROTOCOL.md
AGENTS.md
skills/
```

Esta estructura es una referencia, no una migración automática ni una obligación de replicar todas las carpetas. El repositorio debe mantener una estructura simple y proporcional. Los artefactos generados deben tener identificadores estables y enlaces relativos fiables.

## 17. Gobierno documental y continuidad

### 17.1 Índice y reglas

Cada proyecto debería disponer de un índice documental que indique qué documentos existen, su autoridad, estado, versión, ubicación y relaciones relevantes. Las reglas documentales explican nomenclatura, estados, revisiones, referencias y precedencia.

### 17.2 Continuidad de sesión

La continuidad se apoya en el pointer, el estado de los artefactos y un registro de sesión. El registro de sesión conserva decisiones y avances que no estén reflejados en otros artefactos. No debe convertirse en una segunda fuente de verdad que contradiga el estado del proyecto.

### 17.3 Protocolo de inicio y cierre

- **Inicio:** leer `PROJECT-STATE.md`, revisar el artefacto actual, dependencias y cambios recientes relevantes.
- **Durante:** mantener los estados de los artefactos alineados con el trabajo real.
- **Cierre:** registrar qué se completó, qué quedó pendiente, bloqueos, evidencias y siguiente acción.
- **Reanudación:** reconstruir el contexto desde el estado y las referencias, no desde una memoria informal del agente.

## 18. Integración de Cursor, Git, AGENTS.md y MCP

El framework está pensado para convivir con Cursor y Git como entorno de desarrollo, y con ChatGPT u otros agentes como apoyo para crear documentación inicial, analizar decisiones y preparar artefactos.

### 18.1 AGENTS.md

`AGENTS.md` debe ofrecer instrucciones de entrada concisas: principios del proyecto, fuentes de autoridad, estructura documental, comandos disponibles, reglas de seguridad y rutas a instrucciones más específicas. No debe duplicar todo el contenido de los documentos.

### 18.2 MCP y herramientas

Los MCPs amplían las capacidades de los agentes, pero no sustituyen los contratos documentales ni la política de permisos. Cada herramienta debe tener propósito, alcance, permisos y comportamiento conocidos. La disponibilidad de una herramienta no equivale a autorización para utilizarla.

### 18.3 Git

Git conserva el historial y permite revisar cambios en planes, SPECs, batches, issues, decisiones y estado. La generación de artefactos y la actualización del pointer deben dejar diffs comprensibles. Los cambios de gran alcance deben poder revisarse y revertirse.

### 18.4 Harness transversal

El harness común puede contener comandos, plantillas, skills genéricas, validadores, convenciones de estado y protocolos de continuidad. Cada proyecto incorpora su contexto, documentos, skills específicas y configuración. La reutilización debe evitar que las particularidades de un proyecto contaminen a los demás.

## 19. Reglas de calidad y salvaguardas

- No generar trabajo sin identificar su nivel padre y su objetivo.
- No crear dos artefactos para el mismo elemento lógico.
- No marcar como completado un elemento sin satisfacer sus criterios de aceptación.
- No sustituir documentos aprobados por propuestas sin una decisión explícita.
- No inventar decisiones ausentes ni resolver conflictos documentales por intuición.
- No convertir todo cambio técnico en un ADR; reservarlo para decisiones significativas y duraderas.
- No convertir cada issue en una SPEC ni cada batch en un plan de etapa.
- No anticipar el detalle de todas las etapas futuras si todavía no es necesario.
- No permitir que una skill de ejecución modifique objetivos o alcance de niveles superiores unilateralmente.
- Mantener el pointer consistente con los artefactos y el trabajo real.
- Mantener evidencias proporcionadas al riesgo y al impacto del cambio.
- Permitir que un proyecto pequeño utilice menos artefactos sin perder trazabilidad esencial.

## 20. Aplicación inicial a Eureka

Eureka puede servir como primer proyecto de referencia para validar el framework. Su documentación existente contiene piezas que encajan en los bloques de definición, dominio, arquitectura, ingeniería y operación. La adopción debe ser gradual y no debe presuponer que todos los documentos están aprobados ni que el inventario histórico representa el estado actual del repositorio.

### 20.1 Mapeo conceptual de documentos existentes

| Área del framework | Documentos Eureka identificados en el inventario revisado |
| --- | --- |
| Definición | DOC-01 Visión; DOC-02 Casos de uso/capacidades; DOC-03 Requisitos; DOC-23 Filosofía de producto (parte de su contenido). |
| Dominio | DOC-05 Modelo de dominio y Bounded Contexts. |
| Arquitectura | DOC-04 Arquitectura general; DOC-06 Ejecución/lifecycle; DOC-07 Tools; DOC-08 Seguridad; DOC-09 Threat Model; DOC-10 API/eventos; DOC-11 Persistencia/memoria; DOC-12 LLM; DOC-13 Voz; DOC-14 UX ecosistema; DOC-24 Desktop UX; DOC-15 Android UX y DOC-16 dispositivos cuando se desarrollen. |
| Ingeniería | DOC-17 Estándares; DOC-18 Testing; DOC-19 Roadmap si aporta una visión distinta; DOC-20 Infraestructura; DOC-26 proceso SDD. |
| Operación | DOC-21 Operación y mantenimiento. |
| Planificación | DOC-25 Phase 1 Scope & Construction Plan, que puede mapearse al planning de una etapa/fase y descomponerse en la jerarquía propuesta. |
| Gobierno | DOC-22 ADR Governance; ADR individuales en el área de decisiones. |

### 20.2 Distinciones importantes

- DOC-14 y DOC-24 son complementarios si uno define el ecosistema de interfaces y el otro concreta Desktop UX.
- DOC-05 puede mantener un documento único inicialmente, separando dentro de él modelo conceptual y mapa de bounded contexts; dividirlo solo si el crecimiento lo justifica.
- DOC-22 es gobernanza ADR, no un ADR individual.
- DOC-26 describe el proceso SDD y debe tratarse como metodología transversal de ingeniería.
- DOC-25 es un plan de construcción de fase, no un EADR. Su contenido puede reorganizarse bajo Planning Global / Planning de Etapa.
- DOC-19 Roadmap solo debe mantenerse separado si aporta una visión temporal o estratégica distinta del Planning Global.
- DOC-20 debe centrarse en entorno técnico, build, despliegue y reproducibilidad; DOC-23 debe conservar claramente sus principios de producto y separar instalación/lifecycle cuando sea necesario.

Este mapeo se basa en el inventario y los materiales de Eureka consultados durante la elaboración. No afirma que los estados, rutas o versiones de todos esos documentos sigan siendo los mismos en el repositorio actual.

### 20.3 Migración recomendada

No reorganizar todos los documentos de golpe. Primero definir el Planning Global y el pointer, después mapear el plan de fase existente al Planning de Etapa, y finalmente generar SPECs, batches e issues de forma progresiva. Los documentos estructurales se conservan como fuentes de contexto y se actualizan únicamente cuando una decisión o evolución lo requiera.

## 21. Adopción por proyectos y evolución del framework

El framework debe ser reutilizable, pero no universal en el sentido de imponer idéntica complejidad a todos los proyectos.

| Tipo de proyecto | Aplicación sugerida |
| --- | --- |
| Pequeño / exploratorio | Planning Global ligero, una etapa, pocas SPECs, issues simples y pointer básico. |
| Mediano | Todos los niveles de planificación, estructura documental selectiva, ADR cuando corresponda y evidencias de pruebas. |
| Grande / crítico | Separación documental completa, múltiples etapas y dependencias, gobierno formal, riesgos, evidencias, revisiones y controles reforzados. |

El framework evoluciona mediante versiones controladas. Las modificaciones deben preservar compatibilidad cuando sea posible, explicar cambios de semántica y ofrecer una estrategia de migración para proyectos ya adoptados.

## 22. Decisiones consolidadas y cuestiones abiertas

### 22.1 Decisiones consolidadas en esta versión

- La jerarquía operativa es Planning Global → Planning de Etapa → SPEC → BATCH → ISSUE.
- El Planning Global describe el recorrido completo hasta el producto entregable.
- Cada etapa contiene un planning propio y un checklist de SPECs.
- Cada SPEC contiene un checklist de batches.
- Cada batch contiene un conjunto de issues.
- La estructura concreta de los issues se define en una skill del proyecto.
- Los comandos `/next-etapa`, `/next-spec` y `/next-batch` generan directamente el siguiente artefacto.
- Un pointer central identifica el estado actual y resuelve a qué elemento se refiere «next».
- La ejecución de issues corresponde a otra skill, separada del motor de generación.
- La evidencia acompaña y verifica la ejecución, sin convertirse necesariamente en un nivel de planificación.
- La documentación estructural, las decisiones y la planificación son categorías relacionadas, pero distintas.

### 22.2 Cuestiones que quedan abiertas para diseño posterior

- Formato definitivo del pointer: Markdown estructurado, YAML u otro formato.
- Esquema exacto de IDs y nombres para etapas, SPECs, batches e issues.
- Transiciones exactas de estado y reglas de concurrencia.
- Cómo seleccionar el siguiente elemento cuando existen dependencias paralelas.
- Cómo tratar regeneraciones, revisiones y cambios de alcance en artefactos ya creados.
- Formato de logs y evidencias de cada comando.
- Contrato de entrada/salida de las skills genéricas y específicas.
- Qué validadores automáticos se ejecutan antes y después de cada generación.

Estas cuestiones no invalidan la arquitectura conceptual. Se resolverán al diseñar e implementar el harness, sin anticipar decisiones que todavía no se han tomado.

## 23. Resumen operativo

La dinámica diaria que persigue el framework es sencilla:

1. Consultar `PROJECT-STATE.md` para conocer el estado real.
2. Si toca planificar una nueva etapa: ejecutar `/next-etapa`.
3. Si toca definir la siguiente capacidad: ejecutar `/next-spec`.
4. Si toca preparar trabajo ejecutable: ejecutar `/next-batch`.
5. Ejecutar los issues individualmente mediante la skill de implementación.
6. Verificar, registrar evidencias y actualizar estados.
7. Repetir hasta completar la etapa y, finalmente, el producto.

El agente no debe necesitar que la persona vuelva a explicar dónde se quedó el proyecto. El estado, los documentos y las referencias deben permitir reconstruirlo.

La ambición del sistema es convertir una visión global en trabajo ejecutable de manera progresiva, manteniendo control humano sobre el producto y las decisiones importantes, sin obligar a la persona a gestionar manualmente cada salto de contexto.
