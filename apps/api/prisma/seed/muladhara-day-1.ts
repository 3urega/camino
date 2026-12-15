/**
 * Muladhara day 1 editorial seed (SPEC-04 BATCH-17).
 * Source: docs/00-product-definition/DOC-03.1.md §4.1 (MUL-D01).
 */
import {
  EditorialBlockKind,
  EditorialMediaType,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const MULADHARA_DAY_1_TITLE =
  'Habitar el presente y reconocer nuestra seguridad interior';

export const MULADHARA_DAY_1_ORDINAL = 1;

/** Dev assets under API `/media` (BATCH-13). */
const MEDIA_PRINCIPIANTE = {
  image: 'muladhara/01/principiante/image/v1/cover.jpg',
  audio: 'muladhara/01/principiante/audio/v1/intro.mp3',
  video: 'muladhara/01/principiante/video/v1/sample.mp4',
} as const;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;

const AFFIRMATION_SHARED =
  'YO SOY presencia, estabilidad y confianza. Habito el momento presente y encuentro en mí un lugar desde el que vivir.';

const AFFIRMATION_AVANZADA =
  'YO SOY presencia, estabilidad y confianza. Acepto el cambio y elijo conscientemente cómo responder a la vida.';

const AFFIRMATION_EXPERTA =
  'YO SOY presencia, estabilidad y confianza. No necesito controlar todos los acontecimientos para vivir con conciencia. Aprendo a permanecer en mí mientras la vida cambia.';

export function buildMuladharaDay1ModalitiesCreate(): ModalityCreate[] {
  return [principiante(), medio(), avanzado(), experto()];
}

function principiante(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.principiante,
    title: 'Principiante',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.teaching,
          sortOrder: 0,
          title: 'Enseñanza',
          body: `La seguridad es una necesidad humana fundamental. A menudo buscamos sentirnos seguros intentando controlar lo que sucede a nuestro alrededor.

Sin embargo, la vida cambia constantemente. Hoy comenzamos un camino para aprender a encontrar estabilidad también en nuestra propia presencia.

El elemento tierra, asociado simbólicamente a Muladhara, representa la estabilidad, el arraigo y los cimientos sobre los que construimos nuestra vida.`,
        },
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 1,
          title: 'Ejercicio: volver al presente',
          body: `1. Detente un momento.
2. Observa dónde estás.
3. Siente tus pies en contacto con el suelo.
4. Reconoce cómo te encuentras, sin intentar cambiar nada.

Pregúntate:

- ¿Dónde estoy ahora?
- ¿Cómo me siento?
- ¿Qué está sucediendo realmente en este momento?`,
        },
        {
          kind: EditorialBlockKind.other,
          sortOrder: 2,
          title: 'Reflexión',
          body:
            '¿Estoy viviendo principalmente el momento presente o mi atención está atrapada en preocupaciones del pasado o del futuro?',
        },
        {
          kind: EditorialBlockKind.affirmation,
          sortOrder: 3,
          title: 'Afirmación',
          body: AFFIRMATION_SHARED,
          mediaRefs: {
            create: [
              {
                mediaType: EditorialMediaType.image,
                relativePath: MEDIA_PRINCIPIANTE.image,
                version: 'v1',
                label: 'cover',
              },
              {
                mediaType: EditorialMediaType.audio,
                relativePath: MEDIA_PRINCIPIANTE.audio,
                version: 'v1',
                label: 'intro',
              },
              {
                mediaType: EditorialMediaType.video,
                relativePath: MEDIA_PRINCIPIANTE.video,
                version: 'v1',
                label: 'sample',
              },
            ],
          },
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
          kind: EditorialBlockKind.teaching,
          sortOrder: 0,
          title: 'Enseñanza',
          body: `A veces confundimos seguridad con control. Pensamos que estaremos tranquilos cuando tengamos todas las respuestas, cuando nada cambie o cuando las circunstancias sean exactamente como deseamos.

Pero la vida no siempre responde a nuestras expectativas.

La seguridad interior comienza a desarrollarse cuando aprendemos a distinguir entre aquello que podemos gestionar y aquello que necesitamos aceptar.

No significa resignarse ni dejar de actuar. Significa reconocer la realidad para poder responder con mayor claridad.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Práctica de presencia',
          body: `Siéntate cómodamente y dirige la atención hacia tus pies.

Nota el contacto con el suelo y el apoyo que recibes. Observa tu respiración de manera natural.

Durante dos minutos, permanece atento a las sensaciones del cuerpo y al momento presente. Cuando aparezcan pensamientos, reconócelos y vuelve suavemente a las sensaciones.`,
        },
        {
          kind: EditorialBlockKind.other,
          sortOrder: 2,
          title: 'Reflexión personal',
          body: `- ¿De dónde viene mi sensación de seguridad?
- ¿Necesito controlar determinadas situaciones para sentirme tranquilo?
- ¿Qué podría cambiar si confiara un poco más en mi capacidad para afrontar la vida?`,
        },
        {
          kind: EditorialBlockKind.challenge,
          sortOrder: 3,
          title: 'Integración en la vida cotidiana',
          body: `Cuando aparezca una preocupación, hazte esta pregunta:

¿Qué depende de mí y qué no depende de mí?

Dedica tu energía a aquello sobre lo que sí puedes actuar y aprende a soltar la necesidad de controlar lo que no está en tus manos.`,
        },
        {
          kind: EditorialBlockKind.affirmation,
          sortOrder: 4,
          title: 'Afirmación',
          body: AFFIRMATION_SHARED,
        },
      ],
    },
  };
}

function avanzado(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.avanzado,
    title: 'Avanzada',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.teaching,
          sortOrder: 0,
          title: 'Enseñanza filosófica',
          body: `La seguridad interior no consiste en conseguir que la vida permanezca inmóvil, sino en desarrollar una relación consciente con aquello que cambia.

Dos tradiciones filosóficas nos ofrecen perspectivas complementarias para investigar esta cuestión.

1. Budismo: la impermanencia

En el budismo, la impermanencia (anicca) es una de las características fundamentales de la existencia condicionada. Todo aquello que surge debido a determinadas condiciones está sujeto al cambio.

El Dhammapada, verso 277, expresa esta enseñanza al señalar que todas las cosas condicionadas son impermanentes.

Esta perspectiva nos invita a observar cómo nos aferramos a situaciones, personas, sensaciones y expectativas, esperando que permanezcan como deseamos.

Reconocer el cambio no significa vivir con miedo, sino aprender a relacionarnos con la vida sin depender de que todo permanezca igual.

Fuente original: Dhammapada, verso 277.

2. Estoicismo: distinguir lo que depende de nosotros

Epicteto comienza su Manual (Enquiridión, capítulo 1) distinguiendo entre aquello que depende de nosotros y aquello que no.

Entre lo que depende de nosotros sitúa nuestros juicios, decisiones, deseos y acciones. Entre lo que no depende completamente de nosotros se encuentran el cuerpo, las posesiones, la reputación y los acontecimientos externos.

Esta distinción nos ayuda a dirigir nuestra atención hacia nuestra capacidad de responder, en lugar de desgastarnos intentando controlar lo incontrolable.

Fuente original: Epicteto, Enquiridión, capítulo 1.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Práctica de meditación: observar sin aferrarse',
          body: `Durante cinco minutos:

1. Adopta una postura cómoda y estable.
2. Lleva la atención a la respiración.
3. Observa los pensamientos, emociones y sensaciones que aparecen.
4. Reconoce que están cambiando, sin intentar retenerlos ni rechazarlos.
5. Regresa a la respiración cada vez que te distraigas.

No necesitas conseguir un estado especial. El ejercicio consiste en observar la experiencia tal como se presenta.`,
        },
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 2,
          title: 'Ejercicio de autoconocimiento',
          body: `Identifica tres situaciones de tu vida que actualmente te generen inseguridad.

Para cada una, escribe:

- ¿Qué está sucediendo realmente?
- ¿Qué parte de esta situación depende de mí?
- ¿Qué parte no puedo controlar?
- ¿Qué respuesta consciente puedo elegir?

Observa si tu sufrimiento está relacionado con la situación en sí o también con tu resistencia a aceptar lo que está ocurriendo.`,
        },
        {
          kind: EditorialBlockKind.other,
          sortOrder: 3,
          title: 'Reflexión',
          body: '¿Puedo sentir estabilidad incluso cuando las circunstancias no son las que deseo?',
        },
        {
          kind: EditorialBlockKind.affirmation,
          sortOrder: 4,
          title: 'Afirmación',
          body: AFFIRMATION_AVANZADA,
        },
      ],
    },
  };
}

