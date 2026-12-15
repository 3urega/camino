/**
 * Svadhisthana (programa 2) — día 5 editorial seed.
 * Ficha técnica cliente · etapa Reconocer · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_5_TITLE =
  'Regular nuestras emociones: aprender a responder con equilibrio';

export const SVADHISTHANA_DAY_5_ORDINAL = 5;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY EQUILIBRIO Y LIBERTAD EMOCIONAL.

Reconozco mis emociones y aprendo a relacionarme con ellas con paciencia y conciencia. No necesito reprimir lo que siento ni reaccionar impulsivamente.

Cultivo la capacidad de detenerme, observar y elegir cómo responder. Confío en mi capacidad para afrontar mis experiencias con equilibrio, respeto y responsabilidad.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 5 de 21 · Etapa Reconocer (días 1–7).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Reconocer',
      body: `Después de aprender a identificar, aceptar, comprender y expresar nuestras emociones, hoy comenzamos a observar cómo podemos relacionarnos con ellas y responder de manera más equilibrada.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La regulación emocional: desarrollar la capacidad de reconocer nuestras emociones y elegir cómo responder ante ellas.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Conocer diferentes formas de regular las emociones, identificar nuestras reacciones habituales y aprender a introducir una pausa consciente entre lo que sentimos y lo que hacemos.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'Regular una emoción no significa eliminarla ni reprimirla. Significa aprender a relacionarnos con ella de manera consciente para que no determine automáticamente nuestro comportamiento.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Las emociones forman parte de nuestra experiencia y cumplen funciones importantes. Nos ofrecen información sobre cómo vivimos las situaciones, qué nos importa y cómo nos afectan las circunstancias.

Sin embargo, no siempre respondemos de la manera más adecuada cuando experimentamos emociones intensas.

Podemos reaccionar con enfado, alejarnos de los demás, actuar impulsivamente o tomar decisiones precipitadas.

Regular nuestras emociones consiste en desarrollar recursos para responder de una manera más consciente.

Podemos trabajar con cinco pasos que utilizaremos como herramienta práctica durante este programa:

1. Reconocer: identificar qué emoción estamos experimentando.
2. Hacer una pausa: evitar reaccionar inmediatamente cuando sea posible.
3. Observar: prestar atención a los pensamientos, sensaciones y circunstancias que acompañan a la emoción.
4. Considerar: preguntarnos qué necesitamos y qué respuestas tenemos disponibles.
5. Responder: elegir una acción adecuada a la situación y respetuosa con nosotros mismos y con los demás.

Estos cinco pasos son una herramienta pedagógica del programa, no un protocolo clínico ni una secuencia científica obligatoria.

No siempre podremos completar todos los pasos ni regular una emoción inmediatamente. Algunas experiencias necesitan tiempo, apoyo o cambios en nuestras circunstancias.

Tampoco debemos confundir regulación con represión: sentir enfado y decidir no actuar agresivamente es diferente de negar que estamos enfadados.

El objetivo es desarrollar mayor libertad para responder, sin exigirnos controlar todo lo que sentimos.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Yoga — Cultivar una mente serena.

En los Yoga Sutras de Patañjali, I.33, se propone cultivar actitudes de amistad hacia quienes están felices, compasión hacia quienes sufren, alegría ante las acciones virtuosas y ecuanimidad ante las acciones no virtuosas.

Esta enseñanza ofrece una orientación contemplativa para cultivar una disposición mental más equilibrada ante diferentes situaciones y personas.

Aplicación al día de hoy: podemos entrenar nuestra actitud y observar cómo nuestras respuestas influyen en nuestro equilibrio interior.

No significa que debamos aceptar comportamientos dañinos ni renunciar a establecer límites.

Segunda enseñanza: Psicología — Comprender la regulación emocional.

James J. Gross, en su artículo de 1998, «The Emerging Field of Emotion Regulation: An Integrative Review», estudia los diferentes procesos mediante los cuales las personas influyen en sus emociones.

Su trabajo distingue estrategias que pueden intervenir en diferentes momentos del proceso emocional, como modificar una situación, dirigir la atención, cambiar una interpretación o modular una respuesta.

Aplicación al día de hoy: regular nuestras emociones no consiste únicamente en controlar su expresión. También podemos aprender a observar las circunstancias, nuestros pensamientos y las respuestas que elegimos.`,
    },
    {
      kind: EditorialBlockKind.affirmation,
      sortOrder: 7,
      title: 'Afirmación diaria — YO SOY',
      body: AFFIRMATION_YO_SOY,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 8,
      title: 'Diario de conciencia',
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 5).

1. ¿Qué emoción me resulta más difícil regular?
2. ¿Cómo suelo reaccionar cuando aparece?
3. ¿Qué pensamientos o circunstancias influyen en mi respuesta?
4. ¿Qué diferencia encuentro entre regular una emoción y reprimirla?
5. ¿Qué recurso puedo practicar para responder de una manera más consciente?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Practicar una pausa consciente',
      body: `Durante el día, cuando aparezca una emoción que te impulse a reaccionar:

1. Reconoce qué estás sintiendo.
2. Detente unos instantes, si la situación lo permite.
3. Observa qué pensamientos y sensaciones acompañan a la emoción.
4. Pregúntate qué necesitas y qué respuestas tienes disponibles.
5. Elige una respuesta que sea respetuosa contigo y con los demás.

No se trata de retrasar una respuesta cuando necesitas protegerte o actuar ante una situación urgente.

Al terminar el día, reflexiona sobre una ocasión en la que hayas conseguido responder con mayor conciencia.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Hoy hemos aprendido que nuestras emociones no tienen por qué convertirse automáticamente en nuestras acciones.

Podemos reconocerlas, escucharlas y desarrollar recursos para responder de una manera más consciente.

Regular no significa controlar todo lo que sentimos ni vivir permanentemente en calma. Significa aprender a acompañar nuestra experiencia emocional y actuar con mayor libertad y responsabilidad.

El equilibrio emocional no consiste en dejar de sentir, sino en aprender a responder conscientemente a lo que sentimos.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `Tradición del yoga — Patañjali. Yoga Sutras, I.33. Enseñanza sobre las actitudes que favorecen la serenidad y la claridad mental.

Psicología y autoconocimiento — Gross, J. J. (1998). «The Emerging Field of Emotion Regulation: An Integrative Review». Review of General Psychology, 2(3), 271–299. DOI: 10.1037/1089-2680.2.3.271.

Nota de rigor: el sutra I.33 propone actitudes para cultivar una disposición mental equilibrada; su aplicación a la regulación emocional cotidiana es una adaptación pedagógica. Los cinco pasos descritos en esta lección son una herramienta didáctica propia del programa y no una secuencia formulada por Patañjali ni por Gross.`,
    },
  ];
}

export function buildSvadhisthanaDay5ModalitiesCreate(): ModalityCreate[] {
  return [principiante(), medio(), avanzado(), experto()];
}

function principiante(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.principiante,
    title: 'Principiante',
    blocks: {
      create: [
        ...sharedBlocks(),
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 20,
          title: 'Práctica — 5 minutos',
          body: `Duración total: 5 minutos.

Objetivo: comenzar a reconocer que podemos hacer una pausa antes de responder.

1. Dedica un minuto a identificar cómo te encuentras.
2. Durante dos minutos, recuerda una situación cotidiana en la que hayas reaccionado emocionalmente.
3. Durante un minuto, imagina cómo podrías introducir una pequeña pausa antes de responder.
4. Dedica el último minuto a elegir una acción sencilla que te ayude a responder con mayor calma.

No necesitas resolver ninguna situación ni modificar una emoción.

No es necesario cerrar los ojos ni realizar una meditación formal.

Resultado esperado: reconocer que existe la posibilidad de introducir una pausa entre la emoción y la respuesta.`,
        },
      ],
    },
  };
}

function medio(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.medio,
    title: 'Medio',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 10 minutos',
          body: `Duración total: 10 minutos.

Objetivo: practicar una respuesta consciente ante una emoción cotidiana.

1. Reconocimiento — 2 minutos. Identifica una emoción que hayas experimentado recientemente.
2. Exploración — 2 minutos. Observa qué sueles hacer cuando aparece esa emoción y qué otra respuesta podrías elegir.
3. Meditación guiada — 2 minutos. Escucha el audio y practica observar una emoción sin reaccionar inmediatamente.
4. Reflexión — 4 minutos. Escribe:
   - ¿Qué emoción he reconocido?
   - ¿Cómo suelo responder ante ella?
   - ¿Qué podría hacer para responder de una manera más consciente?

Resultado esperado: identificar una reacción habitual y descubrir una alternativa posible.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 2 minutos',
          body: `Audio de meditación (2 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}

function avanzado(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.avanzado,
    title: 'Avanzado',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 20 minutos',
          body: `Duración total: 20 minutos.

Objetivo: investigar las propias respuestas emocionales y desarrollar recursos personales de regulación.

1. Autoobservación — 8 minutos.

Elige una emoción que suelas experimentar con intensidad moderada.

Investiga:

- ¿Qué situaciones suelen despertarla?
- ¿Cómo se manifiesta en mi cuerpo?
- ¿Qué pensamientos aparecen?
- ¿Qué hago habitualmente cuando la experimento?
- ¿Mi respuesta me ayuda o puede generar consecuencias que después lamento?
- ¿Qué alternativa más consciente podría elegir?

Puedes utilizar los cinco pasos de la enseñanza central como guía.

2. Meditación guiada — 5 minutos.

Escucha el audio y observa las emociones, los pensamientos y las sensaciones que aparecen.

Practica hacer una pausa, reconocer lo que sucede y permitir que la experiencia esté presente sin reaccionar automáticamente.

3. Integración escrita — 7 minutos.

Reflexiona:

- ¿Qué patrón de respuesta he identificado?
- ¿Qué recurso podría ayudarme cuando vuelva a aparecer esa emoción?
- ¿Cómo puedo distinguir entre regular una emoción y reprimirla?

Resultado esperado: reconocer las propias reacciones y desarrollar alternativas de respuesta más conscientes.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 5 minutos',
          body: `Audio de meditación (5 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}

function experto(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.experto,
    title: 'Experto',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 25–30 minutos',
          body: `Duración total: 25–30 minutos.

Objetivo: profundizar en los mecanismos de regulación emocional y desarrollar una capacidad más consciente para responder ante experiencias difíciles.

1. Comprensión filosófica — 5 minutos.

Relee las enseñanzas de Patañjali y Gross.

Reflexiona sobre la diferencia entre experimentar una emoción, modificar nuestra relación con ella y elegir cómo expresarla.

Considera esta pregunta:

¿Estoy intentando eliminar lo que siento o estoy aprendiendo a relacionarme con ello de una manera más consciente?

2. Autoindagación — 5–10 minutos.

Investiga una situación emocional que puedas observar sin generar un malestar intenso.

Pregúntate:

- ¿Qué emoción aparece?
- ¿Qué circunstancias la acompañan?
- ¿Qué pensamientos y sensaciones identifico?
- ¿Cuál es mi respuesta habitual?
- ¿Qué intento controlar, evitar o reprimir?
- ¿Qué necesito realmente en esa situación?
- ¿Qué respuesta podría ser más coherente con mis valores y mis necesidades?

Escribe tus descubrimientos. No busques alcanzar un control absoluto sobre tus emociones.

Resultado esperado: desarrollar una comprensión profunda de la regulación emocional y reconocer que el equilibrio no consiste en no sentir, sino en relacionarnos con lo que sentimos de manera más consciente.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Escucha el audio y observa las emociones, los pensamientos y las sensaciones corporales que aparezcan.

Practica reconocerlos, permitir su presencia y recuperar suavemente la atención cuando te descubras reaccionando mentalmente.

No intentes provocar una emoción ni eliminarla. La finalidad es observar con mayor libertad y desarrollar una respuesta consciente.

Si aparece malestar intenso, interrumpe la práctica, abre los ojos y vuelve a la percepción del entorno.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}