function experto(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.experto,
    title: 'Experta',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.teaching,
          sortOrder: 0,
          title: 'Investigación profunda: ¿de qué depende mi seguridad?',
          body: `En este nivel no buscamos únicamente comprender intelectualmente la seguridad interior. Vamos a investigar cómo funciona en nuestra propia experiencia.

La pregunta central será:

¿Quién soy cuando desaparecen las condiciones externas en las que apoyo mi sensación de seguridad?

No se trata de buscar una respuesta teórica o espiritual, sino de observar honestamente nuestros mecanismos de dependencia, miedo, control y confianza.

Dos perspectivas para profundizar

Budismo — La impermanencia

Investiga cómo cambia continuamente tu experiencia: el cuerpo, las emociones, los pensamientos, las relaciones y las circunstancias.

Observa qué sucede cuando intentas aferrarte a algo que, por naturaleza, está cambiando.

Referencia: Dhammapada, verso 277.

Estoicismo — La libertad interior

Investiga la diferencia entre lo que puedes decidir y lo que no puedes controlar.

Observa cuánto de tu energía dedicas a intentar modificar circunstancias externas y cuánto dedicas a cultivar tus propias decisiones, actitudes y acciones.

Referencia: Epicteto, Enquiridión, capítulo 1.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación de autoconocimiento',
          body: `Duración: 15–20 minutos.

Adopta una postura cómoda y permanece en silencio.

Puedes orientar la práctica mediante estas preguntas:

- ¿Qué necesito para sentirme seguro?
- ¿Qué temo perder?
- ¿Qué intento controlar?
- ¿Puedo observar el miedo sin identificarme completamente con él?
- ¿Qué permanece cuando dejo de intentar controlar cada circunstancia?

No fuerces respuestas. Permite que las preguntas abran un espacio de observación.`,
        },
        {
          kind: EditorialBlockKind.challenge,
          sortOrder: 2,
          title: 'Trabajo escrito: mi mapa de seguridad interior',
          body: `A lo largo del día, identifica tres momentos en los que aparezca inseguridad, miedo, preocupación o necesidad de control.

Registra cada experiencia:

1. Situación: ¿qué ha ocurrido?
2. Reacción: ¿qué he sentido y pensado?
3. Necesidad: ¿qué estaba intentando proteger o asegurar?
4. Control: ¿qué dependía realmente de mí?
5. Respuesta: ¿cómo podría actuar desde una mayor presencia y claridad?

Al terminar el día, revisa tus anotaciones y busca patrones.`,
        },
        {
          kind: EditorialBlockKind.other,
          sortOrder: 3,
          title: 'Investigación personal',
          body: `Dedica unos minutos a escribir sobre esta pregunta:

¿Estoy construyendo mi seguridad desde la confianza en mí mismo o desde la necesidad de que todo ocurra como deseo?

No busques una respuesta perfecta. Busca una respuesta sincera.`,
        },
        {
          kind: EditorialBlockKind.challenge,
          sortOrder: 4,
          title: 'Compromiso para el día',
          body: `Elige una situación cotidiana en la que normalmente reaccionarías desde el miedo o la necesidad de control.

Cuando aparezca, haz una pausa consciente antes de actuar.

Observa, comprende y elige tu respuesta.`,
        },
        {
          kind: EditorialBlockKind.affirmation,
          sortOrder: 5,
          title: 'Afirmación',
          body: AFFIRMATION_EXPERTA,
        },
      ],
    },
  };
